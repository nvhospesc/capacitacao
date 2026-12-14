-- =====================================================================
-- Educação Permanente HOSPESC – identificação na entrada, trilha ativa
-- e capacitações feitas fora do site (frequência).
-- Rode este arquivo inteiro no SQL Editor do Supabase depois do 01 e do 02.
-- Pode rodar de novo: não apaga dados.
-- =====================================================================

-- ---------- Tabelas ----------
-- Cada aparelho identificado recebe uma chave (token) ligada a um profissional
create table if not exists public.sessoes (
  token            uuid primary key default gen_random_uuid(),
  equipe_id        bigint not null references public.equipe (id) on delete cascade,
  metodo           text not null,          -- 'COREN' ou 'Nome'
  coren_informado  text,
  nome_informado   text,
  criado_em        timestamptz not null default now(),
  ultimo_uso       timestamptz not null default now()
);
create index if not exists sessoes_equipe_idx on public.sessoes (equipe_id);

-- COREN digitado que não bate com o cadastro (para o NEP corrigir)
create table if not exists public.divergencias (
  id               bigint generated always as identity primary key,
  criado_em        timestamptz not null default now(),
  equipe_id        bigint references public.equipe (id) on delete cascade,
  coren_informado  text,
  nome_informado   text,
  resolvida        boolean not null default false
);

-- Configurações que o NEP muda pelo painel (ex.: trilha ativa)
create table if not exists public.site_config (
  chave  text primary key,
  valor  jsonb not null,
  atualizado_em timestamptz not null default now()
);

-- Capacitações feitas fora do site (presenciais, palestras, simulações...)
create table if not exists public.capacitacoes (
  id               bigint generated always as identity primary key,
  titulo           text not null,
  data             date not null,
  carga_horaria    numeric(5, 1) not null default 1,
  modalidade       text not null default 'Presencial',
  instrutor        text,
  codigo           text references public.treinamentos (codigo) on update cascade on delete set null,
  setores          text[] not null default '{}',
  observacao       text,
  criado_em        timestamptz not null default now()
);
create table if not exists public.participacoes (
  capacitacao_id   bigint not null references public.capacitacoes (id) on delete cascade,
  equipe_id        bigint not null references public.equipe (id) on delete cascade,
  primary key (capacitacao_id, equipe_id)
);
alter table public.registros add column if not exists capacitacao_id bigint references public.capacitacoes (id) on delete cascade;

-- ---------- Segurança ----------
alter table public.sessoes       enable row level security;
alter table public.divergencias  enable row level security;
alter table public.site_config   enable row level security;
alter table public.capacitacoes  enable row level security;
alter table public.participacoes enable row level security;
revoke all on public.sessoes, public.divergencias, public.site_config, public.capacitacoes, public.participacoes from anon;
grant select, insert, update, delete on public.divergencias, public.site_config, public.capacitacoes, public.participacoes to authenticated;
do $$
declare t text;
begin
  foreach t in array array['divergencias', 'site_config', 'capacitacoes', 'participacoes'] loop
    execute format('drop policy if exists nep_total on public.%I', t);
    execute format('create policy nep_total on public.%I for all to authenticated using (public.eh_admin()) with check (public.eh_admin())', t);
  end loop;
end $$;

-- =====================================================================
-- Identificação (site, sem login)
-- =====================================================================
create or replace function public.sessao_pessoa(p_token uuid) returns public.equipe
language sql volatile security definer set search_path = public as $$
  update sessoes set ultimo_uso = now() where token = p_token
  returning (select e from equipe e where e.id = sessoes.equipe_id and e.ativo);
$$;
revoke execute on function public.sessao_pessoa(uuid) from public, anon, authenticated;

create or replace function public.pessoa_json(e public.equipe, p_token uuid) returns jsonb
language sql immutable as $$
  select jsonb_build_object('ok', true, 'status', 'identificado', 'token', p_token, 'nome', e.nome,
    'primeiroNome', initcap(lower(split_part(e.nome, ' ', 1))), 'categoria', e.categoria, 'setor', e.setor);
$$;

-- 1º passo: só o COREN. Se não achar (ou houver dois com o mesmo número), pede o nome.
-- 2º passo: COREN + nome completo. Procura pelo nome na lista e registra a divergência.
create or replace function public.identificar(p_coren text, p_nome text default null) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  c text := so_digitos(p_coren);
  n text := upper(regexp_replace(trim(coalesce(p_nome, '')), '\s+', ' ', 'g'));
  achados public.equipe[];
  e public.equipe;
  tk uuid;
  melhor int;
begin
  if c is null or length(c) > 9 then return jsonb_build_object('ok', false, 'erro', 'Digite o número do seu COREN (só os números).'); end if;

  if n = '' then
    select array_agg(x order by x.id) into achados from equipe x where x.ativo and x.coren = c;
    if coalesce(cardinality(achados), 0) = 1 then
      e := achados[1];
      insert into sessoes (equipe_id, metodo, coren_informado) values (e.id, 'COREN', c) returning token into tk;
      return pessoa_json(e, tk);
    end if;
    return jsonb_build_object('ok', true, 'status', 'pedir_nome');
  end if;

  if cardinality(palavras(n)) < 2 then return jsonb_build_object('ok', false, 'erro', 'Digite o seu nome completo.'); end if;

  -- mesmo COREN e nome que confere (caso de dois cadastros com o mesmo número)
  select x into e from equipe x where x.ativo and x.coren = c and nome_confere(n, x.nome) order by x.id limit 1;
  if found then
    insert into sessoes (equipe_id, metodo, coren_informado, nome_informado) values (e.id, 'COREN', c, n) returning token into tk;
    return pessoa_json(e, tk);
  end if;

  -- procura pelo nome: fica com quem tem mais palavras em comum
  with cand as (
    select x, (select count(*) from unnest(palavras(n)) w where w = any (palavras(x.nome))) acertos
    from equipe x where x.ativo and nome_confere(n, x.nome))
  select max(acertos) into melhor from cand;
  if melhor is null then
    return jsonb_build_object('ok', true, 'status', 'nao_encontrado');
  end if;
  select array_agg(x order by (x).id) into achados from (
    select x from equipe x where x.ativo and nome_confere(n, x.nome)
      and (select count(*) from unnest(palavras(n)) w where w = any (palavras(x.nome))) = melhor) s;
  if cardinality(achados) > 1 then
    return jsonb_build_object('ok', true, 'status', 'ambiguo');
  end if;
  e := achados[1];
  insert into sessoes (equipe_id, metodo, coren_informado, nome_informado) values (e.id, 'Nome', c, n) returning token into tk;
  if e.coren is distinct from c then
    insert into divergencias (equipe_id, coren_informado, nome_informado) values (e.id, c, n);
  end if;
  return pessoa_json(e, tk);
end $$;

-- Situação pessoal + trilha ativa
create or replace function public.minha_situacao(p_token uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare e public.equipe;
begin
  e := sessao_pessoa(p_token);
  if e.id is null then return jsonb_build_object('ok', false, 'erro', 'sessao'); end if;
  return pessoa_json(e, p_token) || jsonb_build_object(
    'obrigacoes', coalesce((select jsonb_agg(jsonb_build_object('codigo', s.codigo, 'situacao', s.situacao, 'data', s.data_aprovacao) order by s.codigo)
                            from situacoes() s where s.equipe_id = e.id), '[]'),
    'horas12m', (select coalesce(sum(c.carga_horaria), 0) from participacoes p join capacitacoes c on c.id = p.capacitacao_id
                 where p.equipe_id = e.id and c.data > current_date - 365),
    'trilhaAtiva', (select valor from site_config where chave = 'trilha_ativa'
                    and (valor ->> 'ate' is null or (valor ->> 'ate')::date >= current_date)));
end $$;

-- Configuração pública (para quem não se identificou)
create or replace function public.site_publico() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('trilhaAtiva', (select valor from site_config where chave = 'trilha_ativa'
                    and (valor ->> 'ate' is null or (valor ->> 'ate')::date >= current_date)));
$$;

-- Avaliação de quem já se identificou
create or replace function public.quiz_enviar(p_token uuid, p_codigo text, p_respostas jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare e public.equipe; t treinamentos; q record; r text;
  v_acertos int := 0; v_total int := 0; v_nota numeric(5, 1); v_aprov boolean; v_corr jsonb := '[]';
begin
  e := sessao_pessoa(p_token);
  if e.id is null then return jsonb_build_object('ok', false, 'erro', 'Sua identificação expirou. Identifique-se de novo.', 'sessao', false); end if;
  select * into t from treinamentos where codigo = p_codigo and ativo;
  if not found then return jsonb_build_object('ok', false, 'erro', 'Treinamento não encontrado ou inativo.'); end if;
  if (select count(*) from registros where equipe_id = e.id and codigo = t.codigo and criado_em > now() - interval '1 hour') >= 5 then
    return jsonb_build_object('ok', false, 'erro', 'Muitas tentativas seguidas neste treinamento. Revise o conteúdo e tente de novo daqui a uma hora.');
  end if;
  for q in select * from questoes where codigo = t.codigo order by n loop
    v_total := v_total + 1;
    r := upper(left(coalesce(p_respostas ->> q.n::text, ''), 1));
    if r = q.correta then v_acertos := v_acertos + 1; end if;
    v_corr := v_corr || jsonb_build_object('n', q.n, 'resposta', r, 'correta', q.correta, 'acertou', r = q.correta, 'comentario', q.comentario);
  end loop;
  if v_total = 0 then return jsonb_build_object('ok', false, 'erro', 'Este treinamento ainda não tem questões.'); end if;
  v_nota := round(v_acertos * 100.0 / v_total, 1);
  v_aprov := v_nota >= t.nota_min;
  insert into registros (codigo, versao, equipe_id, coren, nome_informado, conferencia, acertos, total, nota, aprovado, respostas)
  values (t.codigo, t.versao, e.id, e.coren, e.nome, 'Conferido', v_acertos, v_total, v_nota, v_aprov, p_respostas);
  return jsonb_build_object('ok', true, 'codigo', t.codigo, 'acertos', v_acertos, 'total', v_total, 'nota', v_nota,
    'notaMin', t.nota_min, 'aprovado', v_aprov, 'correcao', v_corr, 'conferido', true, 'aviso', '');
end $$;

-- =====================================================================
-- Indicadores: acrescenta a frequência em capacitações (últimos 12 meses)
-- =====================================================================
create or replace function public.frequencia() returns jsonb
language sql stable security definer set search_path = public as $$
  with tam as (select setor, count(*) n from equipe where ativo group by setor),
  pub as (select e.id, e.categoria, case when tam.n >= 3 then e.setor else 'Outros setores' end setor
          from equipe e join tam using (setor) where e.ativo),
  cap as (select * from capacitacoes where data > current_date - 365),
  part as (select p.equipe_id, sum(c.carga_horaria) horas, count(*) n from participacoes p join cap c on c.id = p.capacitacao_id group by p.equipe_id)
  select jsonb_build_object(
    'capacitacoes', (select count(*) from cap),
    'horas', (select coalesce(sum(c.carga_horaria * (select count(*) from participacoes p join pub on pub.id = p.equipe_id where p.capacitacao_id = c.id)), 0) from cap c),
    'grupos', coalesce((select jsonb_agg(jsonb_build_object('setor', setor, 'categoria', categoria, 'profissionais', prof, 'participaram', part, 'horas', horas) order by setor, categoria)
      from (select pub.setor, pub.categoria, count(*) prof, count(part.equipe_id) part, coalesce(sum(part.horas), 0) horas
            from pub left join part on part.equipe_id = pub.id group by pub.setor, pub.categoria) g), '[]'),
    'recentes', coalesce((select jsonb_agg(jsonb_build_object('titulo', titulo, 'data', data, 'cargaHoraria', carga_horaria, 'modalidade', modalidade,
        'setores', setores, 'participantes', (select count(*) from participacoes p where p.capacitacao_id = cap.id)) order by data desc)
      from (select * from cap order by data desc limit 10) cap), '[]'));
$$;

create or replace function public.indicadores_completos() returns jsonb
language sql stable security definer set search_path = public as $$
  select indicadores() || jsonb_build_object('frequencia', frequencia());
$$;

-- =====================================================================
-- Painel do NEP
-- =====================================================================
create or replace function public.admin_definir_trilha(p_trilha text, p_mensagem text default null, p_ate date default null) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  perform exigir_admin();
  if coalesce(trim(p_trilha), '') = '' then
    delete from site_config where chave = 'trilha_ativa';
  else
    insert into site_config (chave, valor, atualizado_em)
    values ('trilha_ativa', jsonb_build_object('trilha', trim(p_trilha), 'mensagem', nullif(trim(coalesce(p_mensagem, '')), ''), 'ate', p_ate), now())
    on conflict (chave) do update set valor = excluded.valor, atualizado_em = now();
  end if;
end $$;

create or replace function public.admin_registrar_capacitacao(
  p_titulo text, p_data date, p_carga numeric, p_modalidade text, p_instrutor text,
  p_codigo text, p_setores text[], p_equipe bigint[], p_observacao text default null) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare v_id bigint; t treinamentos; n int;
begin
  perform exigir_admin();
  if coalesce(trim(p_titulo), '') = '' then raise exception 'Informe o título da capacitação.'; end if;
  if p_equipe is null or cardinality(p_equipe) = 0 then raise exception 'Marque pelo menos um participante.'; end if;
  insert into capacitacoes (titulo, data, carga_horaria, modalidade, instrutor, codigo, setores, observacao)
  values (trim(p_titulo), coalesce(p_data, current_date), coalesce(p_carga, 1), coalesce(nullif(p_modalidade, ''), 'Presencial'),
          nullif(trim(coalesce(p_instrutor, '')), ''), nullif(p_codigo, ''), coalesce(p_setores, '{}'), nullif(trim(coalesce(p_observacao, '')), ''))
  returning id into v_id;
  insert into participacoes (capacitacao_id, equipe_id) select v_id, x from unnest(p_equipe) x on conflict do nothing;
  get diagnostics n = row_count;
  -- se a capacitação cobre um treinamento do catálogo, conta como aprovado na versão atual
  if nullif(p_codigo, '') is not null then
    select * into t from treinamentos where codigo = p_codigo;
    insert into registros (criado_em, codigo, versao, equipe_id, coren, nome_informado, conferencia, aprovado, modalidade, origem, capacitacao_id)
    select coalesce(p_data, current_date) + time '12:00', t.codigo, t.versao, e.id, e.coren, e.nome, 'Conferido pelo NEP', true,
           coalesce(nullif(p_modalidade, ''), 'Presencial'), 'NEP – capacitação', v_id
    from equipe e where e.id = any (p_equipe);
  end if;
  return jsonb_build_object('id', v_id, 'participantes', n);
end $$;

create or replace function public.admin_capacitacoes() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return query select to_jsonb(c) || jsonb_build_object('participantes', (select count(*) from participacoes p where p.capacitacao_id = c.id))
    from capacitacoes c order by c.data desc, c.id desc;
end $$;

create or replace function public.admin_excluir_capacitacao(p_id bigint) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  perform exigir_admin();
  delete from capacitacoes where id = p_id;   -- participações e registros ligados saem junto
end $$;

create or replace function public.admin_horas() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return query select jsonb_build_object('equipe_id', p.equipe_id, 'horas', sum(c.carga_horaria), 'capacitacoes', count(*))
    from participacoes p join capacitacoes c on c.id = p.capacitacao_id
    where c.data > current_date - 365 group by p.equipe_id;
end $$;

create or replace function public.admin_divergencias() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return query select jsonb_build_object('id', d.id, 'criadoEm', d.criado_em, 'corenInformado', d.coren_informado, 'nomeInformado', d.nome_informado,
      'equipeId', e.id, 'nome', e.nome, 'corenCadastro', e.coren, 'setor', e.setor, 'categoria', e.categoria)
    from divergencias d join equipe e on e.id = d.equipe_id
    where not d.resolvida order by d.criado_em desc;
end $$;

-- p_atualizar = true grava o COREN informado no cadastro; false só arquiva o aviso
create or replace function public.admin_resolver_divergencia(p_id bigint, p_atualizar boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
declare d divergencias;
begin
  perform exigir_admin();
  select * into d from divergencias where id = p_id;
  if p_atualizar then update equipe set coren = d.coren_informado where id = d.equipe_id; end if;
  update divergencias set resolvida = true where equipe_id = d.equipe_id and coren_informado is not distinct from d.coren_informado;
end $$;

create or replace function public.admin_config() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return (select coalesce(jsonb_object_agg(chave, valor), '{}') from site_config);
end $$;

-- ---------- Quem pode chamar o quê ----------
revoke execute on function public.identificar(text, text), public.minha_situacao(uuid), public.site_publico(),
  public.quiz_enviar(uuid, text, jsonb), public.frequencia(), public.indicadores_completos(),
  public.pessoa_json(public.equipe, uuid) from public;
grant execute on function public.identificar(text, text), public.minha_situacao(uuid), public.site_publico(),
  public.quiz_enviar(uuid, text, jsonb), public.indicadores_completos() to anon, authenticated;
revoke execute on function public.admin_definir_trilha(text, text, date), public.admin_registrar_capacitacao(text, date, numeric, text, text, text, text[], bigint[], text),
  public.admin_capacitacoes(), public.admin_excluir_capacitacao(bigint), public.admin_horas(), public.admin_divergencias(),
  public.admin_resolver_divergencia(bigint, boolean), public.admin_config() from public, anon;
grant execute on function public.admin_definir_trilha(text, text, date), public.admin_registrar_capacitacao(text, date, numeric, text, text, text, text[], bigint[], text),
  public.admin_capacitacoes(), public.admin_excluir_capacitacao(bigint), public.admin_horas(), public.admin_divergencias(),
  public.admin_resolver_divergencia(bigint, boolean), public.admin_config() to authenticated;

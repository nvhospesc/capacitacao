-- =====================================================================
-- Educação Permanente HOSPESC – banco de dados (Supabase / PostgreSQL)
-- Rode este arquivo inteiro no SQL Editor do Supabase. Pode rodar de novo
-- depois de mudanças: ele não apaga dados.
-- =====================================================================

-- ---------- Tabelas ----------
create table if not exists public.equipe (
  id          bigint generated always as identity primary key,
  nome        text not null,
  matricula   text,
  coren       text,                 -- só os números
  categoria   text not null,        -- 'Enfermeiro(a)', 'Técnico(a) de enfermagem', ...
  setor       text not null,
  vinculo     text,
  ativo       boolean not null default true,
  observacao  text,
  criado_em   timestamptz not null default now()
);
create index if not exists equipe_coren_idx on public.equipe (coren);

create table if not exists public.treinamentos (
  codigo          text primary key,
  titulo          text not null,
  versao          text not null default '1',
  publico         text[] not null default '{TODAS}',
  nota_min        integer not null default 70,
  validade_meses  integer not null default 12,
  ativo           boolean not null default false
);

create table if not exists public.questoes (
  codigo      text not null references public.treinamentos (codigo) on update cascade on delete cascade,
  n           integer not null,
  pergunta    text not null,
  alt_a       text not null,
  alt_b       text not null,
  alt_c       text not null,
  alt_d       text not null,
  correta     char(1) not null check (correta in ('A', 'B', 'C', 'D')),
  comentario  text,
  primary key (codigo, n)
);

create table if not exists public.registros (
  id              bigint generated always as identity primary key,
  criado_em       timestamptz not null default now(),
  codigo          text not null references public.treinamentos (codigo) on update cascade,
  versao          text not null,
  equipe_id       bigint references public.equipe (id) on delete set null,
  coren           text,
  nome_informado  text,
  conferencia     text not null,   -- 'Conferido', 'Conferido pelo NEP', 'COREN não encontrado', 'Nome não confere'
  acertos         integer,
  total           integer,
  nota            numeric(5, 1),
  aprovado        boolean not null,
  modalidade      text not null default 'Online',
  origem          text not null default 'Site',
  respostas       jsonb
);
create index if not exists registros_equipe_idx on public.registros (equipe_id, codigo);
create index if not exists registros_coren_idx on public.registros (coren, codigo, criado_em);

-- E-mails das contas do NEP que podem abrir o painel (nep.html)
create table if not exists public.nep_admins (
  email text primary key
);

-- ---------- Segurança: ninguém de fora lê as tabelas diretamente ----------
alter table public.equipe       enable row level security;
alter table public.treinamentos enable row level security;
alter table public.questoes     enable row level security;
alter table public.registros    enable row level security;
alter table public.nep_admins   enable row level security;
revoke all on public.equipe, public.treinamentos, public.questoes, public.registros, public.nep_admins from anon;
grant select, insert, update, delete on public.equipe, public.treinamentos, public.questoes, public.registros to authenticated;
grant select on public.nep_admins to authenticated;
grant usage on all sequences in schema public to authenticated;

create or replace function public.eh_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.nep_admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

do $$
declare t text;
begin
  foreach t in array array['equipe', 'treinamentos', 'questoes', 'registros'] loop
    execute format('drop policy if exists nep_total on public.%I', t);
    execute format('create policy nep_total on public.%I for all to authenticated using (public.eh_admin()) with check (public.eh_admin())', t);
  end loop;
  drop policy if exists nep_ve_admins on public.nep_admins;
  create policy nep_ve_admins on public.nep_admins for select to authenticated using (public.eh_admin());
end $$;

-- ---------- Funções auxiliares ----------
create or replace function public.sem_acento(t text) returns text
language sql immutable as $$
  select upper(translate(coalesce(t, ''),
    'áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ',
    'aaaaaeeeeiiiiooooouuuucnAAAAAEEEEIIIIOOOOOUUUUCN'));
$$;

create or replace function public.so_digitos(t text) returns text
language sql immutable as $$
  select nullif(ltrim(regexp_replace(coalesce(t, ''), '\D', '', 'g'), '0'), '');
$$;

create or replace function public.palavras(t text) returns text[]
language sql immutable as $$
  select coalesce(array_agg(p order by o), '{}')
  from unnest(regexp_split_to_array(trim(regexp_replace(public.sem_acento(t), '[^A-Z ]', ' ', 'g')), '\s+')) with ordinality as x(p, o)
  where p <> '' and p not in ('DA', 'DE', 'DO', 'DAS', 'DOS', 'E');
$$;

-- Mesmo primeiro nome e pelo menos mais um nome em comum (ou cadastro só com o primeiro nome)
create or replace function public.nome_confere(digitado text, cadastro text) returns boolean
language sql immutable as $$
  with a as (select public.palavras(digitado) w), b as (select public.palavras(cadastro) w)
  select coalesce(
    a.w[1] is not null and a.w[1] = b.w[1]
    and (cardinality(b.w) = 1 or cardinality(a.w) = 1 or a.w[2:] && b.w[2:]), false)
  from a, b;
$$;

create or replace function public.vnorm(v text) returns text
language sql immutable as $$
  select case
    when trim(coalesce(v, '')) ~ '^\d+([.,]\d+)?$'
      then regexp_replace(regexp_replace(replace(trim(v), ',', '.'), '(\.\d*?)0+$', '\1'), '\.$', '')
    else upper(trim(coalesce(v, ''))) end;
$$;

-- ---------- Situação de cada profissional em cada treinamento obrigatório ----------
create or replace function public.situacoes()
returns table (equipe_id bigint, nome text, matricula text, coren text, categoria text, setor text,
               codigo text, titulo text, versao text, situacao text, data_aprovacao timestamptz)
language sql stable security definer set search_path = public as $$
  with o as (
    select p.id, p.nome, p.matricula, p.coren, p.categoria, p.setor, t.codigo, t.titulo, t.versao, t.validade_meses
    from equipe p
    join treinamentos t on t.ativo and ('TODAS' = any (t.publico) or p.categoria = any (t.publico))
    where p.ativo
  ),
  r as (
    select o.id, o.codigo,
      max(g.criado_em) filter (where vnorm(g.versao) = vnorm(o.versao)
                               and g.criado_em > now() - make_interval(months => o.validade_meses)) as em_dia,
      max(g.criado_em) as ultima,
      bool_or(vnorm(g.versao) <> vnorm(o.versao)) as outra_versao
    from o join registros g on g.equipe_id = o.id and g.codigo = o.codigo and g.aprovado
    group by o.id, o.codigo
  )
  select o.id, o.nome, o.matricula, o.coren, o.categoria, o.setor, o.codigo, o.titulo, o.versao,
    case when r.em_dia is not null then 'Em dia'
         when r.ultima is null then 'Pendente'
         when r.outra_versao then 'Versão anterior'
         else 'Vencido' end,
    coalesce(r.em_dia, r.ultima)
  from o left join r on r.id = o.id and r.codigo = o.codigo;
$$;
revoke execute on function public.situacoes() from public, anon, authenticated;

-- =====================================================================
-- API pública do site (sem login)
-- =====================================================================

-- Treinamentos com avaliação disponível no site
create or replace function public.quiz_treinamentos() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('codigo', t.codigo, 'versao', t.versao, 'notaMin', t.nota_min, 'questoes', q.n) order by t.codigo), '[]')
  from treinamentos t join (select codigo, count(*) n from questoes group by codigo) q using (codigo)
  where t.ativo;
$$;

-- Questões de um treinamento, sem o gabarito
create or replace function public.quiz_questoes(p_codigo text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare t treinamentos;
begin
  select * into t from treinamentos where codigo = p_codigo and ativo;
  if not found then return jsonb_build_object('ok', false, 'erro', 'Treinamento não encontrado ou inativo.'); end if;
  return jsonb_build_object('ok', true, 'codigo', t.codigo, 'titulo', t.titulo, 'versao', t.versao, 'notaMin', t.nota_min,
    'questoes', coalesce((select jsonb_agg(jsonb_build_object('n', n, 'pergunta', pergunta,
        'alternativas', jsonb_build_array(alt_a, alt_b, alt_c, alt_d)) order by n)
      from questoes where codigo = t.codigo), '[]'));
end $$;

-- Corrige, confere COREN + nome na equipe e grava o resultado
create or replace function public.quiz_registrar(p_codigo text, p_coren text, p_nome text, p_respostas jsonb)
returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  t treinamentos;
  v_coren text := so_digitos(p_coren);
  v_nome text := upper(regexp_replace(trim(coalesce(p_nome, '')), '\s+', ' ', 'g'));
  v_pessoa bigint;
  v_conf text;
  v_acertos int := 0;
  v_total int := 0;
  v_nota numeric(5, 1);
  v_aprov boolean;
  v_corr jsonb := '[]';
  q record;
  r text;
begin
  if cardinality(palavras(v_nome)) < 2 then return jsonb_build_object('ok', false, 'erro', 'Informe o nome completo.'); end if;
  if v_coren is null or length(v_coren) > 9 then return jsonb_build_object('ok', false, 'erro', 'Informe o número do COREN (só os números).'); end if;
  select * into t from treinamentos where codigo = p_codigo and ativo;
  if not found then return jsonb_build_object('ok', false, 'erro', 'Treinamento não encontrado ou inativo.'); end if;
  if (select count(*) from registros where coren = v_coren and codigo = t.codigo and criado_em > now() - interval '1 hour') >= 5 then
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

  select id into v_pessoa from equipe where ativo and coren = v_coren and nome_confere(v_nome, nome) order by id limit 1;
  if found then v_conf := 'Conferido';
  elsif exists (select 1 from equipe where ativo and coren = v_coren) then v_conf := 'Nome não confere';
  else v_conf := 'COREN não encontrado'; end if;

  insert into registros (codigo, versao, equipe_id, coren, nome_informado, conferencia, acertos, total, nota, aprovado, respostas)
  values (t.codigo, t.versao, v_pessoa, v_coren, v_nome, v_conf, v_acertos, v_total, v_nota, v_aprov, p_respostas);

  return jsonb_build_object('ok', true, 'codigo', t.codigo, 'acertos', v_acertos, 'total', v_total, 'nota', v_nota,
    'notaMin', t.nota_min, 'aprovado', v_aprov, 'correcao', v_corr, 'conferido', v_conf = 'Conferido',
    'aviso', case when v_conf = 'Conferido' then '' else
      'Seu resultado foi gravado, mas o NEP vai conferir o cadastro (' || lower(v_conf) || ') antes de contar nos indicadores.' end);
end $$;

-- Indicadores sem nomes. Setores com menos de 3 profissionais entram em "Outros setores".
create or replace function public.indicadores() returns jsonb
language sql stable security definer set search_path = public as $$
  with s as (select * from situacoes()),
  tam as (select setor, count(*) n from equipe where ativo group by setor),
  pub as (select e.id, e.categoria, case when tam.n >= 3 then e.setor else 'Outros setores' end setor
          from equipe e join tam using (setor) where e.ativo),
  pessoa as (
    select pub.id, pub.setor, pub.categoria, count(s.codigo) obrig,
           count(*) filter (where s.situacao = 'Em dia') ok
    from pub left join s on s.equipe_id = pub.id group by pub.id, pub.setor, pub.categoria),
  grupos as (
    select setor, categoria, count(*) profissionais, sum(obrig) obrigacoes, sum(ok) em_dia,
           count(*) filter (where obrig > 0 and ok = obrig) completos
    from pessoa group by setor, categoria),
  por_treino as (
    select codigo, categoria, count(*) obrigacoes, count(*) filter (where situacao = 'Em dia') em_dia,
           count(*) filter (where situacao in ('Versão anterior', 'Vencido')) desatualizado
    from s group by codigo, categoria),
  meses as (
    select to_char(m, 'YYYY-MM') mes,
      (select count(*) from registros g where date_trunc('month', g.criado_em) = m) avaliacoes,
      (select count(*) from registros g where date_trunc('month', g.criado_em) = m and g.aprovado) aprovacoes
    from generate_series(date_trunc('month', now()) - interval '5 months', date_trunc('month', now()), interval '1 month') m)
  select jsonb_build_object(
    'ok', true,
    'atualizadoEm', to_char(now() at time zone 'America/Fortaleza', 'YYYY-MM-DD"T"HH24:MI'),
    'grupoMinimo', 3,
    'treinamentos', coalesce((select jsonb_agg(jsonb_build_object('codigo', t.codigo, 'titulo', t.titulo, 'versao', t.versao,
        'avaliacoes', (select count(*) from registros g where g.codigo = t.codigo),
        'notaMedia', (select round(avg(g.nota)) from registros g where g.codigo = t.codigo)) order by t.codigo)
      from treinamentos t where t.ativo), '[]'),
    'grupos', coalesce((select jsonb_agg(jsonb_build_object('setor', setor, 'categoria', categoria, 'profissionais', profissionais,
        'obrigacoes', obrigacoes, 'emDia', em_dia, 'completos', completos) order by setor, categoria) from grupos), '[]'),
    'porTreino', coalesce((select jsonb_agg(jsonb_build_object('codigo', codigo, 'categoria', categoria, 'obrigacoes', obrigacoes,
        'emDia', em_dia, 'desatualizado', desatualizado) order by codigo, categoria) from por_treino), '[]'),
    'meses', (select jsonb_agg(jsonb_build_object('mes', mes, 'avaliacoes', avaliacoes, 'aprovacoes', aprovacoes) order by mes) from meses)
  );
$$;

-- =====================================================================
-- Painel do NEP (precisa de login com e-mail cadastrado em nep_admins)
-- =====================================================================
create or replace function public.exigir_admin() returns void
language plpgsql stable security definer set search_path = public as $$
begin
  -- No SQL Editor do Supabase (usuário postgres) as funções do painel também funcionam.
  if eh_admin() or session_user in ('postgres', 'supabase_admin') then return; end if;
  raise exception 'Acesso restrito ao NEP.' using errcode = '42501';
end $$;

create or replace function public.admin_situacao() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return query select to_jsonb(s) from situacoes() s order by s.setor, s.categoria, s.nome, s.codigo;
end $$;

create or replace function public.admin_registros(p_so_pendentes boolean default false) returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return query
    select jsonb_build_object('id', g.id, 'criadoEm', g.criado_em, 'codigo', g.codigo, 'versao', g.versao, 'nota', g.nota,
      'aprovado', g.aprovado, 'conferencia', g.conferencia, 'corenInformado', g.coren, 'nomeInformado', g.nome_informado,
      'modalidade', g.modalidade, 'equipeId', g.equipe_id, 'nome', e.nome, 'setor', e.setor, 'categoria', e.categoria)
    from registros g left join equipe e on e.id = g.equipe_id
    where not p_so_pendentes or g.equipe_id is null
    order by g.criado_em desc limit 1000;
end $$;

create or replace function public.admin_equipe() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform exigir_admin();
  return query select to_jsonb(e) from equipe e order by e.setor, e.categoria, e.nome;
end $$;

-- Liga um resultado "a conferir" a um profissional da equipe
create or replace function public.admin_vincular(p_registro bigint, p_equipe bigint) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  perform exigir_admin();
  update registros set equipe_id = p_equipe, conferencia = 'Conferido pelo NEP' where id = p_registro;
end $$;

-- Registra treinamento presencial para vários profissionais de uma vez
create or replace function public.admin_presencial(p_codigo text, p_equipe bigint[], p_data date default current_date) returns integer
language plpgsql volatile security definer set search_path = public as $$
declare t treinamentos; n int;
begin
  perform exigir_admin();
  select * into t from treinamentos where codigo = p_codigo;
  if not found then raise exception 'Treinamento % não existe.', p_codigo; end if;
  insert into registros (criado_em, codigo, versao, equipe_id, coren, nome_informado, conferencia, aprovado, modalidade, origem)
  select p_data + time '12:00', t.codigo, t.versao, e.id, e.coren, e.nome, 'Conferido pelo NEP', true, 'Presencial', 'NEP'
  from equipe e where e.id = any (p_equipe);
  get diagnostics n = row_count;
  return n;
end $$;

-- Importa a equipe (lista de objetos com nome, matricula, coren, categoria, setor, vinculo, observacao).
-- p_substituir = true marca como inativo quem não está na lista nova.
create or replace function public.admin_importar_equipe(p_linhas jsonb, p_substituir boolean default false) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare l jsonb; v_id bigint; novos int := 0; atual int := 0; inat int := 0; vistos bigint[] := '{}';
begin
  perform exigir_admin();
  for l in select * from jsonb_array_elements(p_linhas) loop
    if coalesce(trim(l ->> 'nome'), '') = '' then continue; end if;
    select id into v_id from equipe
     where (so_digitos(l ->> 'coren') is not null and coren = so_digitos(l ->> 'coren') and categoria = l ->> 'categoria')
        or (so_digitos(l ->> 'coren') is null and sem_acento(nome) = sem_acento(l ->> 'nome'))
     order by id limit 1;
    if found then
      update equipe set nome = trim(l ->> 'nome'), matricula = nullif(trim(l ->> 'matricula'), ''),
        coren = coalesce(so_digitos(l ->> 'coren'), coren), categoria = l ->> 'categoria', setor = l ->> 'setor',
        vinculo = nullif(trim(l ->> 'vinculo'), ''), observacao = nullif(trim(l ->> 'observacao'), ''), ativo = true
      where id = v_id;
      atual := atual + 1;
    else
      insert into equipe (nome, matricula, coren, categoria, setor, vinculo, observacao)
      values (trim(l ->> 'nome'), nullif(trim(l ->> 'matricula'), ''), so_digitos(l ->> 'coren'), l ->> 'categoria', l ->> 'setor',
              nullif(trim(l ->> 'vinculo'), ''), nullif(trim(l ->> 'observacao'), ''))
      returning id into v_id;
      novos := novos + 1;
    end if;
    vistos := vistos || v_id;
  end loop;
  if p_substituir then
    update equipe set ativo = false where ativo and not (id = any (vistos));
    get diagnostics inat = row_count;
  end if;
  return jsonb_build_object('novos', novos, 'atualizados', atual, 'inativados', inat);
end $$;

create or replace function public.admin_ativo(p_equipe bigint, p_ativo boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  perform exigir_admin();
  update equipe set ativo = p_ativo where id = p_equipe;
end $$;

-- ---------- Quem pode chamar o quê ----------
revoke execute on all functions in schema public from public, anon;
grant execute on function public.quiz_treinamentos(), public.quiz_questoes(text),
  public.quiz_registrar(text, text, text, jsonb), public.indicadores() to anon, authenticated;
grant execute on function public.eh_admin(), public.admin_situacao(), public.admin_registros(boolean), public.admin_equipe(),
  public.admin_vincular(bigint, bigint), public.admin_presencial(text, bigint[], date),
  public.admin_importar_equipe(jsonb, boolean), public.admin_ativo(bigint, boolean) to authenticated;
grant execute on function public.sem_acento(text), public.so_digitos(text), public.palavras(text),
  public.nome_confere(text, text), public.vnorm(text) to authenticated;

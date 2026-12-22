-- =====================================================================
-- Calendário da Saúde no Painel do NEP: ações marcadas, status dos
-- materiais e etapas, e sugestões.
-- Rode este arquivo no SQL Editor do Supabase (depois do 01). Pode rodar
-- de novo: não apaga dados.
-- =====================================================================
create table if not exists public.calendario_marcas (
  acao        text primary key,
  marcado_por text,
  marcado_em  timestamptz not null default now()
);

create table if not exists public.calendario_sugestoes (
  id        bigint generated always as identity primary key,
  acao      text,                      -- vazio = sugestão geral
  texto     text not null check (char_length(texto) between 1 and 1000),
  autor     text,
  criado_em timestamptz not null default now()
);

-- status de cada material ou etapa de uma ação (sem linha = 'A fazer')
create table if not exists public.calendario_itens (
  acao           text not null,
  item           text not null,
  status         text not null check (status in ('A fazer', 'Em andamento', 'Pronto')),
  atualizado_por text,
  atualizado_em  timestamptz not null default now(),
  primary key (acao, item)
);

alter table public.calendario_itens     enable row level security;
alter table public.calendario_marcas    enable row level security;
alter table public.calendario_sugestoes enable row level security;
revoke all on public.calendario_itens, public.calendario_marcas, public.calendario_sugestoes from anon;
grant select, insert, update, delete on public.calendario_itens, public.calendario_marcas, public.calendario_sugestoes to authenticated;
grant usage on all sequences in schema public to authenticated;

do $$
declare t text;
begin
  foreach t in array array['calendario_itens', 'calendario_marcas', 'calendario_sugestoes'] loop
    execute format('drop policy if exists nep_total on public.%I', t);
    execute format('create policy nep_total on public.%I for all to authenticated using (public.eh_admin()) with check (public.eh_admin())', t);
  end loop;
end $$;

create or replace function public.admin_calendario() returns json
language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_admin() then raise exception 'Acesso restrito ao NEP.'; end if;
  return json_build_object(
    'marcas', coalesce((select json_agg(m) from calendario_marcas m), '[]'::json),
    'itens', coalesce((select json_agg(i) from calendario_itens i), '[]'::json),
    'sugestoes', coalesce((select json_agg(s order by s.criado_em desc) from calendario_sugestoes s), '[]'::json));
end $$;

create or replace function public.admin_calendario_marcar(p_acao text, p_feito boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_admin() then raise exception 'Acesso restrito ao NEP.'; end if;
  if p_feito then
    insert into calendario_marcas (acao, marcado_por) values (p_acao, auth.jwt() ->> 'email')
    on conflict (acao) do nothing;
  else
    delete from calendario_marcas where acao = p_acao;
  end if;
end $$;

create or replace function public.admin_calendario_item(p_acao text, p_item text, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_admin() then raise exception 'Acesso restrito ao NEP.'; end if;
  insert into calendario_itens (acao, item, status, atualizado_por)
  values (p_acao, p_item, p_status, auth.jwt() ->> 'email')
  on conflict (acao, item) do update
    set status = excluded.status, atualizado_por = excluded.atualizado_por, atualizado_em = now();
end $$;

create or replace function public.admin_sugestao_incluir(p_acao text, p_texto text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_admin() then raise exception 'Acesso restrito ao NEP.'; end if;
  insert into calendario_sugestoes (acao, texto, autor)
  values (nullif(p_acao, ''), trim(p_texto), auth.jwt() ->> 'email');
end $$;

create or replace function public.admin_sugestao_excluir(p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_admin() then raise exception 'Acesso restrito ao NEP.'; end if;
  delete from calendario_sugestoes where id = p_id;
end $$;

revoke all on function public.admin_calendario(), public.admin_calendario_marcar(text, boolean),
  public.admin_calendario_item(text, text, text),
  public.admin_sugestao_incluir(text, text), public.admin_sugestao_excluir(bigint) from public, anon;
grant execute on function public.admin_calendario(), public.admin_calendario_marcar(text, boolean),
  public.admin_calendario_item(text, text, text),
  public.admin_sugestao_incluir(text, text), public.admin_sugestao_excluir(bigint) to authenticated;

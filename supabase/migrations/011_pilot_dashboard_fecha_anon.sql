-- Fecha o acesso anônimo ao painel do piloto.
--
-- Problema: a pilot_dashboard() (008–010) estava com grant execute to anon.
-- Como é SECURITY DEFINER (bypassa RLS), qualquer um com a anon/publishable key
-- do app — que está no bundle de todo install — podia chamar /rest/v1/rpc/
-- pilot_dashboard e ler os agregados do piloto sem login. Dados são anônimos
-- (sem nome/idade), mas é métrica de negócio exposta e quebra a invariante do
-- modelo (visão agregada só via credencial privilegiada).
--
-- Correção: a função passa a EXIGIR um token guardado em pilot_config — uma
-- tabela com RLS ligado e ZERO policies, então nem anon nem authenticated a leem
-- via PostgREST; só esta função a enxerga, por rodar como owner. O VALOR do token
-- NÃO vive nesta migration (não vai pro git) — é inserido à parte no SQL Editor.
-- Quem tem só a app key deixa de ler; o painel passa o token e continua vivo.
--
-- Reversível: reaplicar a 010 recria a versão sem-arg (não faça sem reabrir o furo).

-- 1) Cofre do token: RLS ligado, nenhuma policy → invisível via API pública.
create table if not exists pilot_config (
  id              int primary key default 1,
  dashboard_token text not null,
  constraint pilot_config_singleton check (id = 1)
);
alter table pilot_config enable row level security;
-- (de propósito, sem policies: só o SECURITY DEFINER abaixo lê esta tabela)

-- 2) Nova versão da função: valida o token antes de devolver qualquer coisa.
create or replace function pilot_dashboard(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_result jsonb;
begin
  if not exists (select 1 from pilot_config where dashboard_token = p_token) then
    raise exception 'unauthorized' using errcode = '42501';
  end if;

  with sess as (
    select child_profile_id,
           (coalesce(client_ts, created_at) at time zone 'America/Sao_Paulo')::date as d
    from pilot_events where event = 'session_open'
  ),
  sess_agg as (
    select child_profile_id, min(d) as first_day, max(d) as last_day,
           count(distinct d) as dias_ativos
    from sess group by child_profile_id
  ),
  ret as (
    select s.child_profile_id, bool_or(s.d >= a.first_day + 7) as voltou_apos_7d
    from sess s join sess_agg a using (child_profile_id) group by s.child_profile_id
  ),
  lessons as (
    select child_profile_id,
           array_agg(params->>'unit_id' order by coalesce(client_ts, created_at))
             filter (where params ? 'unit_id') as trilha
    from pilot_events where event = 'lesson_complete' group by child_profile_id
  ),
  m as (
    select child_profile_id,
           min(coalesce(client_ts, created_at)) as first_seen,
           max(coalesce(client_ts, created_at)) as last_seen,
           max(day_index) as max_day_index,
           count(*) filter (where event = 'lesson_complete') as licoes,
           count(*) filter (where event = 'mission_complete'
                             and (params->>'withProof')::boolean) as missoes_prova,
           count(*) filter (where event = 'mission_complete') as missoes_total,
           bool_or(event = 'company_created') as criou_empresa
    from pilot_events group by child_profile_id
  ),
  j as (
    select m.child_profile_id, m.first_seen, m.last_seen, m.max_day_index,
           m.licoes, m.missoes_prova, m.missoes_total, m.criou_empresa,
           coalesce(sa.dias_ativos, 0) as dias_ativos,
           coalesce(r.voltou_apos_7d, false) as voltou_apos_7d,
           coalesce(l.trilha, array[]::text[]) as trilha,
           (sa.first_day <= (now() at time zone 'America/Sao_Paulo')::date - 7) as elegivel_7d,
           (sa.last_day  >= (now() at time zone 'America/Sao_Paulo')::date - 7) as ativa_recente
    from m
    left join sess_agg sa using (child_profile_id)
    left join ret r using (child_profile_id)
    left join lessons l using (child_profile_id)
  ),
  ranked as (select *, row_number() over (order by first_seen) as n from j)
  select jsonb_build_object(
    'generated_at', now(),
    'overview', jsonb_build_object(
      'total_criancas',    (select count(*) from ranked),
      'elegiveis_7d',      (select count(*) from ranked where elegivel_7d),
      'voltaram_apos_7d',  (select count(*) from ranked where voltou_apos_7d),
      'd7_rate',           round(100.0 * (select count(*) from ranked where voltou_apos_7d)
                                       / nullif((select count(*) from ranked where elegivel_7d), 0)),
      'multi_dia',         (select count(*) from ranked where dias_ativos >= 2),
      'ativas_ultimos_7d', (select count(*) from ranked where ativa_recente),
      'empresas_criadas',  (select count(*) from ranked where criou_empresa),
      'missoes_com_prova', (select coalesce(sum(missoes_prova), 0) from ranked),
      'missoes_total',     (select coalesce(sum(missoes_total), 0) from ranked),
      'licoes_total',      (select coalesce(sum(licoes), 0) from ranked)
    ),
    'criancas', coalesce((
      select jsonb_agg(jsonb_build_object(
        'rotulo', 'Criança ' || n, 'primeiro_acesso', first_seen, 'ultimo_acesso', last_seen,
        'dias_ativos', dias_ativos, 'voltou_apos_7d', voltou_apos_7d, 'elegivel_7d', elegivel_7d,
        'ativa_recente', ativa_recente, 'max_day_index', max_day_index, 'licoes', licoes,
        'missoes_com_prova', missoes_prova, 'missoes_total', missoes_total,
        'criou_empresa', criou_empresa, 'trilha', to_jsonb(trilha)
      ) order by n) from ranked
    ), '[]'::jsonb)
  ) into v_result;

  return v_result;
end;
$$;

-- 3) Fecha a superfície: remove a versão sem-arg (aberta a anon) e tranca grants.
drop function if exists pilot_dashboard();
revoke all on function pilot_dashboard(text) from public;
grant execute on function pilot_dashboard(text) to anon;  -- pode chamar, mas só passa com o token

-- 4) Higiene: a trigger function não precisa ser executável por ninguém diretamente.
--    (o trigger continua funcionando — roda no contexto do owner, não do chamador.)
revoke all on function handle_new_parent_user() from public, anon, authenticated;

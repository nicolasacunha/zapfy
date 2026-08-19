-- Painel do piloto: leitura AGREGADA e ANONIMIZADA de pilot_events.
--
-- Por que SECURITY DEFINER: as policies da 005/006 só deixam cada pai ler os
-- eventos dos próprios filhos (child_profile_id via profiles.parent_id). Um
-- painel único precisa ver as ~12 crianças juntas, e nenhuma sessão de pai
-- consegue isso. Esta função roda com o privilégio do owner e devolve só
-- CONTAGENS agregadas + um rótulo "Criança N" por perfil — zero PII: sem nome,
-- sem idade, sem conteúdo de evento. Por isso é seguro conceder a anon.
--
-- Reversível: drop function pilot_dashboard();

create or replace function pilot_dashboard()
returns jsonb
language sql
security definer
set search_path = public
as $$
  with base as (
    select
      child_profile_id,
      min(coalesce(client_ts, created_at)) as first_seen,
      max(coalesce(client_ts, created_at)) as last_seen,
      count(distinct day_index) filter (where event = 'session_open')            as dias_ativos,
      bool_or(event = 'session_open' and day_index >= 1)                         as voltou_d1,
      bool_or(event = 'session_open' and day_index >= 7)                         as voltou_d7,
      count(*) filter (where event = 'lesson_complete')                          as licoes,
      count(*) filter (where event = 'mission_complete'
                         and (params->>'withProof')::boolean)                    as missoes_prova,
      bool_or(event = 'company_created')                                         as criou_empresa
    from pilot_events
    group by child_profile_id
  ),
  ranked as (
    select *, row_number() over (order by first_seen) as n
    from base
  )
  select jsonb_build_object(
    'generated_at', now(),
    'overview', jsonb_build_object(
      'total_criancas',    (select count(*) from ranked),
      'ativas_d1',         (select count(*) from ranked where voltou_d1),
      'ativas_d7',         (select count(*) from ranked where voltou_d7),
      'd1_rate',           round(100.0 * (select count(*) from ranked where voltou_d1)
                                       / nullif((select count(*) from ranked), 0)),
      'd7_rate',           round(100.0 * (select count(*) from ranked where voltou_d7)
                                       / nullif((select count(*) from ranked), 0)),
      'empresas_criadas',  (select count(*) from ranked where criou_empresa),
      'missoes_com_prova', (select coalesce(sum(missoes_prova), 0) from ranked),
      'licoes_total',      (select coalesce(sum(licoes), 0) from ranked)
    ),
    'criancas', coalesce((
      select jsonb_agg(jsonb_build_object(
        'rotulo',           'Criança ' || n,
        'dias_ativos',      dias_ativos,
        'voltou_d1',        voltou_d1,
        'voltou_d7',        voltou_d7,
        'licoes',           licoes,
        'missoes_com_prova',missoes_prova,
        'criou_empresa',    criou_empresa,
        'primeiro_acesso',  first_seen,
        'ultimo_acesso',    last_seen
      ) order by n)
      from ranked
    ), '[]'::jsonb)
  );
$$;

revoke all on function pilot_dashboard() from public;
grant execute on function pilot_dashboard() to anon, authenticated;

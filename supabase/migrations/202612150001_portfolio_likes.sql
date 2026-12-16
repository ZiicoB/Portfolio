-- The browser can only read the total and change its own vote via the RPC.
begin;

create schema if not exists portfolio_private;
revoke all on schema portfolio_private from public, anon, authenticated;

create table if not exists portfolio_private.likes (
  visitor_hash bytea primary key
);
alter table portfolio_private.likes enable row level security;
revoke all on portfolio_private.likes from public, anon, authenticated;

create or replace function public.portfolio_like(visitor uuid, desired boolean default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  fingerprint bytea := pg_catalog.sha256(pg_catalog.uuid_send(visitor));
begin
  if visitor is null then
    raise exception 'Missing visitor';
  end if;

  if desired is true then
    insert into portfolio_private.likes (visitor_hash) values (fingerprint)
    on conflict (visitor_hash) do nothing;
  elsif desired is false then
    delete from portfolio_private.likes where visitor_hash = fingerprint;
  end if;

  return (
    select jsonb_build_object(
      'count', count(*),
      'liked', coalesce(bool_or(visitor_hash = fingerprint), false)
    )
    from portfolio_private.likes
  );
end;
$$;

revoke all on function public.portfolio_like(uuid, boolean) from public;
grant execute on function public.portfolio_like(uuid, boolean) to anon, authenticated;

commit;

create table public.room_guest_sessions (
  room_id uuid references public.game_rooms(id) on delete cascade,
  ticket uuid not null,
  player_id uuid not null unique references public.room_players(id) on delete cascade,
  primary key (room_id, ticket)
);
alter table public.room_guest_sessions enable row level security;
revoke all on public.room_guest_sessions from public, anon, authenticated;

-- The guest_id sent through Presence is public. Only the private ticket can
-- reactivate or deactivate the corresponding player through this function.
create function public.set_room_membership(p_room uuid, p_ticket uuid, p_guest text, p_nickname text, p_active boolean)
returns setof public.room_players
language plpgsql security definer set search_path = '' as $$
declare
  player uuid;
begin
  if p_ticket is null or p_active is null then
    raise exception 'Missing session';
  end if;
  perform 1 from public.game_rooms where id=p_room and (is_active or not p_active) for update;
  if not found then raise exception 'Room unavailable'; end if;

  select player_id into player from public.room_guest_sessions
    where room_id=p_room and ticket=p_ticket;
  if p_active and (nullif(trim(p_nickname),'') is null or length(p_nickname)>20) then
    raise exception 'Invalid nickname';
  end if;
  if player is null then
    if not p_active then return; end if;
    if nullif(p_guest,'') is null then raise exception 'Missing guest'; end if;
    insert into public.room_players(room_id,guest_id,nickname,is_active)
      values(p_room,p_guest,trim(p_nickname),true) returning id into player;
    insert into public.room_guest_sessions values(p_room,p_ticket,player);
  else
    update public.room_players set is_active=p_active,
      nickname=case when p_active then trim(p_nickname) else nickname end
      where id=player and room_id=p_room;
  end if;
  return query select * from public.room_players where id=player and room_id=p_room;
end;
$$;
revoke execute on function public.set_room_membership(uuid,uuid,text,text,boolean) from public;
grant execute on function public.set_room_membership(uuid,uuid,text,text,boolean) to anon, authenticated;

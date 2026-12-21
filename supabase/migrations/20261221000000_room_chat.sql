create table public.room_messages (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.game_rooms(id) on delete cascade,
  player_id uuid not null references public.room_players(id) on delete cascade,
  nickname text not null,
  body text not null check (char_length(body) between 1 and 500),
  sent_at timestamptz not null default now(),
  request_id uuid not null,
  unique (player_id, request_id)
);
create index room_messages_recent on public.room_messages(room_id, id desc);
alter table public.room_messages enable row level security;
revoke all on public.room_messages from public, anon, authenticated;

-- The public realtime channel carries only a notification. Resolve the sender
-- and authorize both reads and writes using the private membership ticket.
create function public.room_chat(p_room uuid, p_ticket uuid, p_request uuid default null, p_body text default null)
returns table (id bigint, player_id uuid, nickname text, body text, sent_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare
  sender public.room_players;
begin
  select p.* into sender from public.room_guest_sessions s
    join public.room_players p on p.id=s.player_id and p.room_id=s.room_id
    join public.game_rooms r on r.id=s.room_id
    where s.room_id=p_room and s.ticket=p_ticket and p.is_active and r.is_active;
  if not found then raise exception 'Inactive room membership'; end if;

  if p_body is not null then
    if p_request is null or p_body !~ '[^[:space:]]' then raise exception 'Invalid message'; end if;
    perform 1 from public.game_rooms where game_rooms.id=p_room for update;
    insert into public.room_messages(room_id, player_id, nickname, body, request_id)
      values(p_room, sender.id, sender.nickname, trim(p_body), p_request)
      on conflict on constraint room_messages_player_id_request_id_key do nothing;

    delete from public.room_messages m where m.room_id=p_room and m.id <= (
      select old.id from public.room_messages old where old.room_id=p_room
      order by old.id desc offset 100 limit 1
    );
  end if;

  return query select m.id, m.player_id, m.nickname, m.body, m.sent_at
    from public.room_messages m where m.room_id=p_room order by m.id;
end;
$$;
revoke execute on function public.room_chat(uuid,uuid,uuid,text) from public;
grant execute on function public.room_chat(uuid,uuid,uuid,text) to anon, authenticated;

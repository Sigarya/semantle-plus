alter table public.room_guesses add column round_no integer not null default 1;
create index room_guess_round on public.room_guesses(room_id, round_no, guess_order);

-- Keep the chooser's capability out of public room data and realtime events.
create table public.room_rematches (
  room_id uuid primary key references public.game_rooms(id) on delete cascade,
  round_no integer not null default 1,
  chooser uuid,
  ticket uuid,
  expires_at timestamptz
);
alter table public.room_rematches enable row level security;
revoke all on public.room_rematches from public, anon, authenticated;

create function public.room_rematch(p_room uuid, p_player uuid, p_ticket uuid,
  p_round integer, p_action text, p_date date default null)
returns table (round_no integer, word_date date, chooser_name text, mine boolean)
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  state public.room_rematches;
  day date;
begin
  if not exists (select from public.room_players where id=p_player and room_id=p_room and is_active)
     or p_ticket is null then raise exception 'Inactive player'; end if;

  -- Serialize competing claims and starts, including retries from an old round.
  select r.word_date into strict day from public.game_rooms r
    where r.id=p_room and r.is_active for update;
  insert into public.room_rematches(room_id) values (p_room) on conflict do nothing;
  select * into strict state from public.room_rematches where room_id=p_room;

  if state.expires_at <= now() or not exists (
    select from public.room_players where id=state.chooser and is_active
  ) then
    state.chooser := null;
    state.ticket := null;
  end if;

  if p_round = state.round_no then
    if p_action='claim' and state.chooser is null and exists (
      select from public.room_guesses g where g.room_id=p_room and g.round_no=p_round and g.is_correct
    ) then
      state.chooser := p_player;
      state.ticket := p_ticket;
      state.expires_at := now() + interval '2 minutes';
      update public.room_rematches set chooser=p_player, ticket=p_ticket, expires_at=state.expires_at
        where room_id=p_room;
    elsif p_action='start' and state.chooser=p_player and state.ticket=p_ticket then
      if p_date=day or p_date >= (now() at time zone 'UTC')::date or not exists (
        select from public.daily_words where date=p_date and is_active
      ) then raise exception 'Invalid game date'; end if;
      day := p_date;
      state.round_no := state.round_no + 1;
      state.chooser := null;
      state.ticket := null;
      update public.game_rooms set word_date=day where id=p_room;
      update public.room_rematches set round_no=state.round_no, chooser=null, ticket=null, expires_at=null
        where room_id=p_room;
    end if;
  end if;
  return query select state.round_no, day,
    (select nickname::text from public.room_players where id=state.chooser),
    coalesce(state.ticket=p_ticket and state.chooser=p_player,false);
end;
$$;

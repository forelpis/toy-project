-- Emotion records: what remains after the written body burns away.
-- Only the chosen emotion, its size, and when it was written. Never the body or anything derived from it
-- (see docs/decisions/record-body-storage.md).
create table public.emotion_records (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  emotion_level text not null check (emotion_level in ('tag', 'group', 'family')),
  emotion_id text not null check (char_length(emotion_id) between 1 and 64),
  intensity smallint not null check (intensity between 1 and 10),
  written_at timestamptz not null default now()
);

create index emotion_records_user_id_written_at_idx
  on public.emotion_records (user_id, written_at desc);

-- Least privilege: signed-in users read their own records and add new ones.
-- user_id and written_at come from defaults, so clients cannot set them.
-- Records are never edited or deleted by users.
revoke all on public.emotion_records from anon, authenticated;
grant select on public.emotion_records to authenticated;
grant insert (emotion_level, emotion_id, intensity) on public.emotion_records to authenticated;
grant select, insert, update, delete on public.emotion_records to service_role;

alter table public.emotion_records enable row level security;

create policy "Users can view their own emotion records"
on public.emotion_records for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Users can add their own emotion records"
on public.emotion_records for insert
to authenticated
with check ( (select auth.uid()) = user_id );

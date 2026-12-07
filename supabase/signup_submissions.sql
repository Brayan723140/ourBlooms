create table if not exists public.signup_submissions (
    id uuid primary key default gen_random_uuid(),
    username text not null check (char_length(btrim(username)) between 1 and 50),
    email text not null check (char_length(btrim(email)) between 3 and 254),
    created_at timestamptz not null default now()
);

alter table public.signup_submissions
    add column if not exists username text;

alter table public.signup_submissions enable row level security;

revoke all on table public.signup_submissions from public, anon, authenticated;
grant insert on table public.signup_submissions to anon, authenticated;

drop policy if exists "Allow signup submissions" on public.signup_submissions;
create policy "Allow signup submissions"
    on public.signup_submissions
    for insert
    to anon, authenticated
    with check (
        char_length(btrim(username)) between 1 and 50
        and char_length(btrim(email)) between 3 and 254
    );

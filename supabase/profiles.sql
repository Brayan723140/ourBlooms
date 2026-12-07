create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    username text not null check (char_length(btrim(username)) between 1 and 50),
    created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on table public.profiles from public, anon, authenticated;
grant select on table public.profiles to authenticated;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
    on public.profiles
    for select
    to authenticated
    using ((select auth.uid()) = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
    new_username text := btrim(coalesce(new.raw_user_meta_data ->> 'username', ''));
begin
    if char_length(new_username) between 1 and 50 then
        insert into public.profiles (id, username)
        values (new.id, new_username);
    end if;

    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

revoke all on function public.handle_new_user() from public, anon, authenticated;

insert into public.profiles (id, username)
select
    users.id,
    btrim(users.raw_user_meta_data ->> 'username')
from auth.users as users
where char_length(btrim(coalesce(users.raw_user_meta_data ->> 'username', ''))) between 1 and 50
on conflict (id) do nothing;

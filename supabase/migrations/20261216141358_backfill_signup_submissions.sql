insert into public.signup_submissions (username, email)
select
    btrim(u.raw_user_meta_data ->> 'username'),
    btrim(u.email)
from auth.users as u
where u.email is not null
    and char_length(btrim(coalesce(u.raw_user_meta_data ->> 'username', ''))) between 1 and 50
    and char_length(btrim(u.email)) between 3 and 254
    and not exists (
        select 1
        from public.signup_submissions as s
        where lower(btrim(s.email)) = lower(btrim(u.email))
    );
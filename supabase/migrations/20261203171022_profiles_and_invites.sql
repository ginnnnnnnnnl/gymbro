-- phase 1B -> create one profile per one user, and a list of invites the admin has made

-- profiles table--
create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    display_name text not null default '',
    is_admin boolean not null default false,
    create_at timestamptz not null default now()
);

--turn on rls
alter table public.profiles enable row level security;

-- start from "no access" for all users -> not loged in and loged in
revoke all on public.profiles from anon, authenticated;
-- grant some one auth
grant select on public.profiles to authenticated;
-- make an update to browser -> loged in user will be authenticated
grant update (display_name) on public.profiles to authenticated; --never be admin

--create rls policy -> for user who read their data
create policy "User can read their own profile"
    on public.profiles for select
    to authenticated
    using ((select auth.uid()) = id);
--create rls policy -> for user who update their data
create policy "Users can update their own profile"
    on public.profiles for update
    to authenticated
    using ((select auth.uid()) = id)
    with check ((select auth.uid()) = id);

-- invites table 
create table public.invites (
    id uuid primary key default gen_random_uuid(),
    email text not null,
    create_by uuid not null references public.profiles (id),
    create_at timestamptz not null default now(),
    used_at timestamptz
);

-- turn on rls
alter table public.invites enable row level security;

-- no policy, no grant for all (loged in user and non log in user)
revoke all on public.invites from anon, authenticated;


-- when db create user in auth.user -> we want to match row in profiles table -> with out remembering to do it in our code
-- so make the function
-- make function stored in the db
create function public.handle_new_user()
-- this function run by trigger
returns trigger
-- using waht programming language
language plpgsql
-- run this function with permission of whoever created it (db's owner) | user can't create insert into profiles themselves, but this function can
security definer
-- let this function know that it can't guess which schema name means -> so we write public.profiles -> this stop trick that someone makes a fake table with the same name
set search_path = ''
-- $$ begin function
as $$
begin
    -- add profile row | new = user row that was just inserted | new.id = new user's id
    insert into public.profiles (id) values (new.id);
    return new;
end;
-- the end of function
$$;

-- 
create trigger on_auth_user_created
    -- run it after row was added to auth.users
    after insert on auth.users
    -- run this function on every row (new)
    for each row execute function
public.handle_new_user();

-- trigger = Code the db runs by itself when something happens like "a user was created"
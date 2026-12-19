-- AR HOSTING backend upgrade. Run AFTER the original five-table SQL.
-- Creates a profile for each NEW Supabase Auth signup and secure admin read policies.

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, username, role)
  values (new.id, new.email,
          coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
          'customer')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_ar_hosting on auth.users;
create trigger on_auth_user_created_ar_hosting
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_ar_hosting_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles
                 where id = auth.uid() and role = 'admin');
$$;
grant execute on function public.is_ar_hosting_admin() to authenticated;

drop policy if exists "Admin read all profiles" on public.profiles;
create policy "Admin read all profiles" on public.profiles
for select to authenticated using (public.is_ar_hosting_admin());

drop policy if exists "Admin read all orders" on public.orders;
create policy "Admin read all orders" on public.orders
for select to authenticated using (public.is_ar_hosting_admin());

drop policy if exists "Admin read all servers" on public.servers;
create policy "Admin read all servers" on public.servers
for select to authenticated using (public.is_ar_hosting_admin());

drop policy if exists "Admin read waitlist" on public.waitlist;
create policy "Admin read waitlist" on public.waitlist
for select to authenticated using (public.is_ar_hosting_admin());

drop policy if exists "Admin read plans" on public.plans;
create policy "Admin read plans" on public.plans
for select to authenticated using (public.is_ar_hosting_admin());

drop policy if exists "Read active plans" on public.plans;
create policy "Read active plans" on public.plans
for select to anon, authenticated using (active = true);

-- After creating your own account through customer.html, promote ONLY that account:
-- update public.profiles set role = 'admin' where email = 'YOUR_LOGIN_EMAIL';
-- Never add a public policy that lets users update their own role.

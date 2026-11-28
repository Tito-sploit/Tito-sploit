-- Tito Sploit: create the public plans table and restrict edits to one admin user.
-- Before running: replace BOTH occurrences of PASTE_ADMIN_USER_UUID_HERE
-- with the User UID shown in Supabase > Authentication > Users.

create table if not exists public.site_plans (
  id integer primary key,
  name text not null,
  price text not null,
  note text not null,
  sort_order integer not null default 0
);

alter table public.site_plans enable row level security;

grant select on public.site_plans to anon, authenticated;
grant update on public.site_plans to authenticated;

drop policy if exists "Anyone can read site plans" on public.site_plans;
create policy "Anyone can read site plans"
on public.site_plans
for select
to anon, authenticated
using (true);

drop policy if exists "Only configured admin can update site plans" on public.site_plans;
create policy "Only configured admin can update site plans"
on public.site_plans
for update
to authenticated
using (auth.uid() = 'b1ad0b91-e3d4-4f7e-94b7-aeaae4d70b4c::uuid)
with check (auth.uid() = 'b1ad0b91-e3d4-4f7e-94b7-aeaae4d70b4c'::uuid);

insert into public.site_plans (id, name, price, note, sort_order)
values
  (1, 'اشتراك لمرة واحدة', '$49', 'USD / مرة واحدة', 1),
  (2, 'اشتراك شهري', '$999', 'USD / شهرياً', 2),
  (3, 'اشتراك سنوي', '$9,999', 'USD / سنوياً', 3),
  (4, 'عقد مخصص مفتوح', 'حسب الاتفاق', 'نطاق مخصص', 4)
on conflict (id) do nothing;

-- Ejecuta en Supabase > SQL Editor.
create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('contacto','comercial')),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 160),
  phone text check (char_length(phone) <= 30),
  subject text check (char_length(subject) <= 120),
  message text not null check (char_length(message) between 10 and 2000),
  business text check (char_length(business) <= 120),
  city text check (char_length(city) <= 80),
  query_type text check (char_length(query_type) <= 40)
);
create table public.staff (user_id uuid primary key references auth.users on delete cascade);
alter table public.contact_requests enable row level security;
alter table public.staff enable row level security;
-- El público solo puede INSERTAR. Nadie puede leer solicitudes ajenas.
create policy "anon inserta" on public.contact_requests for insert to anon with check (true);
-- Solo el personal registrado en 'staff' puede leer.
create policy "staff lee" on public.contact_requests for select to authenticated
  using (exists (select 1 from public.staff s where s.user_id = auth.uid()));
-- Límite: máx. 3 solicitudes por correo cada hora.
create function public.limit_requests() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from contact_requests where lower(email)=lower(new.email) and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'rate_limited';
  end if;
  return new;
end $$;
create trigger limit_requests before insert on public.contact_requests for each row execute function public.limit_requests();

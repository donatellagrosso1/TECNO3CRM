-- ============================================================
--  Tecno3 CRM · Esquema de base de datos (Supabase / PostgreSQL)
--  Copiá y pegá TODO esto en Supabase → SQL Editor → Run.
-- ============================================================

-- ---------- Perfiles de usuario (roles y permisos) ----------
create table if not exists public.profiles (
  id            uuid primary key references auth.users on delete cascade,
  nombre        text,
  email         text,
  role          text not null default 'empleado' check (role in ('admin','empleado')),
  activo        boolean not null default false,   -- el admin debe activar cada empleado
  perm_clientes boolean not null default true,
  perm_ventas   boolean not null default true,
  perm_soporte  boolean not null default true,
  perm_reportes boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------- Clientes ----------
create table if not exists public.clientes (
  id              uuid primary key default gen_random_uuid(),
  nombre          text not null,
  tipo            text not null default 'particular' check (tipo in ('particular','empresa')),
  telefono        text,
  instagram       text,
  email           text,
  notas           text,
  ultimo_contacto date,
  creado_por      uuid references auth.users,
  created_at      timestamptz not null default now()
);

-- ---------- Ventas (productos y servicio técnico) ----------
create table if not exists public.ventas (
  id          uuid primary key default gen_random_uuid(),
  cliente_id  uuid references public.clientes on delete cascade,
  fecha       date not null default current_date,
  detalle     text,
  monto       numeric not null default 0,
  medio_pago  text default 'Mercado Pago',
  tipo        text not null default 'producto' check (tipo in ('producto','servicio')),
  creado_por  uuid references auth.users,
  created_at  timestamptz not null default now()
);

-- ---------- Soporte y pedidos ----------
create table if not exists public.tickets (
  id          uuid primary key default gen_random_uuid(),
  cliente_id  uuid references public.clientes on delete cascade,
  tipo        text not null default 'soporte' check (tipo in ('soporte','pedido')),
  descripcion text,
  estado      text not null default 'abierto' check (estado in ('abierto','en_proceso','resuelto')),
  fecha       date not null default current_date,
  creado_por  uuid references auth.users,
  created_at  timestamptz not null default now()
);

create index if not exists idx_ventas_cliente on public.ventas(cliente_id);
create index if not exists idx_tickets_cliente on public.tickets(cliente_id);

-- ============================================================
--  Funciones de seguridad (SECURITY DEFINER para evitar
--  recursión de RLS al leer la tabla profiles).
-- ============================================================
create or replace function public.is_active()
returns boolean language sql security definer stable
set search_path = public as $$
  select coalesce((select activo from public.profiles where id = auth.uid()), false);
$$;

create or replace function public.is_admin()
returns boolean language sql security definer stable
set search_path = public as $$
  select coalesce((select role = 'admin' and activo from public.profiles where id = auth.uid()), false);
$$;

-- has_perm('clientes'|'ventas'|'soporte'|'reportes')
create or replace function public.has_perm(cap text)
returns boolean language sql security definer stable
set search_path = public as $$
  select coalesce((
    select p.activo and (p.role = 'admin' or
      case cap
        when 'clientes' then p.perm_clientes
        when 'ventas'   then p.perm_ventas
        when 'soporte'  then p.perm_soporte
        when 'reportes' then p.perm_reportes
        else false
      end)
    from public.profiles p where p.id = auth.uid()
  ), false);
$$;

-- ============================================================
--  Alta automática de perfil cuando se registra un usuario
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer
set search_path = public as $$
begin
  insert into public.profiles (id, email, nombre)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'nombre', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
--  Row Level Security
-- ============================================================
alter table public.profiles enable row level security;
alter table public.clientes enable row level security;
alter table public.ventas   enable row level security;
alter table public.tickets  enable row level security;

-- ---- profiles ----
drop policy if exists "perfil propio o admin ve todo" on public.profiles;
create policy "perfil propio o admin ve todo" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "solo admin edita perfiles" on public.profiles;
create policy "solo admin edita perfiles" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

-- ---- clientes ----
drop policy if exists "ver clientes" on public.clientes;
create policy "ver clientes" on public.clientes
  for select using (public.is_active());

drop policy if exists "crear clientes" on public.clientes;
create policy "crear clientes" on public.clientes
  for insert with check (public.has_perm('clientes'));

drop policy if exists "editar clientes" on public.clientes;
create policy "editar clientes" on public.clientes
  for update using (public.has_perm('clientes')) with check (public.has_perm('clientes'));

drop policy if exists "borrar clientes solo admin" on public.clientes;
create policy "borrar clientes solo admin" on public.clientes
  for delete using (public.is_admin());

-- ---- ventas ----
drop policy if exists "ver ventas" on public.ventas;
create policy "ver ventas" on public.ventas
  for select using (public.is_active());

drop policy if exists "crear ventas" on public.ventas;
create policy "crear ventas" on public.ventas
  for insert with check (public.has_perm('ventas'));

drop policy if exists "editar ventas" on public.ventas;
create policy "editar ventas" on public.ventas
  for update using (public.has_perm('ventas')) with check (public.has_perm('ventas'));

drop policy if exists "borrar ventas solo admin" on public.ventas;
create policy "borrar ventas solo admin" on public.ventas
  for delete using (public.is_admin());

-- ---- tickets ----
drop policy if exists "ver tickets" on public.tickets;
create policy "ver tickets" on public.tickets
  for select using (public.is_active());

drop policy if exists "crear tickets" on public.tickets;
create policy "crear tickets" on public.tickets
  for insert with check (public.has_perm('soporte'));

drop policy if exists "editar tickets" on public.tickets;
create policy "editar tickets" on public.tickets
  for update using (public.has_perm('soporte')) with check (public.has_perm('soporte'));

drop policy if exists "borrar tickets solo admin" on public.tickets;
create policy "borrar tickets solo admin" on public.tickets
  for delete using (public.is_admin());

-- ============================================================
--  IMPORTANTE — después de registrarte por primera vez en la
--  app, convertite en administradora corriendo esto (cambiá
--  el email por el tuyo):
--
--    update public.profiles
--    set role = 'admin', activo = true
--    where email = 'TU_EMAIL_ACA';
-- ============================================================

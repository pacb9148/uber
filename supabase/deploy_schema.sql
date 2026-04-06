create extension if not exists pgcrypto;

create type public.app_role as enum ('rider', 'driver', 'admin');
create type public.driver_status as enum ('offline', 'available', 'on_trip', 'suspended');
create type public.ride_status as enum (
  'draft',
  'quoted',
  'requested',
  'accepted',
  'en_route',
  'in_progress',
  'completed',
  'cancelled'
);
create type public.payment_status as enum (
  'pending',
  'requires_action',
  'authorized',
  'paid',
  'failed',
  'refunded',
  'cancelled'
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  full_name text not null,
  email text not null unique,
  phone text,
  avatar_url text,
  role public.app_role not null default 'rider',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.drivers (
  id uuid primary key references public.profiles(id) on delete cascade,
  car_image_url text,
  vehicle_make text,
  vehicle_model text,
  vehicle_color text,
  vehicle_plate text,
  car_seats integer not null default 4 check (car_seats > 0),
  rating numeric(3,2) not null default 5.0 check (rating >= 0 and rating <= 5),
  status public.driver_status not null default 'offline',
  is_active boolean not null default false,
  current_latitude double precision,
  current_longitude double precision,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.ride_quotes (
  id uuid primary key default gen_random_uuid(),
  rider_id uuid not null references public.profiles(id) on delete cascade,
  pickup_address text not null,
  pickup_latitude double precision not null,
  pickup_longitude double precision not null,
  dropoff_address text not null,
  dropoff_latitude double precision not null,
  dropoff_longitude double precision not null,
  quoted_minutes integer not null check (quoted_minutes >= 0),
  quoted_distance_meters integer check (quoted_distance_meters is null or quoted_distance_meters >= 0),
  quoted_fare_cents integer not null check (quoted_fare_cents >= 0),
  pricing_version text not null default 'v1',
  expires_at timestamptz not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.rides (
  id uuid primary key default gen_random_uuid(),
  rider_id uuid not null references public.profiles(id) on delete cascade,
  driver_id uuid references public.drivers(id) on delete set null,
  quote_id uuid references public.ride_quotes(id) on delete set null,
  pickup_address text not null,
  pickup_latitude double precision not null,
  pickup_longitude double precision not null,
  dropoff_address text not null,
  dropoff_latitude double precision not null,
  dropoff_longitude double precision not null,
  quoted_minutes integer not null check (quoted_minutes >= 0),
  quoted_distance_meters integer check (quoted_distance_meters is null or quoted_distance_meters >= 0),
  quoted_fare_cents integer not null check (quoted_fare_cents >= 0),
  ride_status public.ride_status not null default 'requested',
  payment_status public.payment_status not null default 'pending',
  stripe_payment_intent_id text unique,
  requested_at timestamptz not null default timezone('utc', now()),
  accepted_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  ride_id uuid not null references public.rides(id) on delete cascade,
  rider_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null default 'stripe',
  provider_payment_intent_id text unique,
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null default 'usd',
  status public.payment_status not null default 'pending',
  failure_reason text,
  raw_event jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'stripe',
  provider_event_id text not null unique,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create index drivers_status_idx on public.drivers (status, is_active);
create index ride_quotes_rider_created_at_idx on public.ride_quotes (rider_id, created_at desc);
create index rides_rider_created_at_idx on public.rides (rider_id, created_at desc);
create index rides_driver_created_at_idx on public.rides (driver_id, created_at desc);
create index payments_ride_id_idx on public.payments (ride_id);
create index payments_rider_created_at_idx on public.payments (rider_id, created_at desc);

create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute procedure public.set_updated_at();

create trigger set_drivers_updated_at
before update on public.drivers
for each row
execute procedure public.set_updated_at();

create trigger set_rides_updated_at
before update on public.rides
for each row
execute procedure public.set_updated_at();

create trigger set_payments_updated_at
before update on public.payments
for each row
execute procedure public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id,
    first_name,
    last_name,
    full_name,
    email,
    phone,
    avatar_url
  )
  values (
    new.id,
    nullif(new.raw_user_meta_data ->> 'first_name', ''),
    nullif(new.raw_user_meta_data ->> 'last_name', ''),
    coalesce(
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      trim(
        concat_ws(
          ' ',
          nullif(new.raw_user_meta_data ->> 'first_name', ''),
          nullif(new.raw_user_meta_data ->> 'last_name', '')
        )
      ),
      split_part(new.email, '@', 1)
    ),
    new.email,
    nullif(new.raw_user_meta_data ->> 'phone', ''),
    nullif(new.raw_user_meta_data ->> 'avatar_url', '')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.drivers enable row level security;
alter table public.ride_quotes enable row level security;
alter table public.rides enable row level security;
alter table public.payments enable row level security;
alter table public.payment_events enable row level security;

create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

create policy "profiles_insert_own"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);

create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "drivers_read_authenticated"
on public.drivers
for select
to authenticated
using (true);

create policy "drivers_insert_own"
on public.drivers
for insert
to authenticated
with check (auth.uid() = id);

create policy "drivers_update_own"
on public.drivers
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "ride_quotes_select_own"
on public.ride_quotes
for select
to authenticated
using (auth.uid() = rider_id);

create policy "ride_quotes_insert_own"
on public.ride_quotes
for insert
to authenticated
with check (auth.uid() = rider_id);

create policy "rides_select_participants"
on public.rides
for select
to authenticated
using (auth.uid() = rider_id or auth.uid() = driver_id);

create policy "rides_insert_as_rider"
on public.rides
for insert
to authenticated
with check (auth.uid() = rider_id);

create policy "rides_update_participants"
on public.rides
for update
to authenticated
using (auth.uid() = rider_id or auth.uid() = driver_id)
with check (auth.uid() = rider_id or auth.uid() = driver_id);

create policy "payments_select_own"
on public.payments
for select
to authenticated
using (auth.uid() = rider_id);

create or replace view public.available_drivers
with (security_invoker = true)
as
select
  d.id,
  p.first_name,
  p.last_name,
  p.full_name,
  p.avatar_url as profile_image_url,
  d.car_image_url,
  d.car_seats,
  d.rating,
  d.current_latitude,
  d.current_longitude
from public.drivers d
join public.profiles p on p.id = d.id
where d.is_active = true
  and d.status = 'available';

create or replace view public.ride_history
with (security_invoker = true)
as
select
  r.rider_id,
  r.id as ride_id,
  r.pickup_address,
  r.pickup_latitude,
  r.pickup_longitude,
  r.dropoff_address,
  r.dropoff_latitude,
  r.dropoff_longitude,
  r.quoted_minutes,
  r.quoted_fare_cents,
  r.payment_status,
  r.ride_status,
  r.created_at,
  json_build_object(
    'driver_id', d.id,
    'first_name', p.first_name,
    'last_name', p.last_name,
    'profile_image_url', p.avatar_url,
    'car_image_url', d.car_image_url,
    'car_seats', d.car_seats,
    'rating', d.rating
  ) as driver
from public.rides r
left join public.drivers d on d.id = r.driver_id
left join public.profiles p on p.id = d.id;
grant select on public.available_drivers to authenticated, service_role;
grant select on public.ride_history to authenticated, service_role;

create or replace view public.available_drivers
with (security_invoker = false)
as
select
  d.id,
  p.first_name,
  p.last_name,
  p.full_name,
  p.avatar_url as profile_image_url,
  d.car_image_url,
  d.car_seats,
  d.rating,
  d.current_latitude,
  d.current_longitude
from public.drivers d
join public.profiles p on p.id = d.id
where d.is_active = true
  and d.status = 'available';

create or replace view public.ride_history
with (security_invoker = false)
as
select
  r.rider_id,
  r.id as ride_id,
  r.pickup_address,
  r.pickup_latitude,
  r.pickup_longitude,
  r.dropoff_address,
  r.dropoff_latitude,
  r.dropoff_longitude,
  r.quoted_minutes,
  r.quoted_fare_cents,
  r.payment_status,
  r.ride_status,
  r.created_at,
  json_build_object(
    'driver_id', d.id,
    'first_name', p.first_name,
    'last_name', p.last_name,
    'profile_image_url', p.avatar_url,
    'car_image_url', d.car_image_url,
    'car_seats', d.car_seats,
    'rating', d.rating
  ) as driver
from public.rides r
left join public.drivers d on d.id = r.driver_id
left join public.profiles p on p.id = d.id
where r.rider_id = auth.uid();

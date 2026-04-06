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

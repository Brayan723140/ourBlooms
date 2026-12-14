alter table public.orders
  add column first_name text,
  add column middle_name text,
  add column last_name text,
  add column street_address text,
  add column apartment text,
  add column city text,
  add column state text,
  add column postal_code text;

alter table public.orders
  add constraint orders_structured_details_required
  check (
    first_name is not null and btrim(first_name) <> ''
    and last_name is not null and btrim(last_name) <> ''
    and street_address is not null and btrim(street_address) <> ''
    and city is not null and btrim(city) <> ''
    and state is not null and btrim(state) <> ''
    and postal_code is not null and btrim(postal_code) <> ''
  ) not valid;
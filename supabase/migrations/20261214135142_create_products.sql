create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  price numeric(10, 2) not null check (price >= 0),
  image_url text not null,
  category text not null,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Anyone can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

insert into public.products (name, description, price, image_url, category, stock)
values
  ('DAWN BLOOM', 'A soft seasonal bouquet of fresh blooms.', 55.00, '/images/Dawn_Bloom.png', 'Bouquets', 10),
  ('SOLSTICE STEMS', 'A bright arrangement of seasonal stems.', 30.00, '/images/Solstice.png', 'Bouquets', 10),
  ('Whisper Green', 'A subtle arrangement with fresh greenery.', 30.00, '/images/Whisper.png', 'Bouquets', 10),
  ('Clarity Petals', 'A simple, elegant bouquet of fresh petals.', 30.00, '/images/Clarity.png', 'Bouquets', 10),
  ('River Blooms', 'A colorful bouquet inspired by the seasons.', 30.00, '/images/River.png', 'Bouquets', 10),
  ('MOONLIGHT MEADOW', 'A full arrangement of seasonal flowers.', 120.00, '/images/Solstice.png', 'Bouquets', 10),
  ('Ember Stems', 'A warm-toned arrangement of fresh flowers.', 55.00, '/images/Ember.png', 'Bouquets', 10),
  ('Skyline Petals', 'A graceful bouquet of seasonal blooms.', 75.00, '/images/Skyline.png', 'Bouquets', 10),
  ('STILL WATERS', 'A generous statement arrangement.', 250.00, '/images/flowers.png', 'Bouquets', 10);
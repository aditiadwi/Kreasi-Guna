-- Tambah kolom detail produk untuk halaman product.html (See Description)
-- Aman dijalankan ulang (idempotent).

alter table public.products add column if not exists flavor_notes text;
alter table public.products add column if not exists acidity text;
alter table public.products add column if not exists body text;
alter table public.products add column if not exists aftertaste text;
alter table public.products add column if not exists net_weight text;

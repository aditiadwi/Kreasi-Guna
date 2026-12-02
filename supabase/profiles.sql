-- profiles: nama & foto profil yang bisa diedit user (max 2 perubahan/hari).
-- Dijalankan sekali di Supabase Dashboard -> SQL Editor (aman diulang).
--
-- Kode yang membutuhkannya:
--   account.html initProfSection -> rpc('sync_profile') saat halaman akun dibuka
--   account.html saveProfile     -> rpc('update_profile') saat simpan edit
--   app.js getActiveProfile      -> select * from profiles (fallback user_metadata
--                                   kalau tabel ini belum ada / belum dimigrasi)
--   account.html loadReviews     -> query feedback pakai user_id (kolom tambahan
--                                   di bagian bawah file ini)
--
-- Kenapa tabel sendiri, bukan user_metadata Supabase:
--   user_metadata ditimpa lagi oleh data Google setiap user login ulang,
--   jadi nama/foto custom bisa hilang. Tabel ini tidak tersentuh OAuth.
--
-- Limit 2x/hari dihitung server-side lewat fungsi update_profile (SECURITY
-- DEFINER) — angka change_count tidak bisa diedit client karena RLS tidak
-- punya policy UPDATE. Tanggal memakai zona Asia/Jakarta biar reset jam 00:00 WIB.

create table if not exists public.profiles (
    user_id           uuid primary key references auth.users (id) on delete cascade,
    display_name      text,
    avatar_url        text,
    google_avatar_url text,
    avatar_source     text not null default 'google'
        check (avatar_source in ('google', 'upload')),
    change_date       date,
    change_count      int  not null default 0,
    updated_at        timestamptz not null default now()
);

-- Foto upload disimpan terpisah supaya tetap ada walau user pindah ke Foto Google.
-- (avatar_url = foto yang sedang aktif/tampil; uploaded_avatar_url = foto upload terakhir.)
alter table public.profiles
    add column if not exists uploaded_avatar_url text;

alter table public.profiles enable row level security;

-- Client hanya boleh membaca barisnya sendiri. INSERT/UPDATE/DELETE tidak punya
-- policy — semua tulis lewat fungsi sync_profile / update_profile di bawah.
drop policy if exists "profiles milik sendiri" on public.profiles;
create policy "profiles milik sendiri"
    on public.profiles
    for select
    using (auth.uid() = user_id);

-- Snapshot data Google + baris pertama. Tidak menghitung sebagai perubahan.
-- search_path dikunci biar tidak bisa dibajak lewat fungsi search_path lain.
create or replace function public.sync_profile(p_google_name text, p_google_avatar text)
returns setof public.profiles
language sql
security definer
set search_path = public
as $$
    insert into public.profiles (user_id, display_name, avatar_url, google_avatar_url, avatar_source, change_date, change_count, updated_at)
    select
        auth.uid(),
        null, -- display_name null = ikuti nama Google (selalu segar dari sesi)
        nullif(coalesce(p_google_avatar, ''), ''),
        nullif(coalesce(p_google_avatar, ''), ''),
        'google',
        null,
        0,
        now()
    where auth.uid() is not null
    on conflict (user_id) do update set
        -- Refresh snapshot foto Google (pilihan "Foto Google" selalu yang terbaru).
        -- Kalau user memakai foto Google, foto aktifnya ikut; kalau upload, biar.
        google_avatar_url = coalesce(excluded.google_avatar_url, profiles.google_avatar_url),
        avatar_url = case
            when profiles.avatar_source = 'google'
                then coalesce(excluded.google_avatar_url, profiles.avatar_url)
            else profiles.avatar_url
        end,
        updated_at = now()
    returning *;
$$;

revoke all on function public.sync_profile(text, text) from public;
grant execute on function public.sync_profile(text, text) to authenticated;

-- Simpan perubahan nama/foto + enforce limit 2/hari (zona Asia/Jakarta).
-- Return JSON: { ok, remaining, error? }
--   error: 'not_authenticated' | 'limit' | 'no_change'
create or replace function public.update_profile(p_display_name text, p_avatar_url text, p_avatar_source text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
    v_uid       uuid := auth.uid();
    v_today     date := (now() at time zone 'Asia/Jakarta')::date;
    v_row       public.profiles%rowtype;
    v_remaining int;
    v_name      text := nullif(coalesce(p_display_name, ''), '');
    v_avatar    text := nullif(coalesce(p_avatar_url, ''), '');
    v_source    text := coalesce(nullif(p_avatar_source, ''), 'google');
begin
    if v_uid is null then
        return jsonb_build_object('ok', false, 'error', 'not_authenticated');
    end if;
    if v_source not in ('google', 'upload') then
        return jsonb_build_object('ok', false, 'error', 'bad_source');
    end if;

    select * into v_row from public.profiles where user_id = v_uid for update;
    if not found then
        insert into public.profiles (user_id, change_date, change_count)
        values (v_uid, null, 0)
        returning * into v_row;
    end if;

    -- Kuota hari ini: reset penuh kalau tanggal ganti (WIB).
    if v_row.change_date is distinct from v_today then
        v_remaining := 2;
    else
        v_remaining := 2 - v_row.change_count;
    end if;

    -- Tidak ada yang berubah -> sukses tanpa memakai kuota.
    if (v_row.display_name is not distinct from v_name)
       and (v_row.avatar_source = v_source)
       and (v_source = 'google' or v_row.avatar_url is not distinct from v_avatar) then
        return jsonb_build_object('ok', true, 'remaining', v_remaining, 'error', 'no_change');
    end if;

    if v_remaining <= 0 then
        return jsonb_build_object('ok', false, 'error', 'limit', 'remaining', 0);
    end if;

    if v_source = 'google' then
        v_avatar := coalesce(v_row.google_avatar_url, v_avatar);
    end if;

    update public.profiles set
        display_name   = v_name,
        avatar_url     = v_avatar,
        avatar_source  = v_source,
        -- Foto upload lama tetap disimpan walau pindah ke Foto Google
        -- (hanya ditimpa saat user benar-benar upload foto baru).
        uploaded_avatar_url = case
            when v_source = 'upload' then v_avatar
            else profiles.uploaded_avatar_url
        end,
        change_date    = v_today,
        change_count   = case
            when change_date is distinct from v_today then 1
            else change_count + 1
        end,
        updated_at     = now()
    where user_id = v_uid
    returning * into v_row;

    v_remaining := 2 - v_row.change_count;
    return jsonb_build_object('ok', true, 'remaining', v_remaining);
end;
$$;

revoke all on function public.update_profile(text, text, text) from public;
grant execute on function public.update_profile(text, text, text) to authenticated;

-- feedback.user_id: pengait ulasan ke akun supaya tetap ketemu walau nama berubah.
-- Tanpa kolom ini loadReviews tetap jalan (fallback query nama + order_id).
alter table public.feedback
    add column if not exists user_id uuid references auth.users (id) on delete set null;

create index if not exists feedback_user_id_idx on public.feedback (user_id);

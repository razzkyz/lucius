-- Script untuk membuat users di Supabase
-- Jalankan ini di Supabase SQL Editor

-- 1. Buat password hashes (gunakan pgcrypto extension)
-- Catatan: Ganti PLAIN_PASSWORD dengan password yang di-hash

-- Insert ke auth.users (jika belum ada trigger issue)
-- Kami akan membuat profiles secara langsung

-- Hapus users lama jika ada (opsional)
-- DELETE FROM auth.users WHERE email IN ('admin@gmail.com', 'user@gmail.com');

-- Buat profile untuk admin (dengan UUID yang valid)
INSERT INTO profiles (id, email, full_name, role) 
VALUES (
  gen_random_uuid(),
  'admin@gmail.com',
  'Admin User',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin'
RETURNING id, email, full_name, role;

-- Buat profile untuk test user
INSERT INTO profiles (id, email, full_name, role) 
VALUES (
  gen_random_uuid(),
  'user@gmail.com',
  'Test User',
  'user'
)
ON CONFLICT (id) DO UPDATE SET role = 'user'
RETURNING id, email, full_name, role;

-- Lihat semua profiles
SELECT id, email, full_name, role, created_at FROM profiles ORDER BY created_at DESC LIMIT 10;

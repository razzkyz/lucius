-- ============================================
-- STEP 1: Verify auth users exist
-- ============================================

-- Lihat semua users di auth
SELECT id, email, email_confirmed_at FROM auth.users;

-- ============================================
-- STEP 2: Jika auth users kosong, lihat status
-- ============================================

-- Check berapa jumlah users
SELECT COUNT(*) as total_users FROM auth.users;

-- ============================================
-- STEP 3A: Jika users sudah ada, gunakan query ini
-- ============================================

-- OPTION A: Copy-paste IDs manually (paling aman)
-- 1. Copy ID dari query di STEP 1
-- 2. Ganti UUID_ADMIN dan UUID_USER di bawah

INSERT INTO profiles (id, email, full_name, role)
VALUES 
  ('UUID_ADMIN_HERE', 'admin@gmail.com', 'Admin User', 'admin'),
  ('UUID_USER_HERE', 'user@gmail.com', 'Test User', 'user')
ON CONFLICT (id) DO UPDATE 
SET full_name = EXCLUDED.full_name, role = EXCLUDED.role;

-- ============================================
-- STEP 3B: Atau gunakan dynamic query
-- ============================================

-- OPTION B: Automatic (kalau auth users sudah pasti ada)
WITH auth_users AS (
  SELECT id, email FROM auth.users 
  WHERE email IN ('admin@gmail.com', 'user@gmail.com')
)
INSERT INTO profiles (id, email, full_name, role)
SELECT 
  id,
  email,
  CASE WHEN email = 'admin@gmail.com' THEN 'Admin User' ELSE 'Test User' END,
  CASE WHEN email = 'admin@gmail.com' THEN 'admin' ELSE 'user' END
FROM auth_users
ON CONFLICT (id) DO UPDATE 
SET full_name = EXCLUDED.full_name, role = EXCLUDED.role;

-- ============================================
-- STEP 4: Verify hasil
-- ============================================

SELECT id, email, full_name, role FROM profiles 
WHERE email IN ('admin@gmail.com', 'user@gmail.com');

-- ============================================
-- STEP 5: Troubleshoot - jika masih error
-- ============================================

-- Lihat mismatch antara auth dan profiles
SELECT 
  'auth.users' as source,
  id, 
  email 
FROM auth.users 
WHERE email LIKE '%gmail.com%'

UNION ALL

SELECT 
  'profiles' as source,
  id,
  email
FROM profiles 
WHERE email LIKE '%gmail.com%';

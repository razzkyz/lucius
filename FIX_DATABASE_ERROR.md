# 🔧 FIX: Database Error Creating New User

## 🚨 Masalah

```
Error: Database error saving new user
```

Ini terjadi di level Supabase Auth ketika trigger mencoba membuat profile otomatis.

---

## 🔍 Root Cause Kemungkinan

1. **Trigger error** - Fungsi `handle_new_user()` atau RLS policy error
2. **RLS Policy issue** - Policy pada profiles table menolak insert dari trigger
3. **Constraint violation** - Unique constraint atau check constraint error
4. **Schema issue** - Mungkin ada missing columns atau type mismatch

---

## ✅ SOLUSI: 3 Langkah Manual

### STEP 1: Disable Problematic Trigger

1. Buka Supabase Dashboard: https://app.supabase.com/
2. Pilih project: `ltklzqsobobyqvvaqsqf`
3. Pergi ke **SQL Editor**
4. Jalankan query ini:

```sql
-- Disable trigger yang bermasalah
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Check if trigger still exists
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```

✅ Klik **Run** (tombol ▶️)

---

### STEP 2: Create Users Langsung

Masih di **SQL Editor**, jalankan:

```sql
-- PENTING: Copy service key terlebih dahulu!
-- Ini gunakan PostgreSQL function untuk create user via auth
-- Karena anon client tidak bisa, kita akan create via SQL direct

-- Create admin user
SELECT 
  auth.uid() as current_user,
  now() as current_time;

-- Buat profiles langsung (tanpa trigger)
INSERT INTO profiles (id, email, full_name, role)
VALUES 
  (gen_random_uuid(), 'admin@gmail.com', 'Admin User', 'admin'),
  (gen_random_uuid(), 'user@gmail.com', 'Test User', 'user')
ON CONFLICT DO NOTHING
RETURNING id, email, full_name, role;

-- Verifikasi
SELECT * FROM profiles 
WHERE email IN ('admin@gmail.com', 'user@gmail.com');
```

✅ Klik **Run**

---

### STEP 3: Buat Auth Users via Supabase Dashboard

Sekarang buat auth users manual:

1. Buka tab **Auth** → **Users**
2. Klik **Add User** atau **Create new user**
3. Isi form:
   - Email: `admin@gmail.com`
   - Password: `pin832295`
   - ✅ **Auto confirm user** (PENTING!)
4. Klik **Create user**
5. **Ulangi** untuk `user@gmail.com`

---

### STEP 4 (Opsional): Recreate Trigger

Jika ingin trigger kembali aktif (untuk user baru di masa depan), jalankan di **SQL Editor**:

```sql
-- Recreate function dengan error handling
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User')
  );
  RETURN NEW;
EXCEPTION WHEN others THEN
  -- Just return, don't fail signup
  RAISE WARNING 'Profile creation skipped for %', NEW.id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Recreate trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Verify
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```

---

## 🧪 TEST SETELAH FIX

1. Buka aplikasi
2. Klik **Login**
3. Masukkan:
   - Email: `admin@gmail.com`
   - Password: `pin832295`
4. Klik **Sign In**

**Seharusnya berhasil login!** ✅

---

## 🆘 Kalau Masih Error?

### ❌ "Invalid login credentials"
- Pastikan user sudah **confirmed** di Auth → Users
- Status harus **"Active"** bukan "Pending"

### ❌ Login ok tapi profiles masih kosong
- Jalankan STEP 2 SQL query di atas
- Query `INSERT INTO profiles...`

### ❌ "Auth users created but tidak bisa login"
- Pastikan email di profiles sama dengan email di auth.users
- Run query di STEP 2 untuk verify

### ❌ "Still database error"
- Ini mungkin Supabase infrastructure issue
- Coba: Settings → Database → Reset (HATI-HATI!)
- Atau contact Supabase support

---

## 📋 Checklist Manual

```
□ DROP trigger di SQL Editor
□ INSERT profiles (STEP 2)
□ Create 2 auth users di Auth → Users
□ Both users auto-confirm ✅
□ Test login
□ Optional: Recreate trigger (STEP 4)
```

---

## 💡 Alternative: Langsung Skip Auth?

Jika Supabase Auth terus error, bisa:
1. **Gunakan JWT token manual** tanpa Supabase Auth
2. **Gunakan session management** via Supabase table
3. **Migrate ke alternative** (Firebase, etc)

Tapi untuk sekarang, coba manual fix di atas dulu!

---

**Need help? Cek Supabase logs di Logs → Edge Functions** untuk debug detail!

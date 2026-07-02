# 🔧 FIX: null value in column "id" - Profiles Insert Error

## 🚨 Error

```
ERROR: 23502: null value in column "id" of relation "profiles" violates not-null constraint
DETAIL: Failing row contains (null, admin@gmail.com, Admin User, null, admin, 2026-05-12...)
```

## 🔍 Root Cause

**Subquery gagal ambil ID dari auth.users** = ID jadi NULL

```sql
-- ❌ INI YANG ERROR:
(SELECT id FROM auth.users WHERE email = 'admin@gmail.com')  -- Returning NULL!
```

## ✅ SOLUSI: 3 Langkah

---

## 📋 STEP 1: Lihat Auth Users yang Ada

1. **SQL Editor → New Query**
2. **Run:**

```sql
SELECT id, email, email_confirmed_at FROM auth.users;
```

3. **Tunggu hasil**

### Kemungkinan Hasil:

**❌ Hasil kosong (0 rows):**
→ Auth users belum dibuat! Pergi ke **Auth → Users**, create users dulu

**✅ Hasil ada 2 rows:**
```
id                                   | email             | email_confirmed_at
─────────────────────────────────────┼───────────────────┼────────────────────
a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6 | admin@gmail.com   | 2026-05-12 10:00:00+00
b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7 | user@gmail.com    | 2026-05-12 10:01:00+00
```

---

## ✅ STEP 2: Copy IDs

Dari hasil di STEP 1, **copy ID admin dan user**. Contoh:
- Admin ID: `a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6`
- User ID: `b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7`

---

## ✅ STEP 3: Insert Profiles (METHOD 1 - PALING AMAN)

**SQL Editor → New Query → Ganti ID di bawah → Run:**

```sql
INSERT INTO profiles (id, email, full_name, role)
VALUES 
  ('PASTE_ADMIN_ID_HERE', 'admin@gmail.com', 'Admin User', 'admin'),
  ('PASTE_USER_ID_HERE', 'user@gmail.com', 'Test User', 'user')
ON CONFLICT (id) DO UPDATE 
SET full_name = EXCLUDED.full_name, role = EXCLUDED.role;
```

**Contoh dengan ID yang sudah diganti:**

```sql
INSERT INTO profiles (id, email, full_name, role)
VALUES 
  ('a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6', 'admin@gmail.com', 'Admin User', 'admin'),
  ('b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7', 'user@gmail.com', 'Test User', 'user')
ON CONFLICT (id) DO UPDATE 
SET full_name = EXCLUDED.full_name, role = EXCLUDED.role;
```

4. **Klik ▶️ RUN**
5. **Expected:** "Query executed successfully (2 rows)"

---

## ✅ STEP 3 ALTERNATIVE: Insert Profiles (METHOD 2 - OTOMATIS)

Kalau ingin otomatis tanpa copy-paste ID:

```sql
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
```

**Advantage:** Tidak perlu copy-paste ID
**Requirement:** Auth users harus sudah terkonfirmasi

---

## ✅ STEP 4: Verifikasi

```sql
SELECT id, email, full_name, role FROM profiles 
WHERE email IN ('admin@gmail.com', 'user@gmail.com');
```

**Expected output:**
```
id                                   | email             | full_name    | role
─────────────────────────────────────┼───────────────────┼──────────────┼──────
a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6 | admin@gmail.com   | Admin User   | admin
b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7 | user@gmail.com    | Test User    | user
```

---

## 📋 Complete Checklist

```
□ STEP 1: Run SELECT auth.users query
□ STEP 2: Copy 2 IDs dari hasil
□ STEP 3: INSERT profiles dengan IDs yang sudah diganti
□ STEP 4: Verify dengan SELECT query
□ ✅ DONE!
```

---

## 🆘 Kalau Masih Error?

### ❌ STEP 1 hasil kosong (0 rows)

**Solusi:** Auth users belum dibuat
1. Buka **Auth → Users**
2. Klik **Add User**
3. Buat 2 users:
   - admin@gmail.com / pin832295 ✅ Auto confirm
   - user@gmail.com / pin832295 ✅ Auto confirm
4. Ulangi STEP 1-4 di panduan ini

### ❌ Still "null value in column id"

Kemungkinan:
1. Auth users ID tidak muncul di STEP 1
   - Check: Auth → Users (pastikan ada 2 users)
   
2. Copy-paste ID salah
   - Pastikan ID format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
   - Hitung panjang: 36 karakter (termasuk dash)

3. Auth users tidak confirmed
   - Check: Auth → Users (status harus "Active" bukan "Pending")
   - Klik user → Edit → centang "Confirm email" → Save

### ❌ "Duplicate key value violates"

**Solusi:** Profiles sudah ada
```sql
-- Delete existing profiles
DELETE FROM profiles WHERE email IN ('admin@gmail.com', 'user@gmail.com');

-- Atau update dengan:
UPDATE profiles 
SET full_name = 'Admin User', role = 'admin' 
WHERE email = 'admin@gmail.com';

UPDATE profiles 
SET full_name = 'Test User', role = 'user' 
WHERE email = 'user@gmail.com';
```

---

## 💾 Reference

**File SQL dengan template:**
- `supabase/correct-insert-profiles.sql` - Lengkap semua option

**Credentials:**
```
Admin:
  Email: admin@gmail.com
  Password: pin832295
  
User:
  Email: user@gmail.com
  Password: pin832295
```

---

**Sekarang coba lagi dengan STEP 1-4!** ✨

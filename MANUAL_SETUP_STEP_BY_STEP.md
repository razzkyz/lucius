# 📱 MANUAL SETUP GUIDE: User Creation di Supabase

## 🎯 Tujuan
Membuat 2 user (admin & test) yang bisa login di aplikasi

## ⏱️ Waktu: ~5 menit

---

## 🔑 Step 1: Login ke Supabase Dashboard

1. Buka: https://app.supabase.com/
2. Login dengan akun Anda
3. Pilih project: **ltklzqsobobyqvvaqsqf**

**Output yang benar:**
- Dashboard menampilkan: ltklzqsobobyqvvaqsqf
- Sidebar kiri menunjukkan: Auth, Database, SQL Editor, etc.

---

## 🧹 Step 2: Disable Trigger yang Bermasalah (PENTING!)

**Kenapa?** Trigger otomatis sedang error, kita disable dulu.

1. Klik menu **SQL Editor** (sidebar kiri)
2. Klik tombol **+ New Query**
3. Copy-paste kode ini:

```sql
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
```

4. Klik tombol **▶️ RUN** (biru di kanan atas)
5. Tunggu sampai selesai (biasanya instant)

**Expected output:**
```
Query executed successfully (0 rows affected)
```

---

## 👥 Step 3: Buat Auth Users Manually

### Buat User 1 (Admin):

1. Klik menu **Auth** (sidebar kiri)
2. Klik sub-menu **Users** 
3. Klik tombol **Add user** atau **Create new user** (warna merah)
4. **Form popup muncul**, isi:
   - **Email**: `admin@gmail.com`
   - **Password**: `pin832295`
   - **Password confirmation**: `pin832295`
   - ✅ **Checklist "Auto confirm user"** (PENTING!)
5. Klik **Create user** (tombol biru)
6. Tunggu notifikasi "User created successfully"

### Buat User 2 (Test User):

Ulangi langkah 3-6 dengan:
- **Email**: `user@gmail.com`
- **Password**: `pin832295`
- ✅ **Auto confirm user** (PENTING!)

**Verifikasi:**
- Di halaman Users, Anda harus lihat **2 users**:
  - admin@gmail.com (Auto confirmed: ✅)
  - user@gmail.com (Auto confirmed: ✅)

---

## 📝 Step 4: Buat Profiles di Database

**Kenapa?** Profiles table perlu entry untuk setiap auth user.

1. Klik menu **SQL Editor** (sidebar kiri)
2. Klik **+ New Query**
3. Copy-paste kode ini:

```sql
-- Insert profiles untuk kedua user
INSERT INTO profiles (id, email, full_name, role)
VALUES 
  ((SELECT id FROM auth.users WHERE email = 'admin@gmail.com'), 'admin@gmail.com', 'Admin User', 'admin'),
  ((SELECT id FROM auth.users WHERE email = 'user@gmail.com'), 'user@gmail.com', 'Test User', 'user')
ON CONFLICT (id) DO UPDATE 
SET role = EXCLUDED.role, full_name = EXCLUDED.full_name;
```

4. Klik **▶️ RUN**
5. Tunggu selesai

**Expected output:**
```
Query executed successfully (2 rows affected)
```

### Verifikasi Profiles:

1. Di SQL Editor, **+ New Query**
2. Paste:

```sql
SELECT id, email, full_name, role FROM profiles 
WHERE email IN ('admin@gmail.com', 'user@gmail.com');
```

3. Klik **▶️ RUN**

**Output yang benar:**
```
id                                   | email             | full_name   | role
─────────────────────────────────────┼───────────────────┼─────────────┼──────
(uuid-admin)                          | admin@gmail.com   | Admin User  | admin
(uuid-user)                           | user@gmail.com    | Test User   | user
```

---

## 🚀 Step 5: TEST LOGIN DI APLIKASI

Sekarang test di aplikasi:

1. Buka aplikasi Anda (http://localhost:5173 atau production URL)
2. Klik tombol **Login** (navbar)
3. Isi form:
   - **Email**: `admin@gmail.com`
   - **Password**: `pin832295`
4. Klik tombol **Sign In** atau **Login**

### Expected:
✅ Login berhasil
✅ Redirect ke **Admin Dashboard**
✅ Bisa lihat menu admin

---

## 🧪 Step 6: TEST USER BIASA (Opsional)

1. Logout dari admin
2. Login lagi dengan:
   - **Email**: `user@gmail.com`
   - **Password**: `pin832295`

### Expected:
✅ Login berhasil
✅ Redirect ke **User Dashboard** atau **Home**
✅ Bisa lihat menu user (bukan admin)

---

## 📋 Checklist Akhir

```
□ SQL Editor: DROP TRIGGER query executed
□ Auth → Users: admin@gmail.com created (Auto confirmed)
□ Auth → Users: user@gmail.com created (Auto confirmed)
□ SQL Editor: INSERT INTO profiles query executed (2 rows)
□ SQL Editor: SELECT query verified (2 rows returned)
□ Application: Login admin@gmail.com berhasil
□ Application: Redirect ke Admin Dashboard
□ Application: Login user@gmail.com berhasil
□ Application: Redirect ke User/Home page
```

---

## 🎉 BERHASIL!

Sekarang Anda punya:
- **Admin account**: admin@gmail.com / pin832295
- **User account**: user@gmail.com / pin832295

---

## 🆘 Troubleshooting

### ❌ Users tidak muncul di halaman Users
- Refresh halaman (F5 atau Ctrl+R)
- Atau reload tab browser

### ❌ CREATE new user button tidak ada
- Pastikan Anda di: Auth → Users (bukan Authentication)
- Pastikan project dipilih di dropdown

### ❌ "Query executed but 0 rows affected" di INSERT profiles
- Berarti auto_confirmed tidak jalan
- Atau users belum di-create
- Cek: Auth → Users (pastikan 2 users ada)

### ❌ Login masih error di aplikasi
- Pastikan database tidak maintenance
- Cek browser console (F12) untuk error detail
- Cek Supabase status: https://status.supabase.com

### ❌ SQL query error
- Copy-paste exact SQL dari guide ini
- Jangan ubah kecuali [USER_ID] kalau perlu
- Cek syntax (semicolon, comma, quotes)

---

## 💾 Reference Credentials

```
Admin:
  Email:    admin@gmail.com
  Password: pin832295
  Role:     admin

User:
  Email:    user@gmail.com
  Password: pin832295
  Role:     user

Project URL: https://ltklzqsobobyqvvaqsqf.supabase.co
```

---

**Selesai! Sekarang bisa login dan test aplikasi!** 🎊

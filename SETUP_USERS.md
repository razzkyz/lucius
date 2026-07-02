# 🔐 Panduan Setup User & Admin di Supabase

Ada dua cara untuk membuat user dan admin. Pilih salah satu:

## ✅ CARA 1: Menggunakan Service Key (RECOMMENDED)

### Step 1: Dapatkan Service Key
1. Buka: https://app.supabase.com/
2. Login ke akun Supabase Anda
3. Pilih project: **ltklzqsobobyqvvaqsqf**
4. Pergi ke **Settings** → **API**
5. Cari bagian **"Service Role Key"** (BUKAN anon key)
6. Copy key tersebut

### Step 2: Tambahkan ke .env
Buka file `.env` di root project, tambahkan:
```
SUPABASE_SERVICE_KEY=your_service_key_here
```

### Step 3: Jalankan Script
```bash
node scripts/create-users-api.js
```

Hasilnya:
```
✅ Admin User: admin@gmail.com / pin832295
✅ Test User: user@gmail.com / pin832295
```

---

## 📋 CARA 2: Manual via Supabase Dashboard

### Step 1: Buat Auth Users
1. Buka: https://app.supabase.com/
2. Pilih project: **ltklzqsobobyqvvaqsqf**
3. Pergi ke **Auth** → **Users**
4. Klik tombol **"Add User"** atau **"Create new user"**
5. Isi form:
   - **Email**: `admin@gmail.com`
   - **Password**: `pin832295`
   - **Auto confirm user**: ✅ Centang
6. Klik **"Create User"**
7. Ulangi untuk `user@gmail.com`

### Step 2: Update Profile dengan Role
1. Pergi ke **SQL Editor**
2. Copy & paste SQL ini:

```sql
-- Ambil ID user yang baru dibuat
SELECT id, email FROM auth.users 
WHERE email IN ('admin@gmail.com', 'user@gmail.com');

-- Update role untuk admin
UPDATE profiles 
SET role = 'admin', full_name = 'Admin User' 
WHERE email = 'admin@gmail.com';

-- Update role untuk user
UPDATE profiles 
SET role = 'user', full_name = 'Test User' 
WHERE email = 'user@gmail.com';

-- Verifikasi
SELECT id, email, role, full_name FROM profiles 
WHERE email IN ('admin@gmail.com', 'user@gmail.com');
```

3. Jalankan query dengan klik tombol **▶️ Run**

---

## 🧪 Test Credentials

Setelah setup selesai, gunakan kredensial ini untuk login:

### Admin Account
- **Email**: `admin@gmail.com`
- **Password**: `pin832295`
- **Role**: `admin`
- **Akses**: Admin Dashboard

### Test User Account
- **Email**: `user@gmail.com`
- **Password**: `pin832295`
- **Role**: `user`
- **Akses**: User Dashboard & Shopping

---

## ✨ Verifikasi Login

1. Buka aplikasi
2. Klik **Login** di navbar
3. Masukkan salah satu kredensial di atas
4. Seharusnya berhasil login dan redirect ke dashboard

---

## 🆘 Troubleshooting

### ❌ Login masih error: "Invalid login credential"
**Solusi:**
- Pastikan user sudah **confirmed** di Supabase
- Cek di **Auth → Users** bahwa status bukan "Pending"
- Atau buat user baru dengan **"Auto confirm user"** dicentang

### ❌ Profile tidak ada di database
**Solusi:**
- Jalankan SQL UPDATE di step 2 untuk update profiles
- Atau cek bahwa trigger `on_auth_user_created` aktif:
  ```sql
  SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
  ```

### ❌ Profile ada tapi role masih 'user' (untuk admin)
**Solusi:**
- Jalankan SQL query update:
  ```sql
  UPDATE profiles SET role = 'admin' WHERE email = 'admin@gmail.com';
  ```

---

## 📱 Di Aplikasi

Setelah login berhasil:
- **Admin** akan melihat Admin Dashboard dengan full access
- **User** akan melihat User Dashboard dan bisa shopping

---

**Pertanyaan?** Cek file ini atau hubungi support! ✨

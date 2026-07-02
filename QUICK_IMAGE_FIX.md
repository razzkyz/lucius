# 🚀 Quick Fix - Gambar Tidak Muncul

## Problem
Gambar produk tidak muncul di Collection Page dan Admin Dashboard setelah reload.

## ✅ Solusi Sudah Diterapkan di Kode

Perubahan berikut sudah dilakukan:
- ✅ Cache busting dengan timestamp
- ✅ Error handling & fallback images
- ✅ Loading states
- ✅ CORS handling
- ✅ Image optimization utilities

## 🔧 Yang Perlu Anda Lakukan

### 1. Setup Storage Bucket (WAJIB!)

**Via Supabase Dashboard:**

1. Login ke https://supabase.com/dashboard
2. Pilih project Anda
3. **Storage** > **New bucket**
4. Konfigurasi:
   - Name: `product-images`
   - **Public bucket: ✅ ON** ← PENTING!
   - File size limit: 5 MB
5. **Create bucket**

### 2. Setup Policies (WAJIB!)

**Di bucket product-images > Policies:**

Buat 4 policies ini:

**Policy 1 - Public Read:**
```sql
-- Name: Public Access
-- Operation: SELECT
-- Role: public
-- USING:
bucket_id = 'product-images'
```

**Policy 2 - Upload:**
```sql
-- Name: Authenticated Upload
-- Operation: INSERT
-- Role: authenticated
-- WITH CHECK:
bucket_id = 'product-images'
```

**Policy 3 - Update:**
```sql
-- Name: Authenticated Update
-- Operation: UPDATE
-- Role: authenticated
-- USING:
bucket_id = 'product-images'
```

**Policy 4 - Delete:**
```sql
-- Name: Authenticated Delete
-- Operation: DELETE
-- Role: authenticated
-- USING:
bucket_id = 'product-images'
```

### 3. Test

1. Login sebagai admin
2. Upload gambar baru via Admin Dashboard
3. Refresh halaman
4. Gambar harus muncul ✅

## 🐛 Troubleshooting

### Gambar masih tidak muncul?

**Cek 1: Bucket Public?**
```
Storage > product-images > Settings
Public bucket = ON ✅
```

**Cek 2: Policy Public Read ada?**
```
Storage > product-images > Policies
Harus ada policy SELECT untuk role 'public'
```

**Cek 3: Browser Console**
```
F12 > Console
Cari error CORS, 403, atau 404
```

**Cek 4: Hard Refresh**
```
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)
```

## 📝 Catatan

- Setup bucket & policies hanya perlu dilakukan **SEKALI**
- Setelah setup, semua akan otomatis
- Kode sudah dioptimasi untuk handle caching & errors

## 📚 Dokumentasi Lengkap

Lihat file berikut untuk detail:
- `SETUP_STORAGE_MANUAL.md` - Panduan lengkap setup storage
- `FIX_IMAGE_LOADING.md` - Troubleshooting detail

---

**TL;DR:** Buat bucket `product-images` (public ON) + 4 policies di Supabase Dashboard, lalu test upload!

# Setup Storage Bucket - Manual Guide

## Masalah
Script otomatis tidak bisa membuat bucket karena Row Level Security (RLS) policy. Bucket harus dibuat manual via Supabase Dashboard.

## Langkah-Langkah Setup Storage

### Step 1: Buat Storage Bucket

1. **Buka Supabase Dashboard**
   - Login ke https://supabase.com/dashboard
   - Pilih project Anda

2. **Pergi ke Storage**
   - Klik menu **Storage** di sidebar kiri
   - Klik tombol **New bucket**

3. **Konfigurasi Bucket**
   ```
   Name: product-images
   Public bucket: ✅ ON (PENTING!)
   File size limit: 5 MB
   Allowed MIME types: image/png, image/jpeg, image/jpg, image/gif, image/webp
   ```

4. **Klik Create bucket**

### Step 2: Setup Storage Policies

1. **Pergi ke Storage Policies**
   - Di halaman Storage, klik bucket **product-images**
   - Klik tab **Policies**
   - Klik **New Policy**

2. **Policy 1: Public Read Access**
   ```sql
   Policy name: Public Access for Product Images
   Allowed operation: SELECT
   Target roles: public
   
   USING expression:
   bucket_id = 'product-images'
   ```

3. **Policy 2: Authenticated Upload**
   ```sql
   Policy name: Authenticated users can upload
   Allowed operation: INSERT
   Target roles: authenticated
   
   WITH CHECK expression:
   bucket_id = 'product-images'
   ```

4. **Policy 3: Authenticated Update**
   ```sql
   Policy name: Authenticated users can update
   Allowed operation: UPDATE
   Target roles: authenticated
   
   USING expression:
   bucket_id = 'product-images'
   ```

5. **Policy 4: Authenticated Delete**
   ```sql
   Policy name: Authenticated users can delete
   Allowed operation: DELETE
   Target roles: authenticated
   
   USING expression:
   bucket_id = 'product-images'
   ```

### Step 3: Verifikasi Setup

1. **Test Upload via Admin Dashboard**
   - Login sebagai admin di aplikasi
   - Pergi ke Admin Dashboard > Products
   - Klik "Add Product"
   - Upload gambar
   - Klik Save

2. **Cek di Supabase Storage**
   - Kembali ke Supabase Dashboard > Storage
   - Klik bucket **product-images**
   - Folder **products/** harus ada
   - File gambar harus terlihat

3. **Test Public Access**
   - Klik salah satu gambar
   - Copy URL public
   - Paste di browser tab baru
   - Gambar harus muncul tanpa perlu login

### Step 4: Test di Aplikasi

1. **Collection Page**
   - Buka halaman Collection
   - Gambar produk harus muncul
   - Refresh halaman (F5)
   - Gambar masih harus muncul

2. **Admin Dashboard**
   - Buka Admin Dashboard > Products
   - Gambar thumbnail harus muncul
   - Edit produk
   - Gambar existing harus terlihat di modal

## Troubleshooting

### Gambar Tidak Muncul?

#### 1. Cek Bucket Public
```
Storage > product-images > Settings
✅ Public bucket harus ON
```

#### 2. Cek Policies
```
Storage > product-images > Policies
Harus ada minimal 1 policy untuk SELECT dengan target role 'public'
```

#### 3. Cek URL Format
URL harus seperti ini:
```
https://[project-ref].supabase.co/storage/v1/object/public/product-images/products/[filename]
```

Bukan seperti ini (signed URL):
```
https://[project-ref].supabase.co/storage/v1/object/sign/product-images/...
```

#### 4. Cek CORS
Jika ada CORS error di console:
1. Settings > API > CORS Settings
2. Tambahkan domain Anda atau gunakan `*` untuk development

#### 5. Cek Browser Console
```javascript
// Buka Developer Tools (F12)
// Cari error di Console tab
// Cari failed requests di Network tab
```

### Error: "new row violates row-level security policy"

Ini normal! Bucket harus dibuat via Dashboard, bukan via API/script.

### Error: 403 Forbidden

Policies belum benar. Pastikan:
- Public read policy ada
- Target role = `public` (bukan `authenticated`)
- USING expression = `bucket_id = 'product-images'`

### Error: 404 Not Found

File tidak ada atau path salah. Cek:
- File ada di Storage > product-images > products/
- URL di database benar
- Tidak ada typo di bucket name

## Quick Fix Commands

### Clear Browser Cache
```bash
# Chrome/Edge
Ctrl + Shift + Delete > Clear cached images

# Hard Refresh
Ctrl + Shift + R
```

### Check Database URLs
```sql
-- Cek URL gambar di database
SELECT id, title, images 
FROM products 
LIMIT 5;
```

### List Files in Storage
```sql
-- Via SQL Editor
SELECT * 
FROM storage.objects 
WHERE bucket_id = 'product-images' 
LIMIT 10;
```

## Setelah Setup Berhasil

✅ **Checklist:**
- [ ] Bucket `product-images` dibuat dan public
- [ ] 4 policies sudah dibuat (SELECT, INSERT, UPDATE, DELETE)
- [ ] Test upload via Admin Dashboard berhasil
- [ ] Gambar muncul di Collection Page
- [ ] Gambar muncul di Admin Dashboard
- [ ] Refresh halaman - gambar masih muncul
- [ ] Hard refresh - gambar masih muncul

## File yang Sudah Diupdate

Perubahan kode sudah diterapkan di:
1. ✅ `src/components/ProductCard.tsx` - Cache busting & error handling
2. ✅ `src/pages/AdminDashboard.tsx` - Cache busting untuk admin
3. ✅ `src/services/adminService.ts` - Upload optimization
4. ✅ `src/lib/supabase.ts` - Cache control headers
5. ✅ `src/utils/imageUtils.ts` - Image utility functions

Sekarang tinggal setup storage bucket via Dashboard!

## Bantuan Lebih Lanjut

Jika masih ada masalah:
1. Screenshot error di console
2. Copy URL gambar yang gagal load
3. Cek Supabase Dashboard > Logs
4. Cek Network tab untuk failed requests

---

**Catatan:** Setup ini hanya perlu dilakukan SEKALI per project. Setelah bucket dan policies dibuat, semua akan berjalan otomatis.

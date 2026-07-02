# Fix Image Loading Issues - Production & Admin

## Masalah
Gambar produk tidak muncul di halaman Collection dan Admin Dashboard setelah reload.

## Solusi yang Sudah Diterapkan

### 1. **Cache Busting**
- Menambahkan timestamp ke URL gambar untuk memaksa browser reload
- File: `src/utils/imageUtils.ts` - utility functions untuk handle image URLs
- Implementasi di `ProductCard.tsx` dan `AdminDashboard.tsx`

### 2. **Error Handling**
- Menambahkan fallback image jika gambar gagal load
- Loading spinner saat gambar sedang dimuat
- Console error logging untuk debugging

### 3. **Supabase Storage Configuration**
- Update `src/lib/supabase.ts` dengan cache control headers
- Disable caching pada upload: `cacheControl: '0'`

### 4. **Image Loading Optimization**
- `loading="eager"` untuk prioritas loading
- `crossOrigin="anonymous"` untuk CORS handling
- Key prop dengan product ID untuk force re-render

## Langkah-Langkah Setup

### Step 1: Setup Storage Bucket
```bash
# Jalankan script untuk setup storage bucket
node scripts/setup-storage.js
```

### Step 2: Setup Storage Policies (Supabase Dashboard)
1. Buka Supabase Dashboard
2. Pergi ke **Storage** > **Policies**
3. Jalankan SQL dari file: `supabase/setup-storage-policies.sql`

Atau via CLI:
```bash
# Jika menggunakan Supabase CLI
supabase db push
```

### Step 3: Verifikasi Storage Bucket
1. Buka Supabase Dashboard
2. Pergi ke **Storage**
3. Pastikan bucket `product-images` ada dan **Public**
4. Cek policies:
   - ✅ Public read access
   - ✅ Authenticated upload/update/delete

### Step 4: Test Upload
1. Login sebagai admin
2. Pergi ke Admin Dashboard > Products
3. Upload gambar baru
4. Refresh halaman
5. Gambar harus muncul

## Troubleshooting

### Gambar Masih Tidak Muncul?

#### 1. Cek Console Browser
```javascript
// Buka Developer Tools (F12) > Console
// Cari error seperti:
// - CORS errors
// - 403 Forbidden
// - 404 Not Found
// - Failed to load image
```

#### 2. Cek URL Gambar
```javascript
// Di console, cek URL gambar:
console.log(product.images[0]);

// URL harus seperti:
// https://[project-ref].supabase.co/storage/v1/object/public/product-images/products/[filename]
```

#### 3. Cek Storage Bucket Settings
- Buka Supabase Dashboard > Storage > product-images
- Pastikan **Public bucket** = ON
- Cek file ada di folder `products/`

#### 4. Cek Storage Policies
```sql
-- Jalankan query ini di SQL Editor:
SELECT * FROM storage.objects 
WHERE bucket_id = 'product-images' 
LIMIT 5;

-- Cek policies:
SELECT * FROM pg_policies 
WHERE tablename = 'objects';
```

#### 5. Test Direct URL
- Copy URL gambar dari database
- Paste di browser tab baru
- Jika gambar tidak muncul = masalah storage/policies
- Jika gambar muncul = masalah di frontend

### CORS Issues?

Jika ada CORS error, tambahkan di Supabase Dashboard:
1. **Settings** > **API**
2. **CORS Settings**
3. Tambahkan domain Anda

Atau update `supabase/config.toml`:
```toml
[api]
enabled = true
port = 54321
schemas = ["public", "storage"]
extra_search_path = ["public", "extensions"]
max_rows = 1000

[storage]
enabled = true
file_size_limit = "5MB"

[storage.cors]
allowed_origins = ["*"]
allowed_methods = ["GET", "POST", "PUT", "DELETE"]
allowed_headers = ["*"]
```

### Cache Issues?

Jika browser masih cache gambar lama:
```bash
# Hard refresh:
# - Chrome/Edge: Ctrl + Shift + R
# - Firefox: Ctrl + F5
# - Safari: Cmd + Shift + R

# Atau clear browser cache:
# Chrome: Settings > Privacy > Clear browsing data > Cached images
```

### Database Issues?

Cek apakah URL gambar tersimpan dengan benar:
```sql
-- Cek products table
SELECT id, title, images FROM products LIMIT 5;

-- URL harus array of strings:
-- ["https://...supabase.co/storage/.../image1.jpg", "..."]
```

## File yang Diubah

1. ✅ `src/components/ProductCard.tsx` - Cache busting & error handling
2. ✅ `src/pages/AdminDashboard.tsx` - Cache busting untuk admin view
3. ✅ `src/services/adminService.ts` - Upload dengan cache control
4. ✅ `src/lib/supabase.ts` - Global cache headers
5. ✅ `src/utils/imageUtils.ts` - NEW: Image utility functions
6. ✅ `scripts/setup-storage.js` - NEW: Storage setup script
7. ✅ `supabase/setup-storage-policies.sql` - NEW: Storage policies

## Testing Checklist

- [ ] Upload gambar baru via Admin Dashboard
- [ ] Gambar muncul di Admin Dashboard
- [ ] Gambar muncul di Collection Page
- [ ] Refresh halaman - gambar masih muncul
- [ ] Hard refresh (Ctrl+Shift+R) - gambar masih muncul
- [ ] Buka di incognito/private window - gambar muncul
- [ ] Edit produk - gambar lama masih terlihat
- [ ] Delete gambar - gambar hilang dari list
- [ ] Upload multiple images - semua muncul

## Kontak Support

Jika masalah masih berlanjut:
1. Export console errors (F12 > Console > Save)
2. Screenshot error messages
3. Cek Supabase Dashboard > Logs
4. Cek Network tab untuk failed requests

## Catatan Penting

⚠️ **Jangan lupa:**
- Backup database sebelum menjalankan SQL scripts
- Test di development dulu sebelum production
- Monitor Supabase storage quota
- Compress images sebelum upload (max 5MB)

✅ **Best Practices:**
- Gunakan WebP format untuk ukuran lebih kecil
- Resize images ke ukuran yang sesuai (max 2000px)
- Gunakan lazy loading untuk performa
- Implement image optimization service jika perlu

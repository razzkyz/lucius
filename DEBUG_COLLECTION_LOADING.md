# 🔍 DEBUG GUIDE: Collection Page Loading Terus-Menerus

## 📋 Langkah-Langkah Debugging

### Step 1: Jalankan Debug Script

```bash
npm run debug:products
```

**Output yang Diharapkan:**
```
🔍 Debugging Products...

Supabase URL: ✅ Set
Supabase Key: ✅ Set

📡 Fetching products from database...

✅ Query successful!
📊 Total products: 5

📦 Products found:

1. Product Name
   ID: xxx-xxx-xxx
   Category: Tshirt
   Price: $99.99
   Stock: 10
   Images: 2
   First Image: https://...
```

**Jika Error:**
- ❌ Missing credentials → Cek file `.env`
- ❌ Database error → Cek Supabase connection
- ⚠️ No products found → Tambah produk di Admin Dashboard

### Step 2: Buka Browser Console

1. Buka http://localhost:5173/collection
2. Tekan **F12** untuk buka Developer Tools
3. Pilih tab **Console**

**Output yang Diharapkan:**
```
Supabase URL: Set
Supabase Key: Set
🔄 Fetching products from Supabase...
🔍 adminService.getProducts() called
📡 Fetching from Supabase...
✅ Fetched products from Supabase: 5
✅ Products fetched successfully: 5 products
📊 Query State: {loading: false, isFetching: false, isError: false, productsCount: 5}
```

### Step 3: Identifikasi Masalah

#### ❌ Masalah 1: "Missing Supabase environment variables"

**Penyebab:** File `.env` tidak ada atau salah

**Solusi:**
```bash
# Cek apakah .env ada
ls -la .env

# Isi .env harus seperti ini:
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Restart dev server setelah edit .env:**
```bash
# Stop server (Ctrl+C)
npm run dev
```

#### ❌ Masalah 2: "Database error: relation 'products' does not exist"

**Penyebab:** Tabel products belum dibuat

**Solusi:**
```bash
# Push migrations ke database
npm run supabase:db:push

# Atau manual di Supabase Dashboard:
# 1. Buka Supabase Dashboard
# 2. SQL Editor
# 3. Run migration files
```

#### ❌ Masalah 3: "No products found in database"

**Penyebab:** Database kosong

**Solusi:**
```bash
# Seed database dengan sample products
npm run seed

# Atau manual:
# 1. Login sebagai admin
# 2. Buka Admin Dashboard
# 3. Klik "Add Product"
# 4. Isi form dan upload gambar
```

#### ❌ Masalah 4: Query terus refetch (infinite loop)

**Penyebab:** TanStack Query config salah atau error di query

**Cek Console untuk:**
```
🔄 Fetching products from Supabase...  ← Muncul terus-menerus?
```

**Solusi sudah diterapkan:**
- ✅ `refetchOnWindowFocus: false`
- ✅ `refetchOnMount: false`
- ✅ `refetchOnReconnect: false`
- ✅ `staleTime: 5 menit`
- ✅ `retry: 1`

**Jika masih terjadi, cek:**
1. Apakah ada error di query? (lihat console)
2. Apakah ada animasi infinite? (sudah dihapus)
3. Apakah ada state yang berubah terus? (cek React DevTools)

#### ❌ Masalah 5: Images tidak load / 403 Forbidden

**Penyebab:** Storage bucket tidak public atau RLS policy salah

**Solusi:**

1. **Buka Supabase Dashboard**
2. **Storage → product-images**
3. **Configuration → Make bucket public**
4. **Policies → Add policy:**

```sql
-- Allow public read access
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');
```

### Step 4: Check Network Tab

1. Buka **Network** tab di DevTools
2. Filter: **Fetch/XHR**
3. Reload page

**Yang Harus Terlihat:**
- ✅ Request ke `/rest/v1/products` → Status 200
- ✅ Response berisi array products
- ❌ Jika 401/403 → Auth problem
- ❌ Jika 404 → Table tidak ada
- ❌ Jika 500 → Server error

### Step 5: Check React Query DevTools

Tambahkan React Query DevTools untuk debugging:

```typescript
// src/main.tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

**Buka DevTools:**
- Klik icon React Query di bottom-right
- Lihat query `['products']`
- Status harus: `success` atau `error`
- Jika `loading` terus → ada masalah

## 🔧 Quick Fixes

### Fix 1: Clear Cache & Restart

```bash
# Stop dev server
Ctrl+C

# Clear node_modules cache
rm -rf node_modules/.vite

# Restart
npm run dev
```

### Fix 2: Hard Refresh Browser

```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

### Fix 3: Clear Browser Cache

```
F12 → Application → Clear Storage → Clear site data
```

### Fix 4: Reset Supabase Connection

```typescript
// src/lib/supabase.ts
// Tambahkan logging
console.log('Creating Supabase client...');
console.log('URL:', supabaseUrl);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    headers: {
      'cache-control': 'no-cache',
    },
  },
});

console.log('Supabase client created successfully');
```

## 📊 Expected Console Output (Normal)

```
Supabase URL: Set
Supabase Key: Set
🔄 Fetching products from Supabase...
🔍 adminService.getProducts() called
📡 Fetching from Supabase...
✅ Fetched products from Supabase: 5
✅ Products fetched successfully: 5 products
📦 Products data: [{...}, {...}, ...]
📊 Query State: {
  loading: false,
  isFetching: false,
  isError: false,
  productsCount: 5,
  error: null
}
```

## 📊 Error Console Output Examples

### Example 1: No Products
```
✅ Fetched products from Supabase: 0
✅ Products fetched successfully: 0 products
📊 Query State: {loading: false, productsCount: 0}
```
**Action:** Add products via Admin Dashboard

### Example 2: Database Error
```
❌ Supabase error: {message: "relation 'products' does not exist"}
❌ Error in getProducts: Database error: relation 'products' does not exist
```
**Action:** Run migrations

### Example 3: Auth Error
```
❌ Supabase error: {message: "JWT expired"}
```
**Action:** Logout and login again

## 🎯 Checklist

Sebelum melaporkan bug, pastikan:

- [ ] File `.env` ada dan benar
- [ ] Dev server sudah restart setelah edit `.env`
- [ ] Tabel `products` ada di Supabase
- [ ] Ada data di tabel `products`
- [ ] Storage bucket `product-images` public
- [ ] RLS policies allow public read
- [ ] Browser cache sudah di-clear
- [ ] Console tidak ada error merah
- [ ] Network tab menunjukkan request berhasil (200)

## 💡 Tips

1. **Selalu cek Console first** - 90% masalah terlihat di sini
2. **Gunakan `npm run debug:products`** - Quick check database
3. **Check Network tab** - Lihat actual requests
4. **React Query DevTools** - Monitor query state
5. **Clear cache** - Jika behavior aneh

## 📞 Jika Masih Bermasalah

Kirim screenshot dari:
1. ✅ Console output (full)
2. ✅ Network tab (products request)
3. ✅ React Query DevTools (query state)
4. ✅ Output dari `npm run debug:products`

Dengan info ini, saya bisa identify masalah dengan tepat! 🎯

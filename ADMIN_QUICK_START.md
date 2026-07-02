# 🚀 Admin Setup - Quick Start

## ✅ Admin Dashboard is READY!

Your admin dashboard has been completely upgraded with:
- ✅ Premium dark theme (black & red)
- ✅ Auto-redirect to `/admin` when admin logs in
- ✅ Logout button with proper session clearing
- ✅ Complete product management system
- ✅ Order tracking
- ✅ User management
- ✅ Dashboard statistics

---

## 🔧 Quick Setup Steps

### **Step 1: Create Admin Account in Supabase**

Go to [Supabase Dashboard](https://supabase.com/):

1. Select project: **LuciusStudios**
2. Go to **SQL Editor** → **New Query**
3. Run this SQL:

```sql
-- Step 1: Confirm admin email
UPDATE auth.users 
SET email_confirmed_at = NOW()
WHERE email = 'admin@example.com';

-- Step 2: Set admin role
UPDATE profiles 
SET role = 'admin'
WHERE email = 'admin@example.com';

-- Verify it worked
SELECT id, email, role FROM profiles WHERE email = 'admin@example.com';
```

**Replace `admin@example.com` with your actual admin email!**

---

### **Step 2: Login as Admin**

1. Go to login page: `http://localhost:5173/login`
2. Enter admin email & password
3. **Auto-redirected to Admin Dashboard** ✅

---

### **Step 3: Start Adding Products**

1. Click **PRODUCTS** tab
2. Click **ADD PRODUCT** button (red)
3. Fill in:
   - Title
   - Description
   - Price
   - Stock
   - Category
4. Upload images (drag & drop)
5. Click **SAVE PRODUCT**

---

## 🎯 Key Features

### **Admin Dashboard Tabs**
- **OVERVIEW** - Stats & metrics
- **PRODUCTS** - Add/edit/delete products with images
- **ORDERS** - View customer orders
- **USERS** - Manage user accounts

### **Premium Features**
- 🌙 Dark theme (better for extended use)
- 🔴 Red accent color (admin mode indicator)
- 📸 Image upload with preview
- 🗑️ Delete images from products
- ⚡ Real-time updates
- 📱 Fully responsive

---

## 🔐 Login Behavior

### **Admin User**
```
Email: admin@example.com
Password: ****
↓
Redirect to: /admin (Admin Dashboard)
```

### **Regular User**
```
Email: user@example.com
Password: ****
↓
Redirect to: /dashboard (User Dashboard)
```

---

## 📸 Image Management

### **Upload Images:**
- Click "Upload Images" area in product form
- Drag & drop or click to select
- Multiple files at once
- See preview of all images

### **Manage Images:**
- Edit product → see "Current Images" section
- Hover over image → X button appears
- Click X → image deleted
- Save product to confirm

---

## ⚙️ Troubleshooting

### **Not redirecting to admin after login?**
→ Check profile role is 'admin' in Supabase

### **Can't login at all?**
→ Email must be confirmed (email_confirmed_at is set)

### **Products not showing?**
→ Check database connection, refresh page

### **Images not uploading?**
→ Check file size & format, see browser console (F12)

---

## 📋 SQL Commands Reference

### **Make user an admin:**
```sql
UPDATE profiles 
SET role = 'admin'
WHERE email = 'user@example.com';
```

### **Remove admin role:**
```sql
UPDATE profiles 
SET role = 'user'
WHERE email = 'admin@example.com';
```

### **Confirm email for user:**
```sql
UPDATE auth.users 
SET email_confirmed_at = NOW()
WHERE email = 'user@example.com';
```

### **View all admins:**
```sql
SELECT id, email, role FROM profiles WHERE role = 'admin';
```

---

## 🎨 Admin Dashboard Design

**Color Scheme:**
- Background: Pure black (#000)
- Sidebar: Dark gray (#111)
- Accents: Red (#EF4444)
- Text: White & light gray

**Visual Elements:**
- ADMIN MODE badge (red)
- Smooth animations
- Responsive layout
- High contrast text

---

## 📞 Support

If you encounter issues:
1. Check browser console (F12 → Console tab)
2. Look for error messages
3. Verify Supabase settings
4. Clear cache & refresh

---

## ✨ What's Working

✅ Admin auto-redirect on login  
✅ Dashboard dark theme  
✅ Product CRUD operations  
✅ Image upload & management  
✅ Logout with proper cleanup  
✅ Order tracking  
✅ User management  
✅ Statistics & overview  
✅ Responsive design  

---

**All Set! Go add some products!** 🚀

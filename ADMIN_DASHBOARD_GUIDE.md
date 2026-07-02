# 🎛️ Admin Dashboard - Complete Guide

## ✅ What's New

### **Admin Login Flow**
- ✅ When **Admin** logs in → redirects to `/admin` dashboard
- ✅ When **Regular User** logs in → redirects to `/dashboard`
- ✅ Admin dashboard has **premium dark theme** (different from landing page)
- ✅ **Logout button** prominently displayed in header

### **Admin Dashboard Features**

#### 1. **OVERVIEW Tab** 📊
View key metrics:
- **Total Revenue** - All paid orders combined
- **Total Orders** - Number of orders processed
- **Total Products** - Items in catalog
- **Total Users** - Registered users

#### 2. **PRODUCTS Tab** 📦
Complete product management:
- ✅ **Add Products** - Create new products with images
- ✅ **Edit Products** - Update existing products
- ✅ **Delete Products** - Remove products from catalog
- ✅ **Manage Images** - Upload multiple images per product
- ✅ **Set Featured** - Mark products as featured
- ✅ **Category** - Organize by category (T-Shirt, Dress, Jacket, Accessory)
- ✅ **Stock Management** - Track inventory

**Image Management:**
- Drag & drop upload support
- Multiple images per product
- Preview current images
- Delete individual images (X button on hover)
- Supported formats: JPG, PNG, GIF, WebP

#### 3. **ORDERS Tab** 📋
Monitor all orders:
- View order ID and creation date
- Customer name & email
- Payment status (Pending/Paid/Failed)
- Shipping status (Pending/Processing/Shipped/Delivered)
- Total order value

#### 4. **USERS Tab** 👥
Manage user accounts:
- User profiles
- Email addresses
- User roles (Admin/User)
- User count

---

## 🎨 Admin Dashboard Design

### **Visual Features**
- 🎯 **Premium Dark Theme** - Black background with red accents
- 🔴 **"ADMIN MODE" Badge** - Red indicator at top
- ✨ **Smooth Animations** - Framer Motion transitions
- 🎯 **Responsive Layout** - Works on mobile & desktop
- 🌙 **High Contrast** - Easy on the eyes

### **Color Scheme**
- Background: `#000000` (Pure black)
- Sidebar/Cards: `#111111` (Dark gray)
- Borders: `#1F2937` (Dark border)
- Accents: `#EF4444` (Red/Alert)
- Text: White & Gray

---

## 📋 How to Use Each Tab

### **Products Management** (Most Used)
1. Click **"PRODUCTS"** tab in sidebar
2. See all existing products in list
3. **Add Product:**
   - Click **"ADD PRODUCT"** button
   - Fill in: Title, Description, Price, Stock, Category
   - Check "Featured Product" if needed
   - Upload images (drag & drop or click)
   - Click **"SAVE PRODUCT"**

4. **Edit Product:**
   - Click **edit icon** (pencil) on product row
   - Modify any field
   - Add new images
   - Remove old images (X on thumbnail)
   - Click **"SAVE PRODUCT"**

5. **Delete Product:**
   - Click **delete icon** (trash) on product row
   - Confirm deletion

### **Orders Tab**
- View all customer orders
- Track payment & shipping status
- See order totals & customer info

### **Users Tab**
- See all registered users
- Check user roles
- Monitor user count

---

## 🔐 Admin Permissions

### **What Admins Can Do:**
✅ Create, read, update, delete products
✅ Upload and manage product images  
✅ View all orders and user info
✅ View dashboard statistics
✅ Manage product categories, stock, prices

### **What Admins CANNOT Do (by design):**
❌ Delete users (for data protection)
❌ Process payments (handled by payment gateway)
❌ Edit other admin accounts
❌ Access customer data beyond orders

---

## 🚀 Quick Start

### **First Time Setup:**
1. Create admin account (set role to 'admin' in Supabase)
2. Go to login page
3. Enter admin email & password
4. Auto-redirected to Admin Dashboard
5. Start adding products!

### **Admin Account Setup in Supabase:**
```sql
-- Create admin user (run in SQL Editor)
UPDATE auth.users 
SET email_confirmed_at = NOW()
WHERE email = 'admin@example.com';

-- Set role to admin in profiles
UPDATE profiles 
SET role = 'admin'
WHERE email = 'admin@example.com';
```

---

## 📸 Image Upload Tips

### **Best Practices:**
- 📐 **Dimensions:** 600x600px (square) to 1200x800px
- 🖼️ **Format:** JPG (best), PNG, WebP
- 📦 **Size:** Keep under 5MB per image
- 🎨 **Quality:** High quality product photos
- 📦 **Count:** 3-5 images per product ideal

### **Upload Multiple Images:**
1. Click "Upload Images" area
2. Select multiple files at once
3. Or drag & drop multiple files
4. Files show in "X files selected"
5. Save product to upload all

---

## ⚙️ Troubleshooting

### **Can't login as admin?**
- Make sure email is confirmed in Supabase
- Check role is set to 'admin' in profiles table
- Try clearing browser cache

### **Images not uploading?**
- Check file size (under 5MB)
- Verify file format (JPG/PNG/WebP)
- Check Supabase storage bucket permissions
- See browser console (F12) for errors

### **Products not showing?**
- Make sure products are created with all required fields
- Check Supabase database connection
- Verify product images are uploaded

### **Not redirecting to admin dashboard after login?**
- Hard refresh page (Ctrl+F5)
- Check browser console for errors
- Make sure user role is 'admin' in database

---

## 🔄 Logout Function

### **Logout Button Location:**
- Top right corner of admin dashboard
- Red button with "LOGOUT" text
- Shows "LOGGING OUT..." while processing

### **What Logout Does:**
1. Signs out from Supabase auth
2. Clears all session storage
3. Removes localStorage tokens
4. Redirects to home page `/`
5. Navbar shows "LOGIN" button (not user icon)

### **If Logout Fails:**
- Browser will still redirect to home
- Session is cleared locally
- Try hard refresh if needed

---

## 📞 Support Notes

- Admin dashboard fully **responsive** on mobile
- All icons from **lucide-react**
- Animations powered by **Framer Motion**
- Notifications via **Sonner** toast
- Forms auto-save prevent data loss

---

## 🎯 Next Steps

1. ✅ **Setup Admin Account** - Use SQL to set admin role
2. ✅ **Add Products** - Start populating catalog
3. ✅ **Upload Images** - Add product images
4. ✅ **Manage Stock** - Set inventory levels
5. ✅ **Monitor Orders** - Track customer purchases

---

**Last Updated:** May 12, 2026
**Admin Dashboard Version:** 2.0 (Dark Theme Premium)

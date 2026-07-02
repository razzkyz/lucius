-- ============================================
-- BYPASS EMAIL VERIFICATION
-- ============================================
-- Run this in Supabase SQL Editor to allow login without email confirmation

-- Step 1: Mark all existing users as email confirmed
UPDATE auth.users 
SET email_confirmed_at = NOW()
WHERE email_confirmed_at IS NULL;

-- Step 2: Confirm for specific admin account if needed (replace with actual admin email)
-- UPDATE auth.users 
-- SET email_confirmed_at = NOW()
-- WHERE email = 'admin@example.com';

-- Verify the changes
SELECT id, email, email_confirmed_at FROM auth.users LIMIT 10;

-- ============================================
-- FIX: Enable profile creation on signup
-- ============================================

-- Step 1: Disable current trigger yang bermasalah
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Step 2: Recreate function dengan SECURITY DEFINER dan proper RLS bypass
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'),
    'user'
  );
  RETURN NEW;
EXCEPTION WHEN others THEN
  -- Log error but don't fail the signup
  RAISE WARNING 'Error creating profile for user %: %', NEW.id, SQLERRM;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Step 3: Recreate trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Step 4: Update RLS policies untuk profiles (add SECURITY DEFINER policy)
-- Drop existing policies yang mungkin bermasalah
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

-- Add new policy to allow trigger to create profiles
CREATE POLICY "Service can insert profiles" ON profiles
  FOR INSERT
  WITH CHECK (true)
  USING (true);

-- Step 5: Verify trigger is active
SELECT 
  t.tgname as trigger_name,
  t.tgenabled as is_enabled,
  p.proname as function_name
FROM pg_trigger t
JOIN pg_proc p ON t.tgfoid = p.oid
WHERE t.tgname = 'on_auth_user_created';

-- Step 6: Verify profiles table has correct RLS
SELECT tablename, rowsecurity FROM pg_tables 
WHERE tablename = 'profiles';

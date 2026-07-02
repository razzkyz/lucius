import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://ltklzqsobobyqvvaqsqf.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0a2x6cXNvYm9ieXF2dmFxc3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDQ5ODQsImV4cCI6MjA5NDA4MDk4NH0.s6j0L8huVpleR2dJVzckmJpDJVGmlA-HhF_JlfZPmKE';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log('\n' + '═'.repeat(60));
  console.log('🔍 CHECKING DATABASE STATE');
  console.log('═'.repeat(60));

  // 1. Check auth users
  console.log('\n📋 STEP 1: Checking auth.users...');
  const { data: authUsers, error: authError } = await supabase.rpc('get_auth_users', {});
  
  // Try alternative way to check
  const { data: profiles, error: profileError } = await supabase
    .from('profiles')
    .select('*');

  console.log(`   Profiles count: ${profiles ? profiles.length : 0}`);

  // 2. Show summary
  console.log('\n' + '─'.repeat(60));
  console.log('📊 CURRENT STATE:');
  console.log('─'.repeat(60));
  
  if (!profiles || profiles.length === 0) {
    console.log('❌ Profiles table: EMPTY (0 rows)');
  } else {
    console.log(`✅ Profiles table: ${profiles.length} rows`);
    profiles.forEach(p => {
      console.log(`   - ${p.email} (${p.role})`);
    });
  }

  // 3. Solusi
  console.log('\n' + '═'.repeat(60));
  console.log('🚀 SOLUTION');
  console.log('═'.repeat(60));

  if (!profiles || profiles.length === 0) {
    console.log(`
📌 PROFILES TABLE IS EMPTY!

Ini berarti:
1. ❌ Auth users belum dibuat, ATAU
2. ❌ Auth users ada tapi INSERT profiles gagal

🔧 FIX:

OPTION 1: Manual di Supabase Dashboard (Recommended)
─────────────────────────────────────────────────────
1. Buka: https://app.supabase.com/
2. Project: ltklzqsobobyqvvaqsqf
3. Auth → Users → Add User:
   - Email: admin@gmail.com
   - Password: pin832295
   - ✅ Auto confirm user

4. Ulangi untuk user@gmail.com

5. SQL Editor, run:
\`\`\`sql
-- Get user IDs
SELECT id, email FROM auth.users WHERE email IN ('admin@gmail.com', 'user@gmail.com');

-- Then insert with IDs from above (replace ID_ADMIN and ID_USER)
INSERT INTO profiles (id, email, full_name, role)
VALUES 
  ('ID_ADMIN', 'admin@gmail.com', 'Admin User', 'admin'),
  ('ID_USER', 'user@gmail.com', 'Test User', 'user');
\`\`\`

OPTION 2: Use Script (If you have service key)
────────────────────────────────────────────────
1. Add SUPABASE_SERVICE_KEY to .env
2. Run: node scripts/create-users-api.js


📝 After Setup:
- Verify: SELECT * FROM profiles;
- Should show 2 rows (admin + user)
- Then test login!
    `);
  }

  console.log('\n' + '═'.repeat(60) + '\n');
}

main().catch(err => {
  console.error('Error:', err.message);
});

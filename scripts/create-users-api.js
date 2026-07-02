import fetch from 'node-fetch';

const supabaseUrl = 'https://ltklzqsobobyqvvaqsqf.supabase.co';
const projectRef = 'ltklzqsobobyqvvaqsqf';

// Get service key from environment or use empty for manual instructions
const serviceKey = process.env.SUPABASE_SERVICE_KEY || '';

const users = [
  {
    email: 'admin@gmail.com',
    password: 'pin832295',
    role: 'admin',
    fullName: 'Admin User',
  },
  {
    email: 'user@gmail.com',
    password: 'pin832295',
    role: 'user',
    fullName: 'Test User',
  },
];

async function createUsersViaAPI() {
  console.log('🔄 Attempting to create users via Supabase Auth API...\n');

  if (!serviceKey) {
    console.log('⚠️  SERVICE KEY NEEDED!\n');
    console.log('📌 INSTRUCTIONS TO GET SERVICE KEY:');
    console.log('─'.repeat(50));
    console.log('1. Go to: https://app.supabase.com/');
    console.log('2. Select your project: ltklzqsobobyqvvaqsqf');
    console.log('3. Go to Settings → API');
    console.log('4. Copy the "Service Role Key" (NOT the anon key)');
    console.log('5. Add to .env file: SUPABASE_SERVICE_KEY=your_key_here');
    console.log('─'.repeat(50));
    console.log('\n🔧 OR use the SQL approach below:\n');
    showSQLApproach();
    return;
  }

  for (const userData of users) {
    try {
      console.log(`📝 Creating: ${userData.email}`);

      const response = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${serviceKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userData.email,
          password: userData.password,
          email_confirm: true,
          user_metadata: {
            full_name: userData.fullName,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error(`  ❌ Error: ${data.error_description || data.message || 'Unknown error'}`);
        continue;
      }

      console.log(`  ✅ Auth user created: ${data.id}`);

      // Now update the profile
      const profileResponse = await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${data.id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${serviceKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation',
        },
        body: JSON.stringify({
          role: userData.role,
          full_name: userData.fullName,
          email: userData.email,
        }),
      });

      if (profileResponse.ok) {
        console.log(`  ✅ Profile updated with role: ${userData.role}`);
      } else {
        console.log(`  ⚠️  Could not update profile`);
      }
    } catch (err) {
      console.error(`  ❌ Error: ${err.message}`);
    }
  }

  console.log('\n✅ Done!');
  showCredentials();
}

function showSQLApproach() {
  console.log('🗄️  SQL APPROACH (if Auth API fails):');
  console.log('─'.repeat(50));
  console.log('1. Manually create auth users in Supabase:');
  console.log('   - Go to Supabase Dashboard → Auth → Users');
  console.log('   - Click "Add User"');
  console.log('   - Email: admin@gmail.com');
  console.log('   - Password: pin832295');
  console.log('   - Click "Create user"');
  console.log('\n2. Repeat for user@gmail.com\n');
  console.log('3. Then run this SQL in Supabase SQL Editor:');
  console.log('─'.repeat(50));
  console.log(`
-- Get the IDs from auth users
SELECT id, email FROM auth.users WHERE email IN ('admin@gmail.com', 'user@gmail.com');

-- Update profiles with role (replace ID values)
UPDATE profiles SET role = 'admin', full_name = 'Admin User' WHERE email = 'admin@gmail.com';
UPDATE profiles SET role = 'user', full_name = 'Test User' WHERE email = 'user@gmail.com';
  `);
}

function showCredentials() {
  console.log('\n' + '═'.repeat(50));
  console.log('🔑 TEST CREDENTIALS:');
  console.log('═'.repeat(50));
  users.forEach((user) => {
    console.log(`Email:    ${user.email}`);
    console.log(`Password: ${user.password}`);
    console.log(`Role:     ${user.role}`);
    console.log('─'.repeat(50));
  });
}

createUsersViaAPI();

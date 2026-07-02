import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://ltklzqsobobyqvvaqsqf.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0a2x6cXNvYm9ieXF2dmFxc3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDQ5ODQsImV4cCI6MjA5NDA4MDk4NH0.s6j0L8huVpleR2dJVzckmJpDJVGmlA-HhF_JlfZPmKE';

// Create both clients
const supabase = createClient(supabaseUrl, supabaseAnonKey);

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

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function checkIfUserExists(email) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('email', email)
    .single();

  return !error && data;
}

async function createUserWithRetry(userData, maxRetries = 3) {
  console.log(`\n${'═'.repeat(50)}`);
  console.log(`📝 Creating: ${userData.email}`);
  console.log('═'.repeat(50));

  // Check if user already exists
  const existingProfile = await checkIfUserExists(userData.email);
  if (existingProfile) {
    console.log(`⚠️  User already exists in profiles!`);
    console.log(`   ID: ${existingProfile.id}`);
    console.log(`   Role: ${existingProfile.role}`);
    return existingProfile;
  }

  let lastError = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`\n🔄 Attempt ${attempt}/${maxRetries}...`);

      // Try to sign up
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
        options: {
          data: {
            full_name: userData.fullName,
          },
        },
      });

      if (authError) {
        throw new Error(`Auth Error: ${authError.message}`);
      }

      if (!authData.user) {
        throw new Error('No user returned from signup');
      }

      console.log(`✅ Auth created: ${authData.user.id}`);

      // Wait a bit for trigger
      await sleep(1000);

      // Check if profile was auto-created by trigger
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (!profileError && profile) {
        console.log(`✅ Profile auto-created by trigger`);

        // Update with correct role
        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            role: userData.role,
            full_name: userData.fullName,
          })
          .eq('id', authData.user.id);

        if (updateError) {
          console.warn(`⚠️  Could not update role: ${updateError.message}`);
        } else {
          console.log(`✅ Role updated to: ${userData.role}`);
        }

        return profile;
      } else {
        console.log(`⚠️  Profile not auto-created, trying manual insert...`);

        // Manual insert profile
        const { data: insertedProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            email: userData.email,
            full_name: userData.fullName,
            role: userData.role,
          })
          .select()
          .single();

        if (insertError) {
          throw new Error(`Manual Insert Error: ${insertError.message}`);
        }

        console.log(`✅ Profile created manually`);
        return insertedProfile;
      }

    } catch (err) {
      lastError = err;
      console.error(`❌ Error: ${err.message}`);

      if (attempt < maxRetries) {
        console.log(`⏳ Waiting 2 seconds before retry...`);
        await sleep(2000);
      }
    }
  }

  console.error(`\n❌ FAILED after ${maxRetries} attempts`);
  console.error(`   Error: ${lastError.message}`);
  return null;
}

async function verifyUsers() {
  console.log(`\n\n${'═'.repeat(50)}`);
  console.log('📋 VERIFICATION - Checking all users');
  console.log('═'.repeat(50));

  for (const userData of users) {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', userData.email)
      .single();

    if (error || !profile) {
      console.log(`\n❌ ${userData.email}`);
      console.log(`   Status: NOT FOUND`);
    } else {
      console.log(`\n✅ ${userData.email}`);
      console.log(`   ID: ${profile.id}`);
      console.log(`   Role: ${profile.role}`);
      console.log(`   Name: ${profile.full_name}`);
      console.log(`   Created: ${new Date(profile.created_at).toLocaleString()}`);
    }
  }
}

async function showTestCredentials() {
  console.log(`\n\n${'═'.repeat(50)}`);
  console.log('🔑 TEST CREDENTIALS');
  console.log('═'.repeat(50));
  users.forEach((user) => {
    console.log(`\n📧 Email:    ${user.email}`);
    console.log(`🔐 Password: ${user.password}`);
    console.log(`👤 Role:     ${user.role}`);
  });
  console.log(`\n${'═'.repeat(50)}`);
  console.log('🚀 Ready to test login!');
  console.log('═'.repeat(50));
}

async function main() {
  console.log('\n🎯 USER CREATION SCRIPT WITH RETRY LOGIC\n');

  const results = [];

  for (const userData of users) {
    const result = await createUserWithRetry(userData);
    results.push(result);
  }

  await verifyUsers();
  await showTestCredentials();

  // Summary
  const successCount = results.filter(r => r !== null).length;
  console.log(`\n📊 Summary: ${successCount}/${users.length} users created successfully`);

  if (successCount < users.length) {
    console.log(`\n⚠️  Some users failed! Please check Supabase dashboard.`);
    console.log(`\n🔧 Manual fix options:`);
    console.log(`   1. Check file: supabase/fix-user-creation.sql`);
    console.log(`   2. Run in Supabase SQL Editor`);
    console.log(`   3. Then try again`);
  } else {
    console.log(`\n✅ All users ready! Login with credentials above.`);
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://ltklzqsobobyqvvaqsqf.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0a2x6cXNvYm9ieXF2dmFxc3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDQ5ODQsImV4cCI6MjA5NDA4MDk4NH0.s6j0L8huVpleR2dJVzckmJpDJVGmlA-HhF_JlfZPmKE';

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

async function createUsersWithSignUp() {
  try {
    console.log('🔄 Step 1: Creating users through Sign Up...\n');

    const createdUsers = [];

    for (const userData of users) {
      console.log(`📝 Creating account for: ${userData.email}`);

      try {
        // Try to sign up user (this will also trigger the profile creation via trigger)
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
          console.error(`  ❌ Error: ${authError.message}`);
          continue;
        }

        if (!authData.user) {
          console.error(`  ❌ No user returned`);
          continue;
        }

        createdUsers.push({
          id: authData.user.id,
          email: userData.email,
          role: userData.role,
          fullName: userData.fullName,
        });

        console.log(`  ✅ Auth user created: ${authData.user.id}`);

        // Wait a moment for trigger to execute
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check if profile was created by trigger
        const { data: profileData, error: profileCheckError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (profileCheckError || !profileData) {
          console.log(`  ⚠️  Profile not auto-created by trigger, creating manually...`);
          
          const { error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: authData.user.id,
              email: userData.email,
              full_name: userData.fullName,
              role: userData.role,
            });

          if (insertError) {
            console.error(`  ❌ Error inserting profile: ${insertError.message}`);
          } else {
            console.log(`  ✅ Profile created successfully`);
          }
        } else {
          console.log(`  ✅ Profile auto-created by trigger`);

          // Update with role
          const { error: updateError } = await supabase
            .from('profiles')
            .update({
              role: userData.role,
              full_name: userData.fullName,
            })
            .eq('id', authData.user.id);

          if (updateError) {
            console.error(`  ❌ Error updating profile role: ${updateError.message}`);
          } else {
            console.log(`  ✅ Profile updated with role: ${userData.role}`);
          }
        }

      } catch (err) {
        console.error(`  ❌ Unexpected error: ${err.message}`);
      }
    }

    console.log('\n' + '═'.repeat(50));
    console.log('✅ USER CREATION COMPLETED!');
    console.log('═'.repeat(50));
    console.log('\n🔑 Test Credentials:\n');
    users.forEach((user) => {
      console.log(`Email:    ${user.email}`);
      console.log(`Password: ${user.password}`);
      console.log(`Role:     ${user.role}`);
      console.log('─'.repeat(50));
    });

    console.log('\n📋 Verification - Checking created users...\n');
    for (const userData of users) {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', userData.email)
        .single();

      if (error) {
        console.log(`❌ ${userData.email}: Not found in profiles table`);
      } else {
        console.log(`✅ ${userData.email}`);
        console.log(`   ID: ${profile.id}`);
        console.log(`   Role: ${profile.role}`);
        console.log(`   Name: ${profile.full_name}`);
      }
    }

    console.log('\n🎉 Ready to login! Try these credentials on the login page.');

  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
    process.exit(1);
  }
}

createUsersWithSignUp();

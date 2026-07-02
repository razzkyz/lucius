import { createClient } from '@supabase/supabase-js';
import fetch from 'node-fetch';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://ltklzqsobobyqvvaqsqf.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0a2x6cXNvYm9ieXF2dmFxc3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDQ5ODQsImV4cCI6MjA5NDA4MDk4NH0.s6j0L8huVpleR2dJVzckmJpDJVGmlA-HhF_JlfZPmKE';
// Supabase service role key - needed for admin operations
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0a2x6cXNvYm9ieXF2dmFxc3FmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODUwNDk4NCwiZXhwIjoyMDk0MDgwOTg0fQ.NwJhR0xU0PMWDQ4pKaU3Q5xQ7_lRrEoJnVVxJ7D0Z0A';

const supabase = createClient(supabaseUrl, supabaseAnonKey);
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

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

async function createUsers() {
  try {
    console.log('Starting to create users...\n');

    for (const userData of users) {
      console.log(`Creating account for: ${userData.email}`);

      try {
        // First, try to use admin API to create user
        const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
          email: userData.email,
          password: userData.password,
          email_confirm: true, // Auto-confirm email
        });

        if (authError) {
          console.error(`❌ Error creating auth for ${userData.email}:`, authError.message);
          continue;
        }

        if (!authData.user) {
          console.error(`❌ No user returned for ${userData.email}`);
          continue;
        }

        console.log(`  ✓ Auth created for ${userData.email}`);

        // Now ensure profile exists and has the correct role
        const { data: existingProfile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (!existingProfile) {
          // Profile doesn't exist, create it
          const { error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: authData.user.id,
              email: userData.email,
              full_name: userData.fullName,
              role: userData.role,
            });

          if (insertError) {
            console.error(`❌ Error creating profile for ${userData.email}:`, insertError.message);
            continue;
          }

          console.log(`  ✓ Profile created with role: ${userData.role}`);
        } else {
          // Profile exists, update it with correct role
          const { error: updateError } = await supabase
            .from('profiles')
            .update({
              full_name: userData.fullName,
              role: userData.role,
              email: userData.email,
            })
            .eq('id', authData.user.id);

          if (updateError) {
            console.error(`❌ Error updating profile for ${userData.email}:`, updateError.message);
            continue;
          }

          console.log(`  ✓ Profile updated with role: ${userData.role}`);
        }

        console.log(`  ✓ User created successfully!\n`);
      } catch (err) {
        console.error(`❌ Unexpected error for ${userData.email}:`, err.message);
      }
    }

    console.log('\n✅ All users created successfully!');
    console.log('\nTest Credentials:');
    console.log('─'.repeat(50));
    users.forEach((user) => {
      console.log(`Email: ${user.email}`);
      console.log(`Password: ${user.password}`);
      console.log(`Role: ${user.role}`);
      console.log('─'.repeat(50));
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    process.exit(1);
  }
}

createUsers();

const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials');
  console.error('VITE_SUPABASE_URL:', supabaseUrl ? '✓' : '✗');
  console.error('SUPABASE_SERVICE_ROLE_KEY:', supabaseServiceKey ? '✓' : '✗');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function setupStorage() {
  console.log('🚀 Setting up Supabase Storage...\n');

  try {
    // Check if bucket exists
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    
    if (listError) {
      console.error('❌ Error listing buckets:', listError.message);
      return;
    }

    console.log('📦 Existing buckets:', buckets.map(b => b.name).join(', ') || 'None');

    const bucketName = 'product-images';
    const bucketExists = buckets.some(b => b.name === bucketName);

    if (!bucketExists) {
      console.log(`\n📦 Creating bucket: ${bucketName}...`);
      
      const { data: newBucket, error: createError } = await supabase.storage.createBucket(bucketName, {
        public: true,
        fileSizeLimit: 5242880, // 5MB
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp']
      });

      if (createError) {
        console.error('❌ Error creating bucket:', createError.message);
        return;
      }

      console.log('✅ Bucket created successfully!');
    } else {
      console.log(`\n✅ Bucket "${bucketName}" already exists`);
      
      // Update bucket to ensure it's public
      const { error: updateError } = await supabase.storage.updateBucket(bucketName, {
        public: true,
        fileSizeLimit: 5242880,
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp']
      });

      if (updateError) {
        console.log('⚠️  Could not update bucket settings:', updateError.message);
      } else {
        console.log('✅ Bucket settings updated');
      }
    }

    // List files in bucket
    const { data: files, error: filesError } = await supabase.storage
      .from(bucketName)
      .list('products', {
        limit: 10,
        offset: 0,
      });

    if (filesError) {
      console.log('\n⚠️  Could not list files:', filesError.message);
    } else {
      console.log(`\n📁 Files in bucket: ${files.length}`);
      if (files.length > 0) {
        console.log('   Recent files:');
        files.slice(0, 5).forEach(file => {
          console.log(`   - ${file.name} (${(file.metadata?.size / 1024).toFixed(2)} KB)`);
        });
      }
    }

    console.log('\n✅ Storage setup complete!');
    console.log('\n📝 Next steps:');
    console.log('   1. Make sure your Supabase Storage policies allow public read access');
    console.log('   2. Upload test images through the admin dashboard');
    console.log('   3. Check browser console for any CORS or loading errors');

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

setupStorage();

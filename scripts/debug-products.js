import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

console.log('🔍 Debugging Products...\n');
console.log('Supabase URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
console.log('Supabase Key:', supabaseAnonKey ? '✅ Set' : '❌ Missing');
console.log('');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase credentials in .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function debugProducts() {
  try {
    console.log('📡 Fetching products from database...\n');
    
    const { data, error, count } = await supabase
      .from('products')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching products:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      return;
    }

    console.log('✅ Query successful!');
    console.log('📊 Total products:', count);
    console.log('');

    if (!data || data.length === 0) {
      console.log('⚠️  No products found in database');
      console.log('');
      console.log('💡 To add products:');
      console.log('   1. Login as admin');
      console.log('   2. Go to Admin Dashboard');
      console.log('   3. Click "Add Product"');
      console.log('   4. Fill in product details and upload images');
      return;
    }

    console.log('📦 Products found:\n');
    data.forEach((product, index) => {
      console.log(`${index + 1}. ${product.title}`);
      console.log(`   ID: ${product.id}`);
      console.log(`   Category: ${product.category}`);
      console.log(`   Price: $${product.price}`);
      console.log(`   Stock: ${product.stock}`);
      console.log(`   Images: ${product.images?.length || 0}`);
      if (product.images && product.images.length > 0) {
        console.log(`   First Image: ${product.images[0]}`);
      }
      console.log('');
    });

    // Test image URLs
    console.log('🖼️  Testing image URLs...\n');
    for (const product of data) {
      if (product.images && product.images.length > 0) {
        const imageUrl = product.images[0];
        console.log(`Testing: ${product.title}`);
        console.log(`URL: ${imageUrl}`);
        
        try {
          const response = await fetch(imageUrl);
          if (response.ok) {
            console.log('✅ Image accessible');
          } else {
            console.log(`❌ Image not accessible (${response.status})`);
          }
        } catch (err) {
          console.log('❌ Failed to fetch image:', err.message);
        }
        console.log('');
      }
    }

  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

debugProducts();

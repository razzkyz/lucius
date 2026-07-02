import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://ltklzqsobobyqvvaqsqf.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0a2x6cXNvYm9ieXF2dmFxc3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDQ5ODQsImV4cCI6MjA5NDA4MDk4NH0.s6j0L8huVpleR2dJVzckmJpDJVGmlA-HhF_JlfZPmKE';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const products = [
  {
    title: 'Desert Elegance T-Shirt',
    slug: 'desert-elegance-tshirt',
    description: 'Premium cotton t-shirt inspired by desert aesthetics. Featuring minimalist design with luxurious fabric quality.',
    price: 129.99,
    stock: 50,
    category: 'Tshirt',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    title: 'Oasis Silk Dress',
    slug: 'oasis-silk-dress',
    description: 'Elegant silk dress with flowing silhouette. Perfect for formal occasions and luxury events. Made with premium Italian silk.',
    price: 399.99,
    stock: 30,
    category: 'Dress',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    title: 'Mirage Leather Jacket',
    slug: 'mirage-leather-jacket',
    description: 'Premium leather jacket crafted from high-quality Italian leather. Timeless design with modern elegance.',
    price: 599.99,
    stock: 25,
    category: 'Jacket',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    title: 'Dune Collection Accessories Set',
    slug: 'dune-collection-accessories-set',
    description: 'Exclusive luxury accessory set including premium belt, scarf, and jewelry pieces. Limited edition collection.',
    price: 249.99,
    stock: 40,
    category: 'Accessory',
    images: ['/img/background.png'],
    sizes: ['One Size'],
    featured: true,
  },
  {
    title: 'Sandstorm Casual Tee',
    slug: 'sandstorm-casual-tee',
    description: 'Comfortable yet stylish casual t-shirt perfect for everyday wear. Made from organic cotton blend.',
    price: 89.99,
    stock: 80,
    category: 'Tshirt',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: false,
  },
  {
    title: 'Cairo Evening Gown',
    slug: 'cairo-evening-gown',
    description: 'Stunning evening gown featuring intricate embroidery and luxurious fabric. Perfect for black-tie events.',
    price: 799.99,
    stock: 15,
    category: 'Dress',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    title: 'Nomad Wool Jacket',
    slug: 'nomad-wool-jacket',
    description: 'Premium wool jacket with refined tailoring. Versatile piece suitable for both casual and formal occasions.',
    price: 449.99,
    stock: 35,
    category: 'Jacket',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: false,
  },
  {
    title: 'Gold Desert Necklace',
    slug: 'gold-desert-necklace',
    description: 'Handcrafted gold necklace inspired by desert patterns. Premium 18K gold with diamond accents.',
    price: 1299.99,
    stock: 10,
    category: 'Accessory',
    images: ['/img/background.png'],
    sizes: ['One Size'],
    featured: true,
  },
  {
    title: 'Luxury Polo Shirt',
    slug: 'luxury-polo-shirt',
    description: 'High-end polo shirt crafted from premium pima cotton. Sophisticated design with subtle luxury details.',
    price: 179.99,
    stock: 60,
    category: 'Tshirt',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: false,
  },
  {
    title: 'Sunset Maxi Dress',
    slug: 'sunset-maxi-dress',
    description: 'Flowing maxi dress with sunset-inspired colors. Perfect for beach events and tropical vacations.',
    price: 349.99,
    stock: 45,
    category: 'Dress',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: false,
  },
  {
    title: 'Silk Scarf Premium',
    slug: 'silk-scarf-premium',
    description: 'Luxurious silk scarf with hand-printed desert patterns. Made from 100% pure mulberry silk.',
    price: 199.99,
    stock: 70,
    category: 'Accessory',
    images: ['/img/background.png'],
    sizes: ['One Size'],
    featured: false,
  },
  {
    title: 'Tailored Blazer',
    slug: 'tailored-blazer',
    description: 'Perfectly tailored blazer for professional and formal wear. Premium fabric with impeccable craftsmanship.',
    price: 529.99,
    stock: 28,
    category: 'Jacket',
    images: ['/img/background.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: false,
  },
];

async function seedProducts() {
  try {
    console.log('Starting to seed products...');
    console.log(`Total products to insert: ${products.length}`);

    const { data, error } = await supabase
      .from('products')
      .insert(products)
      .select();

    if (error) {
      console.error('Error inserting products:', error);
      process.exit(1);
    }

    console.log(`✅ Successfully inserted ${data?.length || 0} products!`);
    console.log('\nProducts added:');
    data?.forEach((product) => {
      console.log(`  - ${product.title} (${product.category}) - $${product.price}`);
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    process.exit(1);
  }
}

seedProducts();

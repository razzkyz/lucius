const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials in .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function executeSchema() {
  try {
    console.log('Reading schema.sql file...');
    const schemaPath = path.join(__dirname, '../supabase/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Splitting SQL into individual statements...');
    const statements = schema
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));
    
    console.log(`Found ${statements.length} SQL statements to execute`);
    
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      console.log(`Executing statement ${i + 1}/${statements.length}...`);
      
      try {
        const { error } = await supabase.rpc('exec_sql', { sql: statement });
        if (error) {
          console.warn(`Warning for statement ${i + 1}:`, error.message);
        }
      } catch (err) {
        console.warn(`Error executing statement ${i + 1}:`, err.message);
      }
    }
    
    console.log('\n✅ Schema setup completed!');
    console.log('\n⚠️  Note: Some statements may have failed due to Supabase limitations.');
    console.log('For best results, please run the SQL manually in the Supabase SQL Editor.');
    console.log('\nTo do this:');
    console.log('1. Go to https://supabase.com/dashboard');
    console.log('2. Select your project');
    console.log('3. Navigate to SQL Editor');
    console.log('4. Open supabase/schema.sql');
    console.log('5. Click "Run" to execute the schema');
    
  } catch (error) {
    console.error('Error setting up database:', error);
    process.exit(1);
  }
}

executeSchema();

import { supabase, hasDbConfig } from './index';
import { INITIAL_PRODUCTS } from '../data/initialProducts';
import bcrypt from 'bcryptjs';

export async function initDatabase(): Promise<boolean> {
  if (!supabase || !hasDbConfig) {
    console.log('No SUPABASE_URL / SUPABASE_ANON_KEY provided. Running in memory mode.');
    return false;
  }

  let timerId: any;
  const timeoutPromise = new Promise<boolean>((resolve) => {
    timerId = setTimeout(() => {
      console.warn('initDatabase timed out after 2000ms, using fallback memory store.');
      resolve(false);
    }, 2000);
  });

  const performInit = async (): Promise<boolean> => {
    try {
      // Test Supabase connection by querying products
      const { data: prodData, error: prodErr } = await supabase
        .from('products')
        .select('id')
        .limit(1);

      if (prodErr) {
        console.warn('Supabase initialization query failed:', prodErr.message);
        return false;
      }

      // Seed initial products if empty
      if (!prodData || prodData.length === 0) {
        console.log('Seeding initial products into Supabase...');
        const productsToInsert = INITIAL_PRODUCTS.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          price: p.price,
          stock: p.stock,
          description: p.description,
          image_url: p.imageUrl,
          specifications: p.specifications || [],
          is_original: p.isOriginal ?? true,
        }));
        await supabase.from('products').upsert(productsToInsert, { onConflict: 'id' });
      }

      // Seed initial users if empty
      const { data: userData } = await supabase.from('users').select('id').limit(1);
      if (!userData || userData.length === 0) {
        console.log('Seeding initial users into Supabase...');
        const adminPassword = await bcrypt.hash('admin123', 10);
        const buyerPassword = await bcrypt.hash('buyer123', 10);
        await supabase.from('users').upsert(
          [
            {
              id: 'usr_admin',
              email: 'admin@dayat.com',
              password: adminPassword,
              name: 'Dayat (Admin)',
              role: 'admin',
              phone: '08123456789',
              address: 'Sirkuit Sentul, Bogor',
            },
            {
              id: 'usr_buyer',
              email: 'buyer@dayat.com',
              password: buyerPassword,
              name: 'Rider Indonesia',
              role: 'buyer',
              phone: '08987654321',
              address: 'Jl. Racing No. 88, Jakarta',
            },
          ],
          { onConflict: 'id' }
        );
      }

      console.log('Supabase client connection verified successfully!');
      return true;
    } catch (err: any) {
      console.warn('Supabase initialization warning:', err?.message || err);
      return false;
    }
  };

  try {
    const result = await Promise.race([performInit(), timeoutPromise]);
    clearTimeout(timerId);
    return result;
  } catch {
    clearTimeout(timerId);
    return false;
  }
}

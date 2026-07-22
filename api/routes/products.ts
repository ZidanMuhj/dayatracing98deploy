import { Router } from 'express';
import { supabase } from '../../src/db/index';
import { INITIAL_PRODUCTS } from '../../src/data/initialProducts';
import { canUseDb, memoryProducts, setMemoryProducts } from '../state';
import { verifyAdmin } from '../middleware';

const router = Router();

const addGet = (path: string, ...handlers: any[]) => {
  router.get(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.get('/api/products' + (path === '/' ? '' : path), ...handlers);
  }
};

const addPost = (path: string, ...handlers: any[]) => {
  router.post(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.post('/api/products' + (path === '/' ? '' : path), ...handlers);
  }
};

const addPut = (path: string, ...handlers: any[]) => {
  router.put(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.put('/api/products' + (path === '/' ? '' : path), ...handlers);
  }
};

const addDelete = (path: string, ...handlers: any[]) => {
  router.delete(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.delete('/api/products' + (path === '/' ? '' : path), ...handlers);
  }
};

// GET / or /api/products
addGet('/', async (_req: any, res: any) => {
  try {
    if (canUseDb() && supabase) {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (data) {
          const products = data.map((row: any) => ({
            id: row.id,
            name: row.name,
            category: row.category,
            price: row.price,
            stock: row.stock,
            description: row.description,
            imageUrl: row.image_url,
            specifications: typeof row.specifications === 'string' ? JSON.parse(row.specifications) : (row.specifications || []),
            isOriginal: row.is_original ?? row.isOriginal ?? true,
          }));
          return res.json(products);
        }
      } catch (dbErr) {
        console.warn('Supabase error fetching products, falling back to memory store:', dbErr);
      }
    }

    return res.json(memoryProducts);
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({ error: 'Gagal mengambil data produk suku cadang.' });
  }
});

// POST /reset or /api/products/reset (Admin Only)
addPost('/reset', verifyAdmin, async (_req: any, res: any) => {
  try {
    if (canUseDb() && supabase) {
      try {
        await supabase.from('products').delete().neq('id', '');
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
      } catch (dbErr) {
        console.warn('Supabase error on reset products, resetting memory store:', dbErr);
      }
    }

    setMemoryProducts([...INITIAL_PRODUCTS]);
    return res.json({ success: true, message: 'Produk berhasil direset ke data awal!' });
  } catch (error) {
    return res.status(500).json({ error: 'Gagal mereset katalog produk.' });
  }
});

// POST / or /api/products (Admin Only)
addPost('/', verifyAdmin, async (req: any, res: any) => {
  try {
    const { name, category, price, stock, description, imageUrl, specifications, isOriginal } = req.body;
    const id = 'p_' + Date.now();

    if (canUseDb() && supabase) {
      try {
        const { data: row, error } = await supabase
          .from('products')
          .insert([
            {
              id,
              name,
              category,
              price,
              stock,
              description,
              image_url: imageUrl,
              specifications: specifications || [],
              is_original: isOriginal ?? true,
            },
          ])
          .select()
          .single();

        if (error) {
          throw error;
        }

        if (row) {
          const newProduct = {
            id: row.id,
            name: row.name,
            category: row.category,
            price: row.price,
            stock: row.stock,
            description: row.description,
            imageUrl: row.image_url,
            specifications: typeof row.specifications === 'string' ? JSON.parse(row.specifications) : (row.specifications || []),
            isOriginal: row.is_original ?? row.isOriginal ?? true,
          };

          return res.json(newProduct);
        }
      } catch (dbErr) {
        console.warn('Supabase error on add product, falling back to memory:', dbErr);
      }
    }

    const newProduct = {
      id,
      name,
      category,
      price,
      stock,
      description,
      imageUrl,
      specifications: specifications || [],
      isOriginal: isOriginal ?? true,
    };
    memoryProducts.unshift(newProduct);
    return res.json(newProduct);
  } catch (error) {
    console.error('Add product error:', error);
    return res.status(500).json({ error: 'Gagal menambahkan produk baru.' });
  }
});

// PUT /:id or /api/products/:id (Admin Only)
addPut('/:id', verifyAdmin, async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { name, category, price, stock, description, imageUrl, specifications, isOriginal } = req.body;

    if (canUseDb() && supabase) {
      try {
        const { data: row, error } = await supabase
          .from('products')
          .update({
            name,
            category,
            price,
            stock,
            description,
            image_url: imageUrl,
            specifications: specifications || [],
            is_original: isOriginal ?? true,
          })
          .eq('id', id)
          .select()
          .single();

        if (error) {
          throw error;
        }

        if (row) {
          const updatedProduct = {
            id: row.id,
            name: row.name,
            category: row.category,
            price: row.price,
            stock: row.stock,
            description: row.description,
            imageUrl: row.image_url,
            specifications: typeof row.specifications === 'string' ? JSON.parse(row.specifications) : (row.specifications || []),
            isOriginal: row.is_original ?? row.isOriginal ?? true,
          };

          return res.json(updatedProduct);
        }
      } catch (dbErr) {
        console.warn('Supabase error on update product, falling back to memory:', dbErr);
      }
    }

    const index = memoryProducts.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Produk tidak ditemukan.' });
    }

    memoryProducts[index] = {
      ...memoryProducts[index],
      name,
      category,
      price,
      stock,
      description,
      imageUrl,
      specifications: specifications || memoryProducts[index].specifications,
      isOriginal: isOriginal ?? memoryProducts[index].isOriginal,
    };

    return res.json(memoryProducts[index]);
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({ error: 'Gagal memperbarui data produk.' });
  }
});

// DELETE /:id or /api/products/:id (Admin Only)
addDelete('/:id', verifyAdmin, async (req: any, res: any) => {
  try {
    const { id } = req.params;

    if (canUseDb() && supabase) {
      try {
        await supabase.from('products').delete().eq('id', id);
      } catch (dbErr) {
        console.warn('Supabase error on delete product, falling back to memory:', dbErr);
      }
    }

    setMemoryProducts(memoryProducts.filter((p) => p.id !== id));
    return res.json({ success: true, id });
  } catch (error) {
    return res.status(500).json({ error: 'Gagal menghapus produk.' });
  }
});

export default router;

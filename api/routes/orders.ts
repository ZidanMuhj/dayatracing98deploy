import { Router } from 'express';
import { supabase } from '../../src/db/index';
import { canUseDb, memoryOrders, memoryProducts } from '../state';
import { verifyAdmin } from '../middleware';

const router = Router();

const addGet = (path: string, ...handlers: any[]) => {
  router.get(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.get('/api/orders' + (path === '/' ? '' : path), ...handlers);
  }
};

const addPost = (path: string, ...handlers: any[]) => {
  router.post(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.post('/api/orders' + (path === '/' ? '' : path), ...handlers);
  }
};

const addPut = (path: string, ...handlers: any[]) => {
  router.put(path, ...handlers);
  if (!path.startsWith('/api')) {
    router.put('/api/orders' + (path === '/' ? '' : path), ...handlers);
  }
};

export const mapOrderRow = (row: any) => {
  let items = row.items || [];
  if (typeof items === 'string') {
    try { items = JSON.parse(items); } catch (e) { items = []; }
  }

  const name = row.customer_name || row.buyer_name || row.buyerName || 'Pembeli';
  const phone = row.customer_phone || row.buyer_phone || row.buyerPhone || '081234567890';
  const address = row.customer_address || row.buyer_address || row.buyerAddress || 'Jl. Racing No. 88';
  const paymentMethod = row.payment_method || row.paymentMethod || '';

  let bank = row.bank || 'BCA';
  let vaNumber = row.va_number || row.vaNumber || '';

  if (!vaNumber && paymentMethod) {
    const match = paymentMethod.match(/\(([^)]+)\)/);
    if (match) vaNumber = match[1];
    if (paymentMethod.includes('BCA')) bank = 'BCA';
    else if (paymentMethod.includes('Mandiri')) bank = 'Mandiri';
    else if (paymentMethod.includes('BNI')) bank = 'BNI';
    else if (paymentMethod.includes('BRI')) bank = 'BRI';
    else if (paymentMethod.includes('Permata')) bank = 'Permata';
  }

  if (!vaNumber) {
    const prefix = bank === 'BCA' ? '88012' : bank === 'Mandiri' ? '89508' : '82719';
    vaNumber = `${prefix}${Math.floor(1000000000 + Math.random() * 9000000000)}`;
  }

  let status = (row.status || 'pending').toString().toLowerCase();
  if (status === 'menunggu_pembayaran' || status === 'pending') status = 'pending';
  else if (status === 'terbayar' || status === 'paid') status = 'paid';
  else if (status === 'dikirim' || status === 'shipped') status = 'shipped';
  else if (status === 'selesai' || status === 'completed') status = 'completed';
  else if (status === 'dibatalkan' || status === 'cancelled') status = 'cancelled';

  const createdAt = row.created_at || row.createdAt || new Date().toISOString();
  const paymentTimer = row.payment_timer || row.paymentTimer || new Date(new Date(createdAt).getTime() + 24 * 60 * 60 * 1000).toISOString();

  return {
    id: row.id,
    userId: row.user_id || row.userId,
    customerName: name,
    customerPhone: phone,
    customerAddress: address,
    buyerName: name,
    buyerEmail: row.buyer_email || row.buyerEmail || 'pembeli@dayat.com',
    buyerPhone: phone,
    buyerAddress: address,
    paymentMethod: `${bank} Virtual Account (${vaNumber})`,
    bank,
    vaNumber,
    status,
    totalAmount: Number(row.total_amount || row.totalAmount || 0),
    items,
    createdAt,
    paymentTimer,
  };
};

// GET / or /api/orders
addGet('/', async (_req: any, res: any) => {
  try {
    if (canUseDb() && supabase) {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (data) {
          const orders = data.map(mapOrderRow);
          return res.json(orders);
        }
      } catch (dbErr) {
        console.warn('Supabase error fetching orders, falling back to memory store:', dbErr);
      }
    }

    return res.json(memoryOrders.map(mapOrderRow));
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({ error: 'Gagal mengambil data pesanan.' });
  }
});

// POST / or /api/orders (Buyers submit order)
addPost('/', async (req: any, res: any) => {
  try {
    const {
      id,
      userId,
      buyerName,
      buyerEmail,
      buyerPhone,
      buyerAddress,
      customerName,
      customerPhone,
      customerAddress,
      bank,
      vaNumber,
      paymentMethod,
      totalAmount,
      status,
      items,
      paymentTimer,
    } = req.body;

    const orderId = id || 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const name = buyerName || customerName || 'Pembeli';
    const phone = buyerPhone || customerPhone || '081234567890';
    const address = buyerAddress || customerAddress || 'Jl. Racing No. 88';
    const selectedBank = bank || 'BCA';
    const prefixes: Record<string, string> = { BCA: '88012', Mandiri: '89508', BNI: '82719', BRI: '80777', Permata: '86255' };
    const finalVa = vaNumber || `${prefixes[selectedBank] || '88012'}${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    const finalMethod = paymentMethod || `${selectedBank} Virtual Account (${finalVa})`;
    const orderStatus = status || 'pending';
    const createdAt = new Date().toISOString();
    const timer = paymentTimer || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    if (canUseDb() && supabase) {
      try {
        const { data: row, error } = await supabase
          .from('orders')
          .insert([
            {
              id: orderId,
              user_id: userId || null,
              customer_name: name,
              customer_phone: phone,
              customer_address: address,
              payment_method: finalMethod,
              status: orderStatus,
              total_amount: totalAmount,
              items: items || [],
            },
          ])
          .select()
          .single();

        if (error) {
          throw error;
        }

        // Deduct stock for items ordered
        if (Array.isArray(items)) {
          for (const item of items) {
            const pId = item.product?.id || item.productId;
            if (pId) {
              const { data: pData } = await supabase.from('products').select('stock').eq('id', pId).single();
              if (pData) {
                const newStock = Math.max(0, (pData.stock || 0) - (item.quantity || 1));
                await supabase.from('products').update({ stock: newStock }).eq('id', pId);
              }
            }
          }
        }

        if (row) {
          const created = mapOrderRow({
            ...row,
            buyer_name: name,
            buyer_email: buyerEmail,
            buyer_phone: phone,
            buyer_address: address,
            bank: selectedBank,
            va_number: finalVa,
            payment_timer: timer,
          });

          return res.json(created);
        }
      } catch (dbErr) {
        console.warn('Supabase error creating order, falling back to memory:', dbErr);
      }
    }

    // Memory fallback for orders
    if (Array.isArray(items)) {
      for (const item of items) {
        const pId = item.product?.id || item.productId;
        if (pId) {
          const p = memoryProducts.find((mp) => mp.id === pId);
          if (p) {
            p.stock = Math.max(0, p.stock - (item.quantity || 1));
          }
        }
      }
    }

    const newOrder = {
      id: orderId,
      userId: userId || null,
      buyerName: name,
      buyerEmail: buyerEmail || 'pembeli@dayat.com',
      buyerPhone: phone,
      buyerAddress: address,
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      paymentMethod: finalMethod,
      bank: selectedBank,
      vaNumber: finalVa,
      status: orderStatus,
      totalAmount,
      items: items || [],
      createdAt,
      paymentTimer: timer,
    };

    memoryOrders.unshift(newOrder);
    return res.json(mapOrderRow(newOrder));
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ error: 'Gagal membuat pesanan.' });
  }
});

// PUT /:id/pay or /api/orders/:id/pay
addPut('/:id/pay', async (req: any, res: any) => {
  try {
    const { id } = req.params;

    if (canUseDb() && supabase) {
      try {
        const { data, error } = await supabase
          .from('orders')
          .update({ status: 'paid' })
          .eq('id', id)
          .select()
          .single();

        if (error) {
          throw error;
        }

        if (data) {
          return res.json({ success: true, message: 'Pembayaran berhasil dikonfirmasi!' });
        }
      } catch (dbErr) {
        console.warn('Supabase error updating payment status, using memory fallback:', dbErr);
      }
    }

    const order = memoryOrders.find((o) => o.id === id);
    if (order) {
      order.status = 'paid';
      return res.json({ success: true, message: 'Pembayaran berhasil dikonfirmasi!' });
    }

    return res.status(404).json({ error: 'Pesanan tidak ditemukan.' });
  } catch (error) {
    return res.status(500).json({ error: 'Gagal memperbarui status pembayaran.' });
  }
});

// PUT /:id/status or /api/orders/:id/status (Admin Only)
addPut('/:id/status', verifyAdmin, async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (canUseDb() && supabase) {
      try {
        const { data, error } = await supabase
          .from('orders')
          .update({ status })
          .eq('id', id)
          .select()
          .single();

        if (error) {
          throw error;
        }

        if (data) {
          return res.json({ success: true, order: mapOrderRow(data) });
        }
      } catch (dbErr) {
        console.warn('Supabase error updating order status, using memory fallback:', dbErr);
      }
    }

    const order = memoryOrders.find((o) => o.id === id);
    if (order) {
      order.status = status;
      return res.json({ success: true, order: mapOrderRow(order) });
    }

    return res.status(404).json({ error: 'Pesanan tidak ditemukan.' });
  } catch (error) {
    return res.status(500).json({ error: 'Gagal mengupdate status pesanan.' });
  }
});

export default router;

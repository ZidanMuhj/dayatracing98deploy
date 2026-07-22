import { Product, Order } from './types';
import { INITIAL_PRODUCTS } from './data/initialProducts';

// Format number to Rupiah (IDR) currency
export const safeFetchJson = async (url: string, options?: RequestInit) => {
  const res = await fetch(url, options);
  const contentType = res.headers.get('content-type') || '';
  
  if (!contentType.includes('application/json')) {
    const text = await res.text();
    throw new Error(
      `Endpoint (${url}) mengembalikan respons non-JSON (${res.status}). Jika menggunakan Vercel, pastikan file vercel.json & Vercel Serverless Function telah dikonfigurasi.`
    );
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Request gagal dengan status ${res.status}`);
  }
  return data;
};

export const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Generate an elegant 16-digit Virtual Account number
export const generateVANumber = (bankCode: string): string => {
  const prefixes: Record<string, string> = {
    'BCA': '88012',
    'Mandiri': '89508',
    'BNI': '82719',
    'BRI': '80777',
    'Permata': '86255',
  };
  const prefix = prefixes[bankCode] || '80000';
  const randomSuffix = Math.floor(1000000000 + Math.random() * 9000000000).toString();
  return `${prefix}${randomSuffix}`;
};

// LocalStorage helpers
export const loadProducts = (): Product[] => {
  if (typeof window === 'undefined') return INITIAL_PRODUCTS;
  const stored = localStorage.getItem('dayat_racing_products');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing stored products, resetting...', e);
    }
  }
  // Initialize with initial products if empty
  localStorage.setItem('dayat_racing_products', JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
};

export const saveProducts = (products: Product[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('dayat_racing_products', JSON.stringify(products));
  }
};

export const loadOrders = (): Order[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('dayat_racing_orders');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed.map(normalizeOrder);
      }
    } catch (e) {
      console.error('Error parsing stored orders', e);
    }
  }
  return [];
};

export const normalizeOrder = (raw: any): Order => {
  if (!raw) {
    return {
      id: `ORD-${Date.now()}`,
      buyerName: 'Pembeli',
      buyerEmail: 'pembeli@dayat.com',
      buyerPhone: '081234567890',
      buyerAddress: 'Jl. Racing No. 88',
      customerName: 'Pembeli',
      customerPhone: '081234567890',
      customerAddress: 'Jl. Racing No. 88',
      items: [],
      totalAmount: 0,
      bank: 'BCA',
      vaNumber: '8801212345678901',
      paymentMethod: 'BCA Virtual Account (8801212345678901)',
      status: 'pending',
      createdAt: new Date().toISOString(),
      paymentTimer: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    };
  }

  let items = raw.items || [];
  if (typeof items === 'string') {
    try {
      items = JSON.parse(items);
    } catch (e) {
      items = [];
    }
  }

  const buyerName = raw.buyerName || raw.customerName || raw.customer_name || 'Pembeli';
  const buyerEmail = raw.buyerEmail || raw.customerEmail || raw.customer_email || 'pembeli@dayat.com';
  const buyerPhone = raw.buyerPhone || raw.customerPhone || raw.customer_phone || '081234567890';
  const buyerAddress = raw.buyerAddress || raw.customerAddress || raw.customer_address || 'Jl. Racing No. 88';

  const paymentMethod = raw.paymentMethod || raw.payment_method || '';
  let bank = raw.bank || 'BCA';
  let vaNumber = raw.vaNumber || raw.va_number || '';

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
    vaNumber = generateVANumber(bank);
  }

  let status: any = 'pending';
  const rawStatus = (raw.status || '').toString().toLowerCase();
  if (rawStatus === 'pending' || rawStatus === 'menunggu_pembayaran' || rawStatus === 'menunggu') {
    status = 'pending';
  } else if (rawStatus === 'paid' || rawStatus === 'terbayar' || rawStatus === 'lunas') {
    status = 'paid';
  } else if (rawStatus === 'shipped' || rawStatus === 'dikirim') {
    status = 'shipped';
  } else if (rawStatus === 'completed' || rawStatus === 'selesai') {
    status = 'completed';
  } else if (rawStatus === 'cancelled' || rawStatus === 'dibatalkan') {
    status = 'cancelled';
  }

  const createdAt = raw.createdAt || raw.created_at || new Date().toISOString();
  const paymentTimer =
    raw.paymentTimer ||
    raw.payment_timer ||
    new Date(new Date(createdAt).getTime() + 24 * 60 * 60 * 1000).toISOString();

  return {
    id: raw.id || `ORD-${Date.now()}`,
    userId: raw.userId || raw.user_id,
    buyerName,
    buyerEmail,
    buyerPhone,
    buyerAddress,
    customerName: buyerName,
    customerPhone: buyerPhone,
    customerAddress: buyerAddress,
    items,
    totalAmount: Number(raw.totalAmount || raw.total_amount || 0),
    bank,
    vaNumber,
    paymentMethod: `${bank} Virtual Account (${vaNumber})`,
    status,
    createdAt,
    paymentTimer,
  };
};

export const saveOrders = (orders: Order[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('dayat_racing_orders', JSON.stringify(orders));
  }
};

import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { hasDbConfig } from '../src/db/index';
import { initDatabase } from '../src/db/init';
import { INITIAL_PRODUCTS } from '../src/data/initialProducts';

export const JWT_SECRET = process.env.JWT_SECRET || 'dayat_racing_secret_key_2026';

export let isDbConnected = false;
export let dbInitialized = false;
let initPromise: Promise<void> | null = null;

// In-memory fallback state
export let memoryUsers: any[] = [];
export let memoryProducts: any[] = [...INITIAL_PRODUCTS];
export let memoryOrders: any[] = [];

export function setMemoryProducts(products: any[]) {
  memoryProducts = products;
}

export function setMemoryOrders(orders: any[]) {
  memoryOrders = orders;
}

export async function setupMemoryUsers() {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const buyerPassword = await bcrypt.hash('buyer123', 10);
  memoryUsers = [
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
  ];
}

export async function ensureDbInit() {
  if (dbInitialized) return;
  if (!initPromise) {
    initPromise = (async () => {
      await setupMemoryUsers();
      try {
        isDbConnected = await initDatabase();
      } catch (err) {
        console.warn('Failed to initialize database, defaulting to in-memory mode:', err);
        isDbConnected = false;
      }
      dbInitialized = true;
    })();
  }
  await initPromise;
}

export function canUseDb(): boolean {
  return hasDbConfig && isDbConnected;
}

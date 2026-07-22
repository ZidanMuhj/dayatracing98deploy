import { pgTable, text, integer, boolean, timestamp, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  role: text('role').notNull().default('buyer'), // 'buyer' | 'admin'
  phone: text('phone'),
  address: text('address'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  price: integer('price').notNull(),
  stock: integer('stock').notNull(),
  description: text('description').notNull(),
  imageUrl: text('image_url').notNull(),
  specifications: jsonb('specifications').notNull().default([]),
  isOriginal: boolean('is_original').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const orders = pgTable('orders', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  customerAddress: text('customer_address').notNull(),
  paymentMethod: text('payment_method').notNull(),
  status: text('status').notNull().default('menunggu_pembayaran'),
  totalAmount: integer('total_amount').notNull(),
  items: jsonb('items').notNull().default([]),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

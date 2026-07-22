-- ===================================================
-- SKRIP SQL LENGKAP UNTUK SUPABASE (DAYAT RACING STORE)
-- ===================================================
-- Jalankan skrip ini di: Supabase Dashboard -> SQL Editor -> New Query

-- 1. BERSIHKAN TABEL LAMA (Opsional / Bila Ingin Reset)
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. BUAT TABEL USERS (Pengguna / Akun)
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'buyer', -- 'buyer' atau 'admin'
    phone TEXT DEFAULT '',
    address TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. BUAT TABEL PRODUCTS (Katalog Suku Cadang)
CREATE TABLE products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price BIGINT NOT NULL,
    stock INT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    specifications JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_original BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. BUAT TABEL ORDERS (Pesanan & Transaksi)
CREATE TABLE orders (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_address TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'paid', 'shipped', 'completed', 'cancelled'
    total_amount BIGINT NOT NULL,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. MATIKAN ROW LEVEL SECURITY (RLS) ATAU BERIKAN HAK AKSES UNTUK API ANON/AUTHENTICATED
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;

GRANT ALL ON TABLE users TO anon, authenticated, postgres, service_role;
GRANT ALL ON TABLE products TO anon, authenticated, postgres, service_role;
GRANT ALL ON TABLE orders TO anon, authenticated, postgres, service_role;

-- 6. INITIAL SEED DATA (AKUN ADMIN & BUYER DEFAULT)
-- Password default:
-- admin@dayat.com -> admin123
-- buyer@dayat.com -> buyer123
INSERT INTO users (id, email, password, name, role, phone, address)
VALUES 
  ('usr_admin', 'admin@dayat.com', '$2b$10$WqZtaEjQ/BC80QWJYERGeOSEoLkalAqeOGBeo0ByNo9z/3F.zGVGy', 'Dayat (Admin)', 'admin', '08123456789', 'Sirkuit Sentul, Bogor'),
  ('usr_buyer', 'buyer@dayat.com', '$2b$10$mcg.3UE9ueZHlZTXb5CzA.YbNNesNZMpexEVM3y9jTp5.kXoNvxSi', 'Rider Indonesia', 'buyer', '08987654321', 'Jl. Racing No. 88, Jakarta')
ON CONFLICT (id) DO NOTHING;

-- 7. INITIAL SEED DATA (PRODUK AWAL)
INSERT INTO products (id, name, category, price, stock, description, image_url, specifications, is_original)
VALUES
  (
    'prod_1',
    'Knalpot Racing R9 H2 Carbon Original Series',
    'Knalpot',
    2850000,
    15,
    'Knalpot racing premium berbahan full carbon dengan header stainless steel 304 anti karat. Meningkatkan akselerasi dan suara ngebas bulat mantap.',
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80',
    '["Bahan: Full Stainless 304 & Carbon Fiber", "Suara: Bass Bulat Padat", "DB Killer Include", "Plug & Play Ninja 250 / CBR250RR / R25"]'::jsonb,
    true
  ),
  (
    'prod_2',
    'Master Rem Brembo RCS 19 Corsa Corta Original',
    'Pengereman',
    4200000,
    8,
    'Master rem pengereman balap profesional dengan 3 mode pengoperasian (Normal, Sport, Race). Daya pengereman presisi tinggi untuk sirkuit dan harian.',
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80',
    '["Piston Size: 19mm", "Material: Forged Aluminum Alloy", "Fitur: 3 Adjustment Modes (N/S/R)", "Original Made in Italy"]'::jsonb,
    true
  ),
  (
    'prod_3',
    'Velg Racing RCB SP522 Gold Matte Ring 17',
    'Velg & Ban',
    1950000,
    12,
    'Velg racing palang 5 berbahan aluminium alloy berkekuatan tinggi, sangat ringan dan menambah kestabilan motor saat tikungan tajam.',
    'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&q=80',
    '["Ukuran: Depan 1.60 / Belakang 1.85 Ring 17", "Warna: Gold Matte", "Bobot: Super Light Aluminum Alloy", "Presisi TinggiSNI Standard"]'::jsonb,
    true
  ),
  (
    'prod_4',
    'Monoshock Ohlins YA419 Adjustable Racing',
    'Suspensi',
    6750000,
    5,
    'Shockbreaker belakang tabung terpisah dengan pengaturan Rebound dan Preload lengkap. Redaman sempurna untuk cornering maksimal.',
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80',
    '["Teknologi: STX 46 Mono", "Fitur: Rebound, Compression & Preload Adjuster", "Garansi Resmi Ohlins Indonesia 3 Tahun", "Warna: Signature Ohlins Yellow"]'::jsonb,
    true
  ),
  (
    'prod_5',
    'Karburator Keihin Sudco FCR 35mm Original USA',
    'Mesin',
    5400000,
    6,
    'Karburator tipe flat slide legendaris Keihin FCR Sudco. Respon gas sangat spontan dan pasokan bahan bakar optimal di putaran atas.',
    'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80',
    '["Venturi Size: 35mm Flat-CR", "Settingan: Sudco Spec USA", "Main Jet & Pilot Jet Include", "Cocok untuk Bore-Up & Drag Race"]'::jsonb,
    true
  ),
  (
    'prod_6',
    'Rantai & Gir Set SSS 415 Gold Racing Heavy Duty',
    'Aksesoris',
    650000,
    25,
    'Set rantai dan gir tipis 415 berbalut warna emas yang tajam. Minim gesekan, bobot ringan, dan meningkatkan transfer tenaga ke roda belakang.',
    'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&q=80',
    '["Ukuran: Rantai 415-130L Gold", "Gir Depan: 14T Hardened Steel", "Gir Belakang: 40T Duralumin Alloy Gold", "Tahan Gesekan Putaran Tinggi"]'::jsonb,
    true
  )
ON CONFLICT (id) DO NOTHING;

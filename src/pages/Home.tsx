import { motion } from 'motion/react';
import { Flame, ArrowRight, Star, Settings, Award, ShieldAlert, BadgePercent } from 'lucide-react';
import { Product, ActiveRoute } from '../types';
import { formatRupiah } from '../utils';

interface HomeProps {
  products: Product[];
  setActiveRoute: (route: ActiveRoute) => void;
  addToCart: (product: Product) => void;
  setCategoryFilter: (category: string) => void;
}

export default function Home({
  products,
  setActiveRoute,
  addToCart,
  setCategoryFilter,
}: HomeProps) {
  // Get featured products (e.g. products marked isFeatured, or the first 4 products)
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  const categories = [
    { name: 'Knalpot', count: products.filter(p => p.category === 'Knalpot').length, icon: '💨', desc: 'Titanium & Carbon Exhaust' },
    { name: 'Suspensi', count: products.filter(p => p.category === 'Suspensi').length, icon: '🌀', desc: 'Ohlins & Racing Absorber' },
    { name: 'Pengereman', count: products.filter(p => p.category === 'Pengereman').length, icon: '🛑', desc: 'Brembo Master & Caliper' },
    { name: 'Mesin', count: products.filter(p => p.category === 'Mesin').length, icon: '⚙️', desc: 'Karburator & Forged Piston' },
    { name: 'Kelistrikan', count: products.filter(p => p.category === 'Kelistrikan').length, icon: '⚡', desc: 'ECU Balap & Busi Iridium' },
    { name: 'Aksesoris', count: products.filter(p => p.category === 'Aksesoris').length, icon: '🏎️', desc: 'Velg Ringan & Rantai Gold' },
  ];

  const handleCategoryClick = (categoryName: string) => {
    setCategoryFilter(categoryName);
    setActiveRoute({ name: 'catalog' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="relative bg-neutral-950 text-white overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-radial from-neutral-800/80 to-neutral-950"></div>
          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1200"
            alt="Racing Engine Background"
            className="w-full h-full object-cover filter grayscale contrast-125"
          />
        </div>

        {/* Diagonal accents */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-yellow-500/10 to-transparent skew-x-12 z-0"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="lg:w-2/3">
            {/* Live Racing Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-neutral-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-6 animate-pulse">
              <Flame className="w-4 h-4 fill-neutral-950" />
              <span>Suku Cadang Level Sirkuit Balap</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-none uppercase text-white">
              DONGKRAK PERFORMA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFEA93] to-[#FBC02D]">
                MAKSIMAL KENDARAAN
              </span>{' '}
              ANDA!
            </h1>
            
            <p className="mt-6 text-lg text-neutral-300 font-medium max-w-xl leading-relaxed">
              Selamat datang di <strong className="text-white">Dayat Racing</strong>. Kami menyediakan suku cadang mesin, pengereman, suspensi, dan aksesoris balap kelas dunia, 100% Original bersertifikasi balap sirkuit.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveRoute({ name: 'catalog' })}
                className="bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-extrabold px-8 py-4 rounded-xl shadow-xl shadow-yellow-500/10 hover:shadow-yellow-500/20 hover:scale-105 transition-all uppercase tracking-wider text-sm flex items-center justify-center space-x-2"
                id="hero-cta-catalog"
              >
                <span>Jelajahi Katalog Suku Cadang</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveRoute({ name: 'tracking' })}
                className="bg-neutral-900 border border-neutral-800 text-white font-bold px-8 py-4 rounded-xl hover:bg-neutral-800 transition-colors uppercase tracking-wider text-sm flex items-center justify-center"
              >
                Lacak Pesanan Saya
              </button>
            </div>
          </div>
        </div>

        {/* Checkered flag strip bottom banner */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-yellow-400 via-neutral-950 to-yellow-500"></div>
      </section>

      {/* Categories Grid Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FBC02D]">Suku Cadang Berkualitas</span>
          <h2 className="text-3xl font-black tracking-tight text-neutral-950 uppercase mt-1">BELANJA BERDASARKAN KATEGORI</h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleCategoryClick(cat.name)}
              className="bg-white rounded-2xl border border-black/10 p-6 text-center cursor-pointer hover:border-black hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group shadow-md"
            >
              <div className="text-4xl mb-4 transform group-hover:scale-125 transition-transform duration-300">{cat.icon}</div>
              <h3 className="font-extrabold text-neutral-900 text-base uppercase tracking-tight group-hover:text-yellow-600 transition-colors">{cat.name}</h3>
              <p className="text-[11px] text-neutral-400 mt-1">{cat.desc}</p>
              <span className="inline-block mt-3 bg-neutral-100 text-neutral-700 text-xs font-bold px-2.5 py-0.5 rounded-full group-hover:bg-yellow-100 group-hover:text-yellow-900 transition-all">
                {cat.count} Suku Cadang
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promo Banner / Featured Showcase */}
      <section className="bg-neutral-950 text-white py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="mb-8 md:mb-0 max-w-xl">
            <div className="inline-flex items-center space-x-1.5 bg-yellow-400 text-neutral-950 px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider mb-4">
              <BadgePercent className="w-3.5 h-3.5 mr-1" />
              <span>PROMO BALAP BULAN INI</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase leading-none">
              DISKON SPESIAL HINGGA <span className="text-yellow-400">15%</span> UNTUK BRAND <span className="text-yellow-400">BREMBO & OHLINS</span>
            </h3>
            <p className="text-neutral-300 text-sm mt-3">
              Dapatkan produk pengereman Brembo original dan peredam kejut Ohlins asli dengan harga promo khusus member Dayat Racing. Konsultasikan pemasangan presisi langsung dengan teknisi kami.
            </p>
          </div>
          <button
            onClick={() => setActiveRoute({ name: 'catalog' })}
            className="bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-black px-8 py-3.5 rounded-xl hover:scale-105 transition-all text-sm uppercase tracking-wide flex items-center space-x-2 shrink-0"
          >
            <span>Klaim Promo Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Featured Bestsellers Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FBC02D]">Suku Cadang Paling Dicari</span>
            <h2 className="text-3xl font-black tracking-tight text-neutral-950 uppercase mt-1">PRODUK UNGGULAN TERLARIS</h2>
            <div className="w-12 h-1 bg-yellow-500 mt-3 rounded-full"></div>
          </div>
          <button
            onClick={() => setActiveRoute({ name: 'catalog' })}
            className="text-yellow-600 hover:text-yellow-700 font-extrabold text-sm uppercase tracking-wide flex items-center space-x-1.5 mt-4 sm:mt-0"
          >
            <span>Lihat Semua Suku Cadang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {featuredProducts.map((prod) => (
            <motion.div
              key={prod.id}
              variants={itemVariants}
              className="bg-white rounded-3xl overflow-hidden border border-black/10 shadow-md hover:shadow-xl hover:border-black/30 transition-all duration-300 flex flex-col group"
            >
              {/* Product Image Wrapper */}
              <div className="relative aspect-video w-full bg-neutral-100 overflow-hidden cursor-pointer"
                   onClick={() => setActiveRoute({ name: 'product-detail', productId: prod.id })}>
                <img
                  src={prod.imageUrl}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-neutral-950/80 text-white backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-yellow-500/20">
                  {prod.category}
                </span>
                
                {/* Out of Stock overlay if zero stock */}
                {prod.stock === 0 && (
                  <div className="absolute inset-0 bg-neutral-950/70 flex items-center justify-center backdrop-blur-sm">
                    <span className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-widest">
                      Habis Terjual
                    </span>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="p-6 flex flex-col flex-1">
                {/* Rating */}
                <div className="flex items-center space-x-1 text-yellow-500 mb-2">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-bold text-neutral-800">{prod.rating.toFixed(1)}</span>
                  <span className="text-neutral-400 text-[10px]">({prod.reviewsCount} Ulasan)</span>
                </div>

                {/* Name */}
                <h3 
                  onClick={() => setActiveRoute({ name: 'product-detail', productId: prod.id })}
                  className="font-extrabold text-neutral-900 text-base leading-snug uppercase tracking-tight line-clamp-2 hover:text-yellow-600 cursor-pointer transition-colors flex-1"
                >
                  {prod.name}
                </h3>

                {/* Price & Stock */}
                <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Harga Resmi</p>
                    <p className="text-lg font-black text-neutral-950">{formatRupiah(prod.price)}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      prod.stock > 3 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : prod.stock > 0 
                        ? 'bg-amber-50 text-amber-700 animate-pulse' 
                        : 'bg-red-50 text-red-700'
                    }`}>
                      {prod.stock > 0 ? `Stok: ${prod.stock}` : 'Habis'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 grid grid-cols-5 gap-2">
                  <button
                    onClick={() => setActiveRoute({ name: 'product-detail', productId: prod.id })}
                    className="col-span-2 bg-neutral-100 text-neutral-800 font-bold text-xs py-3 px-2 rounded-xl hover:bg-neutral-200 transition-colors text-center uppercase tracking-wider"
                  >
                    Detail
                  </button>
                  <button
                    onClick={() => {
                      if (prod.stock > 0) addToCart(prod);
                    }}
                    disabled={prod.stock === 0}
                    className="col-span-3 bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] disabled:from-neutral-200 disabled:to-neutral-300 disabled:text-neutral-400 text-neutral-950 font-black text-xs py-3 px-2 rounded-xl hover:shadow-lg hover:shadow-yellow-500/10 transition-all uppercase tracking-wider"
                  >
                    + Keranjang
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Trust Badges / Mini-About Grid */}
      <section className="bg-black/5 py-16 border-t border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="bg-yellow-400 text-neutral-950 w-12 h-12 flex items-center justify-center rounded-2xl mx-auto mb-4 shadow-md font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-neutral-950 text-lg uppercase tracking-tight">Kualitas Terjamin</h3>
              <p className="text-neutral-500 text-sm mt-2">
                Setiap suku cadang yang kami jual melewati uji kelayakan presisi sebelum dipajang di katalog Dayat Racing.
              </p>
            </div>

            <div className="p-6">
              <div className="bg-yellow-400 text-neutral-950 w-12 h-12 flex items-center justify-center rounded-2xl mx-auto mb-4 shadow-md font-bold">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-neutral-950 text-lg uppercase tracking-tight">Dukungan Ahli</h3>
              <p className="text-neutral-500 text-sm mt-2">
                Ragu dengan kompatibilitas mesin Anda? Tim ahli mekanik balap kami siap memandu kecocokan suku cadang Anda.
              </p>
            </div>

            <div className="p-6">
              <div className="bg-yellow-400 text-neutral-950 w-12 h-12 flex items-center justify-center rounded-2xl mx-auto mb-4 shadow-md font-bold">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-neutral-950 text-lg uppercase tracking-tight">Transaksi 100% Aman</h3>
              <p className="text-neutral-500 text-sm mt-2">
                Checkout praktis menggunakan generator Virtual Account otomatis yang memverifikasi pembayaran Anda instan dalam 3 detik.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FBC02D]">Cerita Pelanggan</span>
          <h2 className="text-3xl font-black tracking-tight text-neutral-950 uppercase mt-1">TESTIMONI PEMBALAP & MEKANIK</h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-black/10 shadow-md relative">
            <span className="text-6xl text-[#FBC02D] font-serif absolute top-4 left-6 opacity-35 select-none">“</span>
            <div className="relative z-10">
              <p className="text-neutral-700 text-sm leading-relaxed italic mb-6">
                "Knalpot Austin Racing dan master rem Brembo RCS 19 yang saya beli di Dayat Racing benar-benar mendongkrak performa motor ZX25R saya untuk lintasan Sentul. Tenaga nambah drastis dan pengereman lap demi lap sangat konsisten. Pelayanan adminnya super ramah!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-black text-[#FBC02D] flex items-center justify-center font-black">
                  AR
                </div>
                <div>
                  <h4 className="font-black text-neutral-900 text-sm">Aditya Pratama</h4>
                  <p className="text-neutral-500 text-xs font-semibold">Pembalap Kelas Underbone 150cc / Sentul Rider</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-black/10 shadow-md relative">
            <span className="text-6xl text-[#FBC02D] font-serif absolute top-4 left-6 opacity-35 select-none">“</span>
            <div className="relative z-10">
              <p className="text-neutral-700 text-sm leading-relaxed italic mb-6">
                "Sebagai kepala mekanik di bengkel balap SpeedTek, kecocokan dan originalitas barang adalah harga mati. Dayat Racing selalu jadi andalan saya karena stok Ohlins dan karburator Keihin FCR mereka 100% asli original. Respon cepat, pengiriman hari yang sama!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-black text-[#FBC02D] flex items-center justify-center font-black">
                  WK
                </div>
                <div>
                  <h4 className="font-black text-neutral-900 text-sm">Wahyu Kurniadi</h4>
                  <p className="text-neutral-500 text-xs font-semibold">Kepala Mekanik SpeedTek Tuning Performance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

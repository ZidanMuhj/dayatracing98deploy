import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Heart, Share2, HelpCircle } from 'lucide-react';
import { Product, ActiveRoute } from '../types';
import { formatRupiah } from '../utils';

interface ProductDetailProps {
  productId: string;
  products: Product[];
  setActiveRoute: (route: ActiveRoute) => void;
  addToCart: (product: Product, quantity?: number) => void;
}

export default function ProductDetail({
  productId,
  products,
  setActiveRoute,
  addToCart,
}: ProductDetailProps) {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'desc' | 'warranty'>('specs');
  const [isFavorite, setIsFavorite] = useState(false);

  // Find the current product
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-neutral-900">Suku Cadang Tidak Ditemukan</h2>
        <p className="text-neutral-500 mt-2">Komponen yang Anda cari tidak ada di database kami atau telah dihapus oleh Admin.</p>
        <button
          onClick={() => setActiveRoute({ name: 'catalog' })}
          className="mt-6 bg-yellow-400 text-neutral-950 px-6 py-3 rounded-xl font-bold"
        >
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const incrementQty = () => {
    if (qty < product.stock) {
      setQty(qty + 1);
    }
  };

  const decrementQty = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  const handleAddToCartClick = () => {
    if (product.stock > 0) {
      addToCart(product, qty);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <button
          onClick={() => setActiveRoute({ name: 'catalog' })}
          className="flex items-center space-x-2 text-black hover:bg-black/5 font-extrabold text-xs uppercase tracking-wider mb-8 bg-white px-4 py-2 rounded-xl border border-black/10 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali Ke Katalog</span>
        </button>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white rounded-3xl border border-black/10 p-6 sm:p-10 shadow-lg">
          {/* Left Column: Image Section */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-video w-full rounded-2xl bg-neutral-100 overflow-hidden border border-neutral-200 shadow-inner">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-neutral-950 text-white font-black text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-yellow-500/20 shadow-md">
                {product.category}
              </span>

              {product.stock === 0 && (
                <div className="absolute inset-0 bg-neutral-950/70 flex items-center justify-center backdrop-blur-sm">
                  <span className="bg-red-600 text-white px-6 py-2 rounded-xl text-sm font-extrabold uppercase tracking-widest shadow-xl">
                    Stok Habis Terjual
                  </span>
                </div>
              )}
            </div>

            {/* Quick Info Badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/5 border border-black/10 p-4 rounded-2xl flex items-center space-x-3">
                <div className="bg-black text-[#FBC02D] p-2.5 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-neutral-900 uppercase">Garansi Keaslian</h4>
                  <p className="text-[10px] text-neutral-500 font-semibold">100% Original</p>
                </div>
              </div>

              <div className="bg-black/5 border border-black/10 p-4 rounded-2xl flex items-center space-x-3">
                <div className="bg-black text-[#FBC02D] p-2.5 rounded-lg">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-neutral-900 uppercase">Butuh Panduan?</h4>
                  <p className="text-[10px] text-neutral-500 font-semibold">Tanya Teknisi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Buying controls & detail description */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Product Title */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  {/* Reviews rating */}
                  <div className="flex items-center space-x-1.5 text-yellow-500">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) ? 'fill-current' : 'text-neutral-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-black text-neutral-800">{product.rating.toFixed(1)}</span>
                    <span className="text-neutral-400 text-[10px]">({product.reviewsCount} Ulasan)</span>
                  </div>

                  {/* Actions share / favorite */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isFavorite 
                          ? 'bg-red-50 border-red-200 text-red-500' 
                          : 'bg-white border-neutral-200 text-neutral-400 hover:text-neutral-600'
                      }`}
                      title="Simpan Ke Favorit"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      onClick={() => alert('Link produk berhasil disalin!')}
                      className="p-2 bg-white rounded-xl border border-neutral-200 text-neutral-400 hover:text-neutral-600 transition-colors"
                      title="Bagikan Produk"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase tracking-tight leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Price display & Stock details */}
              <div className="bg-black/5 p-6 rounded-2xl border border-black/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Harga Resmi</span>
                  <span className="text-3xl font-black text-neutral-950">{formatRupiah(product.price)}</span>
                </div>
                <div className="text-right">
                  <span className={`inline-block text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider ${
                    product.stock > 3 
                      ? 'bg-emerald-100 text-emerald-900' 
                      : product.stock > 0 
                      ? 'bg-amber-100 text-amber-900 animate-pulse' 
                      : 'bg-red-100 text-red-900'
                  }`}>
                    {product.stock > 0 ? `Stok Tersedia: ${product.stock} pcs` : 'Stok Kosong'}
                  </span>
                </div>
              </div>

              {/* Quantity selector & Add to cart button */}
              {product.stock > 0 ? (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  {/* Selector qty */}
                  <div className="flex items-center border border-neutral-200 bg-neutral-100 rounded-2xl h-14 overflow-hidden shrink-0">
                    <button
                      onClick={decrementQty}
                      className="w-12 h-full text-neutral-600 font-bold hover:bg-neutral-200 transition-colors text-lg"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-neutral-800 font-extrabold text-base">
                      {qty}
                    </span>
                    <button
                      onClick={incrementQty}
                      className="w-12 h-full text-neutral-600 font-bold hover:bg-neutral-200 transition-colors text-lg"
                    >
                      +
                    </button>
                  </div>

                  {/* Add To Cart CTA */}
                  <button
                    onClick={handleAddToCartClick}
                    className="flex-1 h-14 bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-black uppercase tracking-wider text-sm rounded-2xl hover:shadow-xl hover:shadow-yellow-500/10 transition-all flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Tambahkan ke Keranjang Belanja</span>
                  </button>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-100 text-red-800 p-4 rounded-xl text-center text-xs font-bold uppercase tracking-wider">
                  Suku cadang ini sedang habis terjual. Silakan hubungi admin untuk pemesanan khusus.
                </div>
              )}
            </div>

            {/* Tabbed Info section: Specs, Detail Description, Warranty info */}
            <div className="mt-8 border-t border-neutral-200 pt-8">
              {/* Tab headers */}
              <div className="flex border-b border-neutral-200 gap-6 text-sm mb-4">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-3 font-extrabold uppercase tracking-wider text-xs transition-colors relative ${
                    activeTab === 'specs' ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  Spesifikasi
                  {activeTab === 'specs' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"></span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('desc')}
                  className={`pb-3 font-extrabold uppercase tracking-wider text-xs transition-colors relative ${
                    activeTab === 'desc' ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  Deskripsi Barang
                  {activeTab === 'desc' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"></span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('warranty')}
                  className={`pb-3 font-extrabold uppercase tracking-wider text-xs transition-colors relative ${
                    activeTab === 'warranty' ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  Garansi & Kirim
                  {activeTab === 'warranty' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"></span>
                  )}
                </button>
              </div>

              {/* Tab contents */}
              <div className="text-sm leading-relaxed text-neutral-600 min-h-[140px]">
                {activeTab === 'specs' && (
                  <div className="border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse text-xs">
                      <tbody>
                        {Object.entries(product.specifications).map(([key, val], i) => (
                          <tr key={key} className={i % 2 === 0 ? 'bg-neutral-50' : 'bg-white'}>
                            <td className="p-3 font-extrabold text-neutral-800 uppercase tracking-tight border-r border-neutral-100 w-1/3">{key}</td>
                            <td className="p-3 text-neutral-600 font-medium">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'desc' && (
                  <p className="text-neutral-600 font-medium leading-relaxed">
                    {product.description}
                  </p>
                )}

                {activeTab === 'warranty' && (
                  <div className="space-y-3 text-xs font-semibold text-neutral-500">
                    <p className="flex items-start">
                      <span className="text-yellow-500 mr-2">✔</span>
                      <span><strong>Garansi Presisi Fitting:</strong> Jaminan tukar baru jika spare part mengalami ketidakcocokan dimensi saat dipasang oleh mekanik bersertifikat.</span>
                    </p>
                    <p className="flex items-start">
                      <span className="text-yellow-500 mr-2">✔</span>
                      <span><strong>Pengiriman Aman:</strong> Dikemas dengan Bubble Wrap berlapis ekstra tebal serta kotak kardus rigid ganda untuk mencegah benturan di perjalanan.</span>
                    </p>
                    <p className="flex items-start">
                      <span className="text-yellow-500 mr-2">✔</span>
                      <span><strong>Asuransi Kerusakan:</strong> Seluruh pengiriman Dayat Racing di-cover asuransi pengiriman penuh senilai barang.</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h3 className="text-lg font-black uppercase text-neutral-900 tracking-tight mb-6">
              SUKU CADANG {product.category.toUpperCase()} LAINNYA
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setQty(1);
                    setActiveRoute({ name: 'product-detail', productId: p.id });
                  }}
                  className="bg-white border border-black/10 p-4 rounded-2xl shadow-md hover:border-black transition-all cursor-pointer flex items-center space-x-4 group"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-16 h-16 object-cover rounded-xl shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div className="overflow-hidden">
                    <h4 className="font-extrabold text-neutral-900 text-xs uppercase tracking-tight truncate group-hover:text-yellow-600 transition-colors">
                      {p.name}
                    </h4>
                    <p className="font-black text-neutral-950 text-sm mt-1">{formatRupiah(p.price)}</p>
                    <div className="flex items-center space-x-1 text-yellow-500 text-[10px] mt-0.5 font-bold">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{p.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Star, SlidersHorizontal, RefreshCw, ShoppingCart, Info } from 'lucide-react';
import { Product, ActiveRoute } from '../types';
import { formatRupiah } from '../utils';

interface CatalogProps {
  products: Product[];
  setActiveRoute: (route: ActiveRoute) => void;
  addToCart: (product: Product) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
}

export default function Catalog({
  products,
  setActiveRoute,
  addToCart,
  categoryFilter,
  setCategoryFilter,
}: CatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(30000000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Semua', 'Mesin', 'Knalpot', 'Suspensi', 'Pengereman', 'Kelistrikan', 'Aksesoris'];

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('Semua');
    setMaxPrice(30000000);
    setSortBy('featured');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory =
          categoryFilter === 'Semua' || product.category === categoryFilter;
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPrice = product.price <= maxPrice;

        return matchesCategory && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'stock') return b.stock - a.stock;
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0); // Default: featured first
      });
  }, [products, categoryFilter, searchQuery, maxPrice, sortBy]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left">
          <span className="text-xs font-black uppercase tracking-widest text-[#FBC02D]">Dayat Racing Garage</span>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900 mt-1">
            KATALOG SUKU CADANG RACING
          </h1>
          <p className="text-neutral-500 text-sm mt-2 max-w-xl">
            Pilihlah suku cadang peningkat performa kendaraan Anda dari daftar komponen berspesifikasi sirkuit di bawah ini.
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="bg-white rounded-3xl border border-black/10 p-6 shadow-md mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="relative lg:col-span-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari knalpot, shockbreaker, piston, Brembo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-neutral-100 border-none focus:outline-none focus:ring-2 focus:ring-yellow-500 text-neutral-800 font-medium placeholder-neutral-400 text-sm transition-all"
                id="search-input"
              />
            </div>

            {/* Sort Selector */}
            <div className="lg:col-span-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-neutral-100 border-none rounded-2xl py-3.5 px-4 focus:ring-2 focus:ring-yellow-500 text-neutral-800 font-bold text-sm"
                id="sort-select"
              >
                <option value="featured">Urutkan: Unggulan</option>
                <option value="price-asc">Harga: Terendah ke Tertinggi</option>
                <option value="price-desc">Harga: Tertinggi ke Terendah</option>
                <option value="rating">Ulasan: Tertinggi</option>
                <option value="stock">Ketersediaan: Stok Terbanyak</option>
              </select>
            </div>

            {/* Toggle Filters Mobile & Desktop */}
            <div className="lg:col-span-2 flex space-x-2 w-full">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3.5 rounded-2xl font-black text-sm uppercase transition-all ${
                  showFilters 
                    ? 'bg-yellow-400 text-neutral-950' 
                    : 'bg-neutral-900 text-white hover:bg-neutral-800'
                }`}
                id="toggle-filters-btn"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filter</span>
              </button>

              <button
                onClick={handleResetFilters}
                className="p-3.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-2xl transition-colors"
                title="Reset Filters"
                id="reset-filters-btn"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Collapsible Advanced Filters Section */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 pt-6 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* Price Range Filter */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-neutral-500">Batas Harga Maksimal</h4>
                  <span className="font-black text-neutral-950 text-sm bg-yellow-100 text-yellow-900 px-3 py-1 rounded-full">
                    {formatRupiah(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min="200000"
                  max="30000000"
                  step="100000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />
                <div className="flex justify-between text-[11px] text-neutral-400 mt-2 font-bold">
                  <span>{formatRupiah(200000)}</span>
                  <span>{formatRupiah(15000000)}</span>
                  <span>{formatRupiah(30000000)}</span>
                </div>
              </div>

              {/* Counter status info */}
              <div className="flex flex-col justify-center bg-yellow-500/5 border border-yellow-500/10 rounded-2xl p-4">
                <div className="flex items-start space-x-3 text-yellow-800">
                  <Info className="w-5 h-5 shrink-0 text-yellow-600 mt-0.5" />
                  <div>
                    <h5 className="font-extrabold text-sm text-yellow-900">Hasil Pencarian</h5>
                    <p className="text-xs text-yellow-800 mt-1">
                      Menampilkan <strong className="text-neutral-950 font-black">{filteredProducts.length}</strong> suku cadang dari total <strong className="text-neutral-950 font-black">{products.length}</strong> produk di database kami.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Category Horizontal Filter Pills */}
        <div className="flex overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-none gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                categoryFilter === cat
                  ? 'bg-black text-[#FBC02D] border-black shadow-md'
                  : 'bg-white text-neutral-800 border-black/10 hover:border-black'
              }`}
            >
              {cat === 'Semua' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>

        {/* Empty State if no products found */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-neutral-200 p-12 text-center max-w-lg mx-auto">
            <span className="text-5xl block mb-4">🔍</span>
            <h3 className="text-lg font-extrabold text-neutral-900 uppercase">Suku Cadang Tidak Ditemukan</h3>
            <p className="text-neutral-500 text-sm mt-2 leading-relaxed">
              Kami tidak menemukan produk yang cocok dengan pencarian Anda. Coba ubah kata kunci atau setel ulang filter harga dan kategori Anda.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 bg-yellow-400 text-neutral-950 font-black text-xs uppercase px-6 py-3 rounded-xl hover:scale-105 transition-all"
            >
              Setel Ulang Filter
            </button>
          </div>
        ) : (
          /* Products Grid Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden border border-black/10 shadow-md hover:shadow-xl hover:border-black/30 transition-all duration-300 flex flex-col group"
              >
                {/* Image Section */}
                <div 
                  className="relative aspect-video w-full bg-neutral-100 overflow-hidden cursor-pointer"
                  onClick={() => setActiveRoute({ name: 'product-detail', productId: prod.id })}
                >
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-neutral-950/80 text-white backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-yellow-500/20">
                    {prod.category}
                  </span>
                  
                  {prod.stock === 0 && (
                    <div className="absolute inset-0 bg-neutral-950/70 flex items-center justify-center backdrop-blur-sm">
                      <span className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-widest">
                        Habis Terjual
                      </span>
                    </div>
                  )}
                </div>

                {/* Details Section */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Rating indicator */}
                  <div className="flex items-center space-x-1 text-yellow-500 mb-2">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-bold text-neutral-800">{prod.rating.toFixed(1)}</span>
                    <span className="text-neutral-400 text-[10px]">({prod.reviewsCount} Ulasan)</span>
                  </div>

                  {/* Product Title */}
                  <h3
                    onClick={() => setActiveRoute({ name: 'product-detail', productId: prod.id })}
                    className="font-extrabold text-neutral-900 text-sm leading-snug uppercase tracking-tight line-clamp-2 hover:text-yellow-600 cursor-pointer transition-colors flex-1"
                  >
                    {prod.name}
                  </h3>

                  {/* Specs summary - mini tag list */}
                  <div className="my-3 flex flex-wrap gap-1.5">
                    {Object.entries(prod.specifications).slice(0, 2).map(([key, value]) => (
                      <span key={key} className="bg-neutral-100 text-neutral-500 text-[10px] px-2 py-0.5 rounded-md truncate max-w-[120px]">
                        <strong>{key}:</strong> {value}
                      </span>
                    ))}
                  </div>

                  {/* Price & Stock info */}
                  <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Harga Resmi</p>
                      <p className="text-base font-black text-neutral-950">{formatRupiah(prod.price)}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        prod.stock > 3 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : prod.stock > 0 
                          ? 'bg-amber-50 text-amber-700' 
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {prod.stock > 0 ? `Stok: ${prod.stock}` : 'Habis'}
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-5 grid grid-cols-5 gap-2">
                    <button
                      onClick={() => setActiveRoute({ name: 'product-detail', productId: prod.id })}
                      className="col-span-2 bg-neutral-100 text-neutral-800 font-bold text-xs py-2.5 px-1 rounded-xl hover:bg-neutral-200 transition-colors text-center uppercase tracking-wider"
                    >
                      Detail
                    </button>
                    <button
                      onClick={() => {
                        if (prod.stock > 0) addToCart(prod);
                      }}
                      disabled={prod.stock === 0}
                      className="col-span-3 bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] disabled:from-neutral-200 disabled:to-neutral-300 disabled:text-neutral-400 text-neutral-950 font-black text-xs py-2.5 px-1 rounded-xl hover:shadow-lg hover:shadow-yellow-500/10 transition-all uppercase tracking-wider"
                    >
                      + Keranjang
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

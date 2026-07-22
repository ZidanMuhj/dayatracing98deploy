import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Edit, Trash2, CheckCircle, Package, Truck, X, DollarSign, 
  ShoppingBag, Layers, AlertTriangle, Eye, ArrowRight, Save, RotateCcw,
  Upload, FolderOpen, Image as ImageIcon
} from 'lucide-react';
import { Product, Order, OrderStatus, ActiveRoute } from '../types';
import { formatRupiah } from '../utils';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onResetProducts?: () => void;
  setActiveRoute: (route: ActiveRoute) => void;
}

export default function AdminDashboard({
  products,
  orders,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onResetProducts,
  setActiveRoute,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states for Add/Edit
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Mesin');
  const [formPrice, setFormPrice] = useState(0);
  const [formStock, setFormStock] = useState(0);
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formSpecs, setFormSpecs] = useState<Record<string, string>>({
    'Bahan': 'Premium Carbon Steel',
    'Berat': '1.0 kg',
    'Kompatibilitas': 'Universal',
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert('Ukuran berkas gambar terlalu besar. Maksimal 8MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setFormImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Calculate stats
  const totalRevenue = orders
    .filter(o => o.status === 'paid' || o.status === 'shipped' || o.status === 'completed')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const activeOrdersCount = orders.filter(o => o.status === 'pending' || o.status === 'paid' || o.status === 'shipped').length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('Mesin');
    setFormPrice(150000);
    setFormStock(10);
    setFormImageUrl('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600');
    setFormDesc('Suku cadang racing performa tinggi original dari Dayat Racing. Dibuat presisi dengan bahan terbaik untuk menjamin kepuasan berkendara.');
    setFormSpecs({
      'Bahan': 'Aluminium Alloys CNC',
      'Berat': '0.8 kg',
      'Kompatibilitas': 'Universal',
    });
    setShowForm(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(product.price);
    setFormStock(product.stock);
    setFormImageUrl(product.imageUrl);
    setFormDesc(product.description);
    setFormSpecs(product.specifications);
    setShowForm(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || formPrice <= 0 || formStock < 0) {
      alert('Mohon lengkapi seluruh data produk dengan benar.');
      return;
    }

    if (editingProduct) {
      onEditProduct({
        ...editingProduct,
        name: formName,
        category: formCategory,
        price: Number(formPrice),
        stock: Number(formStock),
        imageUrl: formImageUrl,
        description: formDesc,
        specifications: formSpecs,
      });
    } else {
      onAddProduct({
        name: formName,
        category: formCategory,
        price: Number(formPrice),
        stock: Number(formStock),
        imageUrl: formImageUrl,
        description: formDesc,
        specifications: formSpecs,
      });
    }
    setShowForm(false);
  };

  const handleSpecChange = (key: string, value: string) => {
    setFormSpecs({ ...formSpecs, [key]: value });
  };

  const getStatusBadge = (status: OrderStatus) => {
    const classes: Record<OrderStatus, string> = {
      pending: 'bg-amber-100 text-amber-800 border-amber-200',
      paid: 'bg-sky-100 text-sky-800 border-sky-200',
      shipped: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200',
    };

    const label: Record<OrderStatus, string> = {
      pending: 'Menunggu Bayar',
      paid: 'Dibayar (Kemas)',
      shipped: 'Dalam Pengiriman',
      completed: 'Selesai',
      cancelled: 'Dibatalkan',
    };

    return (
      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${classes[status]}`}>
        {label[status]}
      </span>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#FBC02D]">Sistem Administrasi</span>
            <h1 className="text-3xl font-black uppercase tracking-tight text-neutral-900 mt-1">PANEL CONTROL ADMIN</h1>
            <p className="text-neutral-500 text-sm mt-1">
              Selamat datang di Panel Kontrol Dayat Racing. Kelola barang dagangan dan proses transaksi pesanan pelanggan.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {onResetProducts && (
              <button
                onClick={onResetProducts}
                className="bg-white border border-black text-black font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-black/5 flex items-center justify-center space-x-2 cursor-pointer transition-all"
                title="Mengembalikan semua suku cadang ke data bawaan awal"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Data Bawaan</span>
              </button>
            )}

            <button
              onClick={handleOpenAdd}
              className="bg-neutral-950 text-white font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-neutral-800 flex items-center justify-center space-x-2 cursor-pointer transition-all"
              id="admin-add-product-btn"
            >
              <Plus className="w-4 h-4 text-[#FBC02D]" />
              <span>Tambah Suku Cadang</span>
            </button>
          </div>
        </div>

        {/* Dashboard Metrics Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-md flex items-center space-x-4">
            <div className="bg-yellow-400 text-neutral-950 p-3 rounded-2xl">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Omset Terpenuhi</p>
              <h3 className="text-lg font-black text-neutral-950">{formatRupiah(totalRevenue)}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-md flex items-center space-x-4">
            <div className="bg-yellow-400 text-neutral-950 p-3 rounded-2xl">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Pesanan Aktif</p>
              <h3 className="text-lg font-black text-neutral-950">{activeOrdersCount} Transaksi</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-md flex items-center space-x-4">
            <div className="bg-yellow-400 text-neutral-950 p-3 rounded-2xl">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Katalog Barang</p>
              <h3 className="text-lg font-black text-neutral-950">{products.length} Komponen</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-md flex items-center space-x-4">
            <div className="bg-red-100 text-red-600 p-3 rounded-2xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Stok Habis</p>
              <h3 className="text-lg font-black text-red-600">{outOfStockCount} Suku Cadang</h3>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Products / Orders) */}
        <div className="flex border-b border-black/10 mb-8 gap-6">
          <button
            onClick={() => setActiveTab('products')}
            className={`pb-4 font-black text-sm uppercase tracking-wider relative transition-colors ${
              activeTab === 'products' ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-600'
            }`}
            id="tab-products"
          >
            Suku Cadang ({products.length})
            {activeTab === 'products' && (
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500 rounded-full"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-4 font-black text-sm uppercase tracking-wider relative transition-colors ${
              activeTab === 'orders' ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-600'
            }`}
            id="tab-orders"
          >
            Pesanan Masuk ({orders.length})
            {activeTab === 'orders' && (
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500 rounded-full"></span>
            )}
          </button>
        </div>

        {/* Tab 1 Content: Manage Spare Parts */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl border border-black/10 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-950 text-white text-[10px] uppercase tracking-wider font-bold">
                    <th className="p-4 pl-6">Foto</th>
                    <th className="p-4">Kategori</th>
                    <th className="p-4">Nama Suku Cadang</th>
                    <th className="p-4">Harga Resmi</th>
                    <th className="p-4">Stok Toko</th>
                    <th className="p-4 text-center pr-6">Aksi Kelola</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-sm font-semibold text-neutral-700">
                  {products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="p-4 pl-6">
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          className="w-12 h-12 object-cover rounded-lg border border-neutral-100 shadow-sm"
                        />
                      </td>
                      <td className="p-4">
                        <span className="bg-neutral-100 text-neutral-500 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md">
                          {prod.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <p className="font-extrabold text-neutral-900 uppercase tracking-tight line-clamp-1 max-w-xs">{prod.name}</p>
                        <p className="text-[10px] text-neutral-400 font-bold mt-0.5">Rating: ⭐ {prod.rating.toFixed(1)} ({prod.reviewsCount} ulasan)</p>
                      </td>
                      <td className="p-4 text-neutral-950 font-black">{formatRupiah(prod.price)}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                          prod.stock > 3 
                            ? 'bg-emerald-50 text-emerald-700' 
                            : prod.stock > 0 
                            ? 'bg-amber-50 text-amber-700' 
                            : 'bg-red-50 text-red-700'
                        }`}>
                          {prod.stock} pcs
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => handleOpenEdit(prod)}
                            className="p-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-900 rounded-xl transition-all"
                            title="Edit Produk"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Yakin ingin menghapus ${prod.name} dari katalog?`)) {
                                onDeleteProduct(prod.id);
                              }
                            }}
                            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all"
                            title="Hapus Produk"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2 Content: Manage Orders */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-black/10 shadow-md overflow-hidden">
            {orders.length === 0 ? (
              <div className="p-12 text-center text-neutral-400 font-bold">
                <span className="text-4xl block mb-2">📁</span>
                Belum ada pesanan masuk dari pembeli.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-950 text-white text-[10px] uppercase tracking-wider font-bold">
                      <th className="p-4 pl-6">Order ID & Tanggal</th>
                      <th className="p-4">Pembeli & Kontak</th>
                      <th className="p-4">Detail Belanja</th>
                      <th className="p-4">Metode Bayar</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center pr-6">Tindakan Cepat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-sm font-semibold text-neutral-700">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="p-4 pl-6">
                          <span className="font-extrabold text-neutral-900 uppercase text-xs block">{ord.id}</span>
                          <span className="text-[10px] text-neutral-400 block mt-1">
                            {new Date(ord.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="font-extrabold text-neutral-900 uppercase tracking-tight">{ord.buyerName}</p>
                          <p className="text-[10px] text-neutral-400 block font-bold mt-0.5">{ord.buyerPhone}</p>
                          <p className="text-[10px] text-neutral-400 block font-bold">{ord.buyerEmail}</p>
                        </td>
                        <td className="p-4">
                          <div className="max-w-[200px] truncate" title={ord.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}>
                            {ord.items.map((it) => (
                              <span key={it.productId} className="block text-xs text-neutral-600 font-medium truncate">
                                • {it.name} <strong className="text-neutral-900">({it.quantity}x)</strong>
                              </span>
                            ))}
                          </div>
                          <span className="font-black text-neutral-950 text-xs block mt-1">Total: {formatRupiah(ord.totalAmount)}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-xs text-neutral-800 font-extrabold uppercase">{ord.bank} VA</span>
                          <span className="text-[10px] text-neutral-400 block tracking-wider font-bold mt-0.5">{ord.vaNumber}</span>
                        </td>
                        <td className="p-4">
                          {getStatusBadge(ord.status)}
                        </td>
                        <td className="p-4 pr-6 text-center">
                          {/* QUICK STATE CHANGES */}
                          <div className="flex flex-wrap items-center justify-center gap-1.5">
                            <button
                              onClick={() => setActiveRoute({ name: 'tracking', orderId: ord.id })}
                              className="p-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg transition-colors"
                              title="Tinjau Lacak"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>

                            {ord.status === 'pending' && (
                              <button
                                onClick={() => onUpdateOrderStatus(ord.id, 'paid')}
                                className="px-2.5 py-1 bg-sky-600 text-white font-bold text-[10px] rounded-lg uppercase tracking-wide hover:bg-sky-700 transition-colors"
                              >
                                Tandai Lunas
                              </button>
                            )}

                            {ord.status === 'paid' && (
                              <button
                                onClick={() => onUpdateOrderStatus(ord.id, 'shipped')}
                                className="px-2.5 py-1 bg-indigo-600 text-white font-bold text-[10px] rounded-lg uppercase tracking-wide hover:bg-indigo-700 transition-colors flex items-center space-x-1"
                              >
                                <Truck className="w-3 h-3 mr-0.5" />
                                <span>Kirim Barang</span>
                              </button>
                            )}

                            {ord.status === 'shipped' && (
                              <button
                                onClick={() => onUpdateOrderStatus(ord.id, 'completed')}
                                className="px-2.5 py-1 bg-emerald-600 text-white font-bold text-[10px] rounded-lg uppercase tracking-wide hover:bg-emerald-700 transition-colors flex items-center space-x-1"
                              >
                                <CheckCircle className="w-3 h-3 mr-0.5" />
                                <span>Selesaikan</span>
                              </button>
                            )}

                            {ord.status !== 'completed' && ord.status !== 'cancelled' && (
                              <button
                                onClick={() => {
                                  if (confirm('Batal order ini?')) {
                                    onUpdateOrderStatus(ord.id, 'cancelled');
                                  }
                                }}
                                className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                                title="Batalkan Pesanan"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Collapsible drawer form to Add / Edit product */}
        {showForm && (
          <div className="fixed inset-0 bg-neutral-950/60 z-50 flex items-center justify-end backdrop-blur-sm">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              className="bg-white w-full max-w-xl h-full shadow-2xl p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
            >
              {/* Form Title */}
              <div>
                <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-6">
                  <h3 className="text-lg font-black text-neutral-950 uppercase">
                    {editingProduct ? 'EDIT DATA SUKU CADANG' : 'TAMBAH SUKU CADANG BARU'}
                  </h3>
                  <button
                    onClick={() => setShowForm(false)}
                    className="p-1.5 hover:bg-neutral-100 text-neutral-400 hover:text-neutral-600 rounded-lg"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-semibold">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Nama Suku Cadang</label>
                    <input
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Contoh: Knalpot Racing Akrapovic ZX25R"
                      className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Kategori Suku Cadang</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      >
                        <option value="Mesin">Mesin</option>
                        <option value="Knalpot">Knalpot</option>
                        <option value="Suspensi">Suspensi</option>
                        <option value="Pengereman">Pengereman</option>
                        <option value="Kelistrikan">Kelistrikan</option>
                        <option value="Aksesoris">Aksesoris</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Stock Toko (Pcs)</label>
                      <input
                        type="number"
                        min="0"
                        value={formStock}
                        onChange={(e) => setFormStock(Number(e.target.value))}
                        className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>
                  </div>

                  {/* Price and Image Upload (File Manager + URL) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Harga Jual Resmi (IDR)</label>
                      <input
                        type="number"
                        min="1000"
                        value={formPrice}
                        onChange={(e) => setFormPrice(Number(e.target.value))}
                        className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">
                        Foto Produk (File Manager / Upload & URL)
                      </label>
                      
                      {/* File Manager Button */}
                      <div className="space-y-2">
                        <label className="flex items-center justify-center space-x-2 w-full bg-black text-[#FBC02D] hover:bg-neutral-800 font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer transition-all border border-black">
                          <FolderOpen className="w-4 h-4" />
                          <Upload className="w-3.5 h-3.5" />
                          <span>PILIH GAMBAR DARI FILE MANAGER</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>

                        {/* Optional Direct URL Input */}
                        <input
                          type="text"
                          value={formImageUrl}
                          onChange={(e) => setFormImageUrl(e.target.value)}
                          placeholder="Atau tempel URL gambar (https://...)"
                          className="w-full bg-neutral-100 border-none rounded-xl px-3 py-2 font-medium text-neutral-800 focus:ring-2 focus:ring-yellow-500 text-xs"
                        />
                      </div>

                      {/* Image Preview Thumbnail */}
                      {formImageUrl && (
                        <div className="mt-2 flex items-center space-x-3 bg-neutral-50 p-2 rounded-xl border border-neutral-200">
                          <img
                            src={formImageUrl}
                            alt="Preview"
                            className="w-12 h-12 object-cover rounded-lg border border-black/10 shrink-0"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                          <div className="text-[10px] overflow-hidden">
                            <span className="font-bold text-emerald-600 block">✓ Gambar Siap Digunakan</span>
                            <span className="text-neutral-400 truncate block max-w-[200px]">
                              {formImageUrl.startsWith('data:') ? 'Foto dari File Manager' : formImageUrl}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Deskripsi Lengkap Suku Cadang</label>
                    <textarea
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      rows={3}
                      className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>

                  {/* Spec Sheet form entries */}
                  <div className="bg-black/5 p-4 rounded-xl border border-black/10 space-y-2.5">
                    <h4 className="font-extrabold text-[10px] uppercase tracking-wider text-neutral-500">Lembar Spesifikasi</h4>
                    <div className="grid grid-cols-3 gap-2 items-center">
                      <span className="text-[10px] text-neutral-400 uppercase">Bahan</span>
                      <input
                        type="text"
                        value={formSpecs['Bahan'] || ''}
                        onChange={(e) => handleSpecChange('Bahan', e.target.value)}
                        className="col-span-2 bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 items-center">
                      <span className="text-[10px] text-neutral-400 uppercase">Berat</span>
                      <input
                        type="text"
                        value={formSpecs['Berat'] || ''}
                        onChange={(e) => handleSpecChange('Berat', e.target.value)}
                        className="col-span-2 bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 items-center">
                      <span className="text-[10px] text-neutral-400 uppercase">Kompatibel</span>
                      <input
                        type="text"
                        value={formSpecs['Kompatibilitas'] || ''}
                        onChange={(e) => handleSpecChange('Kompatibilitas', e.target.value)}
                        className="col-span-2 bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 font-bold"
                      />
                    </div>
                  </div>
                </form>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-neutral-100 pt-4 flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleFormSubmit}
                  className="flex-1 bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-lg hover:shadow-yellow-500/10 transition-all flex items-center justify-center space-x-1"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProduct ? 'Simpan Perubahan' : 'Terbitkan Suku Cadang'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

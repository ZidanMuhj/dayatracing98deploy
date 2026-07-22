import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Truck, CheckCircle, Package, Landmark, ArrowLeft, Clock, XCircle, AlertCircle } from 'lucide-react';
import { Order, ActiveRoute, OrderStatus } from '../types';
import { formatRupiah, normalizeOrder } from '../utils';

interface OrderTrackingProps {
  orderId?: string;
  orders: Order[];
  setActiveRoute: (route: ActiveRoute) => void;
}

export default function OrderTracking({
  orderId,
  orders,
  setActiveRoute,
}: OrderTrackingProps) {
  const [searchInput, setSearchInput] = useState(orderId || '');
  const [queriedId, setQueriedId] = useState(orderId || '');

  // Find and normalize order if searched/queried
  const rawOrder = orders.find((o) => o.id.toLowerCase() === queriedId.trim().toLowerCase());
  const order = rawOrder ? normalizeOrder(rawOrder) : null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQueriedId(searchInput);
  };

  const getStepStatus = (
    currentStatus: OrderStatus,
    step: 'created' | 'payment' | 'packing' | 'shipping' | 'completed'
  ) => {
    if (currentStatus === 'cancelled') return 'cancelled';

    const sequence: OrderStatus[] = ['pending', 'paid', 'shipped', 'completed'];
    const currentIndex = sequence.indexOf(currentStatus);

    if (step === 'created') return 'completed';
    
    if (step === 'payment') {
      return currentStatus === 'pending' ? 'active' : 'completed';
    }
    
    if (step === 'packing') {
      if (currentStatus === 'pending') return 'upcoming';
      if (currentStatus === 'paid') return 'active';
      return 'completed';
    }

    if (step === 'shipping') {
      if (currentStatus === 'pending' || currentStatus === 'paid') return 'upcoming';
      if (currentStatus === 'shipped') return 'active';
      return 'completed';
    }

    if (step === 'completed') {
      return currentStatus === 'completed' ? 'completed' : 'upcoming';
    }

    return 'upcoming';
  };

  const getTimelineIndicator = (stepStatus: 'completed' | 'active' | 'upcoming' | 'cancelled') => {
    if (stepStatus === 'completed') {
      return (
        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-emerald-500/10">
          ✓
        </div>
      );
    }
    if (stepStatus === 'active') {
      return (
        <div className="w-8 h-8 rounded-full bg-yellow-400 text-neutral-950 flex items-center justify-center font-bold text-xs animate-bounce shadow-lg shadow-yellow-400/20">
          ●
        </div>
      );
    }
    if (stepStatus === 'cancelled') {
      return (
        <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold text-xs shadow-lg">
          ✕
        </div>
      );
    }
    return (
      <div className="w-8 h-8 rounded-full bg-neutral-200 text-neutral-500 flex items-center justify-center font-bold text-xs">
        ○
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header navigation */}
        <div className="text-center mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#FBC02D]">Sistem Pelacakan Pengiriman</span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-neutral-900 mt-1">LACAK STATUS PESANAN</h1>
          <div className="w-12 h-1 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Search input field bar */}
        <div className="bg-white rounded-3xl border border-black/10 p-6 shadow-md mb-8">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Masukkan Nomor Order ID Anda (Contoh: ORD-171829...)"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-neutral-100 border-none focus:outline-none focus:ring-2 focus:ring-yellow-500 text-neutral-800 font-bold placeholder-neutral-400 text-sm transition-all"
                id="tracking-search-input"
              />
            </div>
            <button
              type="submit"
              className="bg-neutral-950 hover:bg-neutral-800 text-white font-black text-xs uppercase tracking-wider px-8 py-3.5 rounded-2xl transition-colors cursor-pointer"
              id="tracking-submit-btn"
            >
              Lacak
            </button>
          </form>
        </div>

        {/* Display Order Tracking Timeline if found */}
        {order ? (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-md">
              
              {/* Order quick overview summary */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-neutral-100 pb-5 mb-6 gap-3">
                <div>
                  <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Nomor Invoice</p>
                  <h3 className="font-black text-neutral-950 text-base sm:text-lg">{order.id}</h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Tanggal Transaksi</p>
                  <p className="font-extrabold text-neutral-800 text-sm">
                    {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB
                  </p>
                </div>
              </div>

              {/* Multi-step Visual Stepper Timeline */}
              <div className="py-6 border-b border-neutral-100 mb-6">
                <h4 className="font-black text-neutral-950 text-xs uppercase tracking-wider mb-8">Status Proses Pengiriman</h4>
                
                {order.status === 'cancelled' ? (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center space-x-3 text-red-800">
                    <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                    <div>
                      <h5 className="font-extrabold text-sm uppercase text-red-950">Pesanan Dibatalkan</h5>
                      <p className="text-xs mt-0.5">Pesanan ini telah dibatalkan oleh Admin atau dibiarkan kedaluwarsa tanpa pembayaran.</p>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    {/* Stepper bar connector line */}
                    <div className="absolute top-4 left-4 right-4 h-0.5 bg-neutral-200 -z-10 hidden md:block"></div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative z-10 text-center md:text-left">
                      
                      {/* Step 1: Created */}
                      <div className="flex md:flex-col items-center md:items-start space-x-4 md:space-x-0">
                        {getTimelineIndicator(getStepStatus(order.status, 'created'))}
                        <div className="md:mt-3 text-left">
                          <h5 className="font-black text-neutral-900 text-xs uppercase tracking-tight">Pesanan Dibuat</h5>
                          <p className="text-[10px] text-neutral-400 font-bold mt-0.5">Rincian invoice direkam</p>
                        </div>
                      </div>

                      {/* Step 2: Payment */}
                      <div className="flex md:flex-col items-center md:items-start space-x-4 md:space-x-0">
                        {getTimelineIndicator(getStepStatus(order.status, 'payment'))}
                        <div className="md:mt-3 text-left">
                          <h5 className="font-black text-neutral-900 text-xs uppercase tracking-tight">Pembayaran</h5>
                          <p className="text-[10px] text-neutral-400 font-bold mt-0.5">
                            {order.status === 'pending' ? 'Menunggu Transfer VA' : 'Lunas Terverifikasi'}
                          </p>
                        </div>
                      </div>

                      {/* Step 3: Packing */}
                      <div className="flex md:flex-col items-center md:items-start space-x-4 md:space-x-0">
                        {getTimelineIndicator(getStepStatus(order.status, 'packing'))}
                        <div className="md:mt-3 text-left">
                          <h5 className="font-black text-neutral-900 text-xs uppercase tracking-tight">Pengemasan (QC)</h5>
                          <p className="text-[10px] text-neutral-400 font-bold mt-0.5">Pemeriksaan & Packing kayu</p>
                        </div>
                      </div>

                      {/* Step 4: Shipping */}
                      <div className="flex md:flex-col items-center md:items-start space-x-4 md:space-x-0">
                        {getTimelineIndicator(getStepStatus(order.status, 'shipping'))}
                        <div className="md:mt-3 text-left">
                          <h5 className="font-black text-neutral-900 text-xs uppercase tracking-tight">Kurir Pengiriman</h5>
                          <p className="text-[10px] text-neutral-400 font-bold mt-0.5">Resi kargo otomatis keluar</p>
                        </div>
                      </div>

                      {/* Step 5: Completed */}
                      <div className="flex md:flex-col items-center md:items-start space-x-4 md:space-x-0">
                        {getTimelineIndicator(getStepStatus(order.status, 'completed'))}
                        <div className="md:mt-3 text-left">
                          <h5 className="font-black text-neutral-900 text-xs uppercase tracking-tight">Pesanan Selesai</h5>
                          <p className="text-[10px] text-neutral-400 font-bold mt-0.5">Suku cadang tiba di alamat</p>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* Items & Shipping Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {/* Shipping address & Buyer details */}
                <div className="space-y-4">
                  <h4 className="font-black text-neutral-950 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-yellow-600" />
                    <span>Detail Pengiriman</span>
                  </h4>

                  <div className="bg-black/5 p-4 rounded-2xl border border-black/10 text-xs font-semibold text-neutral-600 space-y-2.5">
                    <div>
                      <span className="text-[9px] text-neutral-400 uppercase font-black block">Nama Penerima</span>
                      <span className="text-neutral-900 font-extrabold text-sm">{order.buyerName}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-neutral-400 uppercase font-black block">WhatsApp</span>
                      <span className="text-neutral-900">{order.buyerPhone}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-neutral-400 uppercase font-black block">Alamat Pengiriman</span>
                      <span className="text-neutral-700 leading-relaxed block mt-0.5">{order.buyerAddress}</span>
                    </div>
                  </div>
                </div>

                {/* Products detail bought list */}
                <div className="space-y-4">
                  <h4 className="font-black text-neutral-950 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                    <Package className="w-4 h-4 text-yellow-600" />
                    <span>Daftar Komponen Suku Cadang</span>
                  </h4>

                  <div className="bg-black/5 p-4 rounded-2xl border border-black/10 space-y-3">
                    {order.items.map((it) => (
                      <div key={it.productId} className="flex justify-between items-center text-xs font-semibold">
                        <div className="truncate max-w-[200px]">
                          <span className="text-neutral-900 font-black block uppercase tracking-tight truncate">{it.name}</span>
                          <span className="text-neutral-400 block mt-0.5">{it.quantity} x {formatRupiah(it.price)}</span>
                        </div>
                        <span className="text-neutral-950 font-black">{formatRupiah(it.price * it.quantity)}</span>
                      </div>
                    ))}

                    <div className="border-t border-neutral-200 pt-3 flex justify-between items-baseline text-xs font-extrabold text-neutral-950">
                      <span>Total Tagihan (Termasuk Ongkir):</span>
                      <span className="text-base font-black text-[#FBC02D]">{formatRupiah(order.totalAmount)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* If pending, show a payment link block */}
              {order.status === 'pending' && (
                <div className="mt-8 bg-yellow-400/5 border border-yellow-400/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-2 text-yellow-800 text-xs font-bold">
                    <Landmark className="w-5 h-5 text-yellow-600 shrink-0" />
                    <span>Tagihan ini berstatus MENUNGGU BAYAR. Silakan klik selesaikan pembayaran.</span>
                  </div>
                  <button
                    onClick={() => setActiveRoute({ name: 'payment', orderId: order.id })}
                    className="bg-yellow-400 text-neutral-950 font-black text-xs uppercase px-4 py-2.5 rounded-xl hover:bg-yellow-500 whitespace-nowrap cursor-pointer"
                  >
                    Bayar Sekarang (Simulator)
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : queriedId ? (
          /* Empty Search results */
          <div className="bg-white rounded-3xl border border-black/10 p-12 text-center max-w-lg mx-auto shadow-md">
            <span className="text-5xl block mb-4">⚠️</span>
            <h3 className="text-lg font-extrabold text-neutral-900 uppercase">Pesanan Tidak Ditemukan</h3>
            <p className="text-neutral-500 text-sm mt-2 leading-relaxed">
              Kami tidak dapat menemukan pesanan dengan ID <strong className="text-neutral-800">"{queriedId}"</strong>. Silakan periksa kembali ketikan ID Anda atau pilih dari daftar riwayat simulasi di bawah ini.
            </p>
          </div>
        ) : null}

        {/* List of Simulated Orders (Helper widget to make sandbox super easy to test!) */}
        <div className="mt-12 bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-md">
          <h3 className="font-black text-neutral-900 uppercase text-xs tracking-wider mb-4 flex items-center space-x-1.5">
            <AlertCircle className="w-4 h-4 text-yellow-600 animate-pulse" />
            <span>Simulasi Riwayat Pesanan Anda</span>
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed mb-6">
            Daftar di bawah ini mencatat seluruh invoice simulasi yang Anda buat. Anda tidak perlu menyalin kode ID secara manual, cukup klik tombol <strong className="text-neutral-800">"Lacak Pesanan"</strong> di sampingnya untuk mengaktifkan pelacakan visual di atas!
          </p>

          {orders.length === 0 ? (
            <div className="text-center p-6 border-2 border-dashed border-neutral-200 rounded-2xl text-xs font-semibold text-neutral-400 uppercase">
              Belum ada pesanan simulasi. Lakukan checkout barang terlebih dahulu!
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="bg-black/5 border border-black/10 hover:border-black p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-semibold transition-all"
                >
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-black">ID Pesanan:</span>
                    <span className="text-neutral-900 font-extrabold ml-1 uppercase">{o.id}</span>
                    <span className="block text-[10px] text-neutral-400 mt-1">
                      Penerima: {o.buyerName} ({o.items.length} Suku Cadang) | Bank: {o.bank} | {formatRupiah(o.totalAmount)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
                    {/* Status inline */}
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                      o.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      o.status === 'paid' ? 'bg-sky-100 text-sky-800' :
                      o.status === 'shipped' ? 'bg-indigo-100 text-indigo-800 animate-pulse' :
                      o.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {o.status === 'pending' ? 'Menunggu Bayar' :
                       o.status === 'paid' ? 'Lunas / Dikemas' :
                       o.status === 'shipped' ? 'Dikirim' :
                       o.status === 'completed' ? 'Selesai' :
                       'Batal'}
                    </span>

                    {/* Track button action */}
                    <button
                      onClick={() => {
                        setSearchInput(o.id);
                        setQueriedId(o.id);
                        // scroll up smoothly
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-black uppercase px-4 py-2 rounded-xl transition-all flex items-center space-x-1"
                    >
                      <span>Lacak Pesanan</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

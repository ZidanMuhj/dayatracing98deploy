import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Landmark, Copy, CheckCircle2, Clock, Calendar, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { Order, ActiveRoute } from '../types';
import { formatRupiah, normalizeOrder } from '../utils';

interface PaymentGatewayProps {
  orderId: string;
  orders: Order[];
  onPayOrder: (orderId: string) => void;
  setActiveRoute: (route: ActiveRoute) => void;
}

export default function PaymentGateway({
  orderId,
  orders,
  onPayOrder,
  setActiveRoute,
}: PaymentGatewayProps) {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState('23:59:59');

  // Find and normalize the current order
  const rawOrder = orders.find((o) => o.id.toLowerCase() === orderId.toLowerCase());
  const order = rawOrder ? normalizeOrder(rawOrder) : null;

  // Countdown simulation
  useEffect(() => {
    if (!order || order.status !== 'pending') return;

    const timer = setInterval(() => {
      const difference = +new Date(order.paymentTimer) - +new Date();
      if (difference <= 0) {
        setTimeLeft('00:00:00');
        clearInterval(timer);
        return;
      }

      const hrs = Math.floor(difference / (1000 * 60 * 60));
      const mins = Math.floor((difference / 1000 / 60) % 60);
      const secs = Math.floor((difference / 1000) % 60);

      const formatted = `${hrs.toString().padStart(2, '0')}:${mins
        .toString()
        .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      setTimeLeft(formatted);
    }, 1000);

    return () => clearInterval(timer);
  }, [order]);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-neutral-900">Tagihan Tidak Ditemukan</h2>
        <p className="text-neutral-500 mt-2">Nomor tagihan yang Anda cari tidak ada di database kami.</p>
        <button
          onClick={() => setActiveRoute({ name: 'home' })}
          className="mt-6 bg-yellow-400 text-neutral-950 px-6 py-3 rounded-xl font-bold"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const handleCopyVA = () => {
    navigator.clipboard.writeText(order.vaNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulatedPay = () => {
    onPayOrder(order.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-black/10 shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-neutral-950 text-white p-6 sm:p-8 text-center relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500"></div>
            <div className="bg-yellow-400 text-neutral-950 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg font-black">
              {order.bank === 'BCA' ? 'BCA' : order.bank.substring(0, 3).toUpperCase()}
            </div>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight">Virtual Account Pembayaran</h1>
            <p className="text-neutral-400 text-xs mt-1 font-semibold">Order ID: {order.id}</p>
          </div>

          {/* Status Pending Section */}
          {order.status === 'pending' ? (
            <div className="p-6 sm:p-8 space-y-6">
              {/* Timer Countdown widget */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3 text-amber-800">
                  <Clock className="w-5 h-5 animate-pulse text-amber-600" />
                  <div>
                    <h4 className="font-extrabold text-xs uppercase tracking-wider">Selesaikan Pembayaran Dalam</h4>
                    <p className="text-lg font-black tracking-tight">{timeLeft}</p>
                  </div>
                </div>
                <div className="text-right text-[10px] text-amber-700 font-bold hidden sm:block">
                  <p>Batas Akhir:</p>
                  <p>{new Date(order.paymentTimer).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB</p>
                </div>
              </div>

              {/* VA Numbers Detail */}
              <div className="space-y-4">
                <div className="bg-black/5 p-6 rounded-2xl border border-black/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Nama Bank</span>
                    <span className="font-extrabold text-neutral-900 text-sm">{order.bank} Virtual Account</span>
                  </div>

                  {/* VA Copy Field */}
                  <div className="flex justify-between items-center border-t border-b border-neutral-200/60 py-4 my-3">
                    <div>
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Nomor Virtual Account</span>
                      <span className="text-xl sm:text-2xl font-black tracking-widest text-neutral-950" id="va-number-text">
                        {order.vaNumber}
                      </span>
                    </div>
                    <button
                      onClick={handleCopyVA}
                      className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                        copied
                          ? 'bg-emerald-500 text-white shadow-md'
                          : 'bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                      }`}
                      id="copy-va-btn"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copied ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Total Tagihan</span>
                    <span className="font-black text-xl text-[#FBC02D]">{formatRupiah(order.totalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Instructions Accordion */}
              <div className="space-y-3">
                <h3 className="font-black text-neutral-900 text-xs uppercase tracking-wider">Petunjuk Cara Transfer</h3>
                <div className="border border-black/10 rounded-2xl overflow-hidden divide-y divide-black/10 shadow-sm">
                  <div className="p-4 bg-white">
                    <h4 className="font-bold text-xs text-neutral-800 uppercase flex items-center space-x-1">
                      <span className="bg-yellow-400 text-neutral-950 w-5 h-5 flex items-center justify-center rounded-full text-[10px] mr-1.5 font-bold">1</span>
                      <span>Melalui Mobile Banking (M-Banking)</span>
                    </h4>
                    <ol className="list-decimal list-inside text-neutral-500 text-xs mt-2 pl-2 space-y-1 font-medium">
                      <li>Buka aplikasi Mobile Banking Anda</li>
                      <li>Pilih menu <strong className="text-neutral-700">Transfer</strong> &gt; <strong className="text-neutral-700">Virtual Account</strong></li>
                      <li>Masukkan Nomor Virtual Account: <strong className="text-neutral-950">{order.vaNumber}</strong></li>
                      <li>Sistem otomatis menampilkan nama <strong className="text-neutral-700">DAYAT RACING - {order.buyerName}</strong></li>
                      <li>Periksa nominal tagihan sebesar <strong className="text-neutral-950">{formatRupiah(order.totalAmount)}</strong></li>
                      <li>Masukkan PIN M-Banking Anda dan simpan bukti transfer</li>
                    </ol>
                  </div>

                  <div className="p-4 bg-white">
                    <h4 className="font-bold text-xs text-neutral-800 uppercase flex items-center space-x-1">
                      <span className="bg-yellow-400 text-neutral-950 w-5 h-5 flex items-center justify-center rounded-full text-[10px] mr-1.5 font-bold">2</span>
                      <span>Melalui ATM Bank</span>
                    </h4>
                    <ol className="list-decimal list-inside text-neutral-500 text-xs mt-2 pl-2 space-y-1 font-medium">
                      <li>Masukkan Kartu ATM dan PIN Anda</li>
                      <li>Pilih menu <strong className="text-neutral-700">Transaksi Lainnya</strong> &gt; <strong className="text-neutral-700">Transfer ke Rekening Virtual Account</strong></li>
                      <li>Masukkan Nomor Virtual Account <strong className="text-neutral-950">{order.vaNumber}</strong></li>
                      <li>Pastikan nominal tagihan dan nama Anda sudah sesuai</li>
                      <li>Tekan <strong className="text-neutral-700">YA/BENAR</strong> untuk memproses transaksi</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* SIMULATION GATEWAY (SANDBOX ELEMENT) */}
              <div className="bg-gradient-to-br from-yellow-50 to-amber-100/50 border border-yellow-200 rounded-3xl p-6 text-center space-y-4 shadow-inner">
                <div className="flex items-center justify-center space-x-1 text-amber-800">
                  <CreditCard className="w-5 h-5 text-amber-600" />
                  <h4 className="font-black text-xs uppercase tracking-wider">Simulator Payment Gateway (Sandbox)</h4>
                </div>
                <p className="text-xs text-amber-900 max-w-md mx-auto leading-relaxed font-semibold">
                  Gunakan tombol simulasi di bawah ini untuk mensimulasikan transfer dari bank Anda. Sistem otomatis memproses pesanan Anda dalam hitungan detik setelah dibayar.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={handleSimulatedPay}
                    className="bg-neutral-950 hover:bg-neutral-900 text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg cursor-pointer"
                    id="simulasi-bayar-btn"
                  >
                    Simulasikan Pembayaran Berhasil
                  </button>
                  <button
                    onClick={() => setActiveRoute({ name: 'tracking', orderId: order.id })}
                    className="bg-white border border-neutral-300 hover:bg-neutral-100 text-neutral-700 font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl"
                  >
                    Lacak Tanpa Bayar
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* PAID / SUCCESS SCREEN */
            <div className="p-10 text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-neutral-950 uppercase">Pembayaran Berhasil!</h2>
                <p className="text-neutral-500 text-sm max-w-md mx-auto leading-relaxed">
                  Terima kasih, pembayaran untuk tagihan <strong className="text-neutral-800">{order.id}</strong> sebesar <strong className="text-emerald-700">{formatRupiah(order.totalAmount)}</strong> telah kami terima secara otomatis.
                </p>
              </div>

              <div className="bg-black/5 border border-black/10 rounded-2xl p-6 text-left max-w-md mx-auto text-xs font-semibold space-y-2 text-neutral-600">
                <div className="flex justify-between">
                  <span>Nama Pembeli:</span>
                  <span className="text-neutral-900">{order.buyerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>No. WhatsApp:</span>
                  <span className="text-neutral-900">{order.buyerPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bank VA:</span>
                  <span className="text-neutral-900">{order.bank}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status Pengiriman:</span>
                  <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full text-[10px] uppercase">
                    Diproses (Admin Dayat)
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                <button
                  onClick={() => setActiveRoute({ name: 'tracking', orderId: order.id })}
                  className="bg-neutral-950 hover:bg-neutral-900 text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl flex items-center justify-center space-x-1"
                  id="goto-tracking-btn"
                >
                  <span>Lacak Detail Pesanan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveRoute({ name: 'catalog' })}
                  className="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl"
                >
                  Belanja Lagi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

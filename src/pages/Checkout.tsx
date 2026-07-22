import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Landmark, Truck, ShieldAlert } from 'lucide-react';
import { CartItem, ActiveRoute } from '../types';
import { formatRupiah } from '../utils';

interface CheckoutProps {
  cart: CartItem[];
  setActiveRoute: (route: ActiveRoute) => void;
  discountRate: number;
  onPlaceOrder: (buyerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    bank: string;
  }) => void;
}

export default function Checkout({
  cart,
  setActiveRoute,
  discountRate,
  onPlaceOrder,
}: CheckoutProps) {
  const [formData, setFormData] = useState({
    name: 'M. Zidan',
    email: 'muhziidan0116@gmail.com',
    phone: '081234567890',
    address: 'Jl. Pemuda No. 12, Rawamangun, Pulo Gadung, Jakarta Timur, DKI Jakarta, 13220',
  });
  const [selectedBank, setSelectedBank] = useState('BCA');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingFee = subtotal > 0 ? 50000 : 0;
  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount + shippingFee;

  const banks = [
    { name: 'BCA', code: 'BCA', fee: 0, logo: '🏦' },
    { name: 'Mandiri', code: 'Mandiri', fee: 0, logo: '🏦' },
    { name: 'BNI', code: 'BNI', fee: 0, logo: '🏦' },
    { name: 'BRI', code: 'BRI', fee: 0, logo: '🏦' },
    { name: 'Permata', code: 'Permata', fee: 0, logo: '🏦' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleValidation = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Nama lengkap wajib diisi.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Alamat email tidak valid.';
    if (!formData.phone.trim() || formData.phone.length < 10) errors.phone = 'Nomor telepon minimal 10 digit.';
    if (!formData.address.trim() || formData.address.length < 15) errors.address = 'Alamat lengkap pengiriman minimal 15 karakter.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (handleValidation()) {
      onPlaceOrder({
        ...formData,
        bank: selectedBank,
      });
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
        {/* Back control */}
        <button
          onClick={() => setActiveRoute({ name: 'cart' })}
          className="flex items-center space-x-2 text-black hover:bg-black/5 font-extrabold text-xs uppercase tracking-wider mb-8 bg-white px-4 py-2 rounded-xl border border-black/10 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Keranjang</span>
        </button>

        <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase tracking-tight mb-8">
          FORMULIR CHECKOUT & PENGIRIMAN
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Shipping Form & Bank Selection */}
          <div className="lg:col-span-8 space-y-6">
            <form onSubmit={handleSubmitOrder} className="space-y-6" id="checkout-form">
              {/* Shipping Address Section */}
              <div className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-md">
                <h3 className="font-black text-neutral-900 text-sm uppercase tracking-wider mb-6 flex items-center space-x-2 border-b border-black/10 pb-3">
                  <Truck className="w-5 h-5 text-neutral-950" />
                  <span>1. Alamat Lengkap Penerima</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="col-span-1">
                    <label className="block text-xs font-black uppercase text-neutral-500 mb-2">Nama Lengkap Penerima</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 text-sm font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      placeholder="Contoh: Muhammad Dayat"
                    />
                    {formErrors.name && <p className="text-red-500 text-[11px] font-bold mt-1.5">{formErrors.name}</p>}
                  </div>

                  <div className="col-span-1">
                    <label className="block text-xs font-black uppercase text-neutral-500 mb-2">Nomor Telepon Aktif (WhatsApp)</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 text-sm font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      placeholder="Contoh: 0821xxxxxxxx"
                    />
                    {formErrors.phone && <p className="text-red-500 text-[11px] font-bold mt-1.5">{formErrors.phone}</p>}
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-black uppercase text-neutral-500 mb-2">Alamat Email Pembeli</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 text-sm font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      placeholder="Contoh: dayat@email.com"
                    />
                    {formErrors.email && <p className="text-red-500 text-[11px] font-bold mt-1.5">{formErrors.email}</p>}
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-black uppercase text-neutral-500 mb-2">Alamat Lengkap Pengiriman</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full bg-neutral-100 border-none rounded-xl px-4 py-3 text-sm font-bold text-neutral-800 focus:ring-2 focus:ring-yellow-500"
                      placeholder="Tuliskan nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kabupaten/kota, kode pos..."
                    />
                    {formErrors.address && <p className="text-red-500 text-[11px] font-bold mt-1.5">{formErrors.address}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Bank Selection Section */}
              <div className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-md">
                <h3 className="font-black text-neutral-900 text-sm uppercase tracking-wider mb-6 flex items-center space-x-2 border-b border-black/10 pb-3">
                  <Landmark className="w-5 h-5 text-neutral-950" />
                  <span>2. Pilih Bank Virtual Account</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {banks.map((bank) => (
                    <div
                      key={bank.code}
                      onClick={() => setSelectedBank(bank.code)}
                      className={`border-2 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all ${
                        selectedBank === bank.code
                          ? 'border-black bg-black/5 shadow-md'
                          : 'border-black/10 hover:border-black/30 bg-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{bank.logo}</span>
                        <div>
                          <h4 className="font-black text-neutral-900 text-sm">{bank.name}</h4>
                          <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Virtual Account</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedBank === bank.code ? 'border-black bg-black' : 'border-black/10'
                      }`}>
                        {selectedBank === bank.code && <div className="w-2.5 h-2.5 rounded-full bg-[#FBC02D]"></div>}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start space-x-2 text-[11px] text-neutral-500 font-semibold bg-black/5 p-4 rounded-xl border border-black/10">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                  <p>
                    Metode Virtual Account terverifikasi otomatis. Setelah pesanan dikonfirmasi, Anda akan diberikan instruksi pembayaran serta nomor virtual account untuk ditransfer via M-Banking atau ATM.
                  </p>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full h-14 bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-black uppercase tracking-wider text-sm rounded-xl hover:shadow-lg hover:shadow-yellow-500/10 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                id="place-order-btn"
              >
                <CreditCard className="w-5 h-5" />
                <span>Buat Tagihan Virtual Account</span>
              </button>
            </form>
          </div>

          {/* Right Side: Order Review Summary */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-black/10 p-6 shadow-md">
              <h3 className="font-black text-neutral-900 uppercase text-xs tracking-wider border-b border-neutral-100 pb-3 mb-4">
                Tinjau Pesanan Suku Cadang
              </h3>

              {/* Items List */}
              <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 divide-y divide-neutral-100 scrollbar-none">
                {cart.map((item, idx) => (
                  <div key={item.product.id} className={`flex items-start space-x-3 pt-4 ${idx === 0 ? 'pt-0' : ''}`}>
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-12 h-12 object-cover rounded-lg shrink-0 border border-neutral-100"
                    />
                    <div className="overflow-hidden flex-1">
                      <h4 className="font-extrabold text-neutral-900 text-xs uppercase tracking-tight truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-neutral-400 font-bold mt-0.5">
                        {item.quantity} x {formatRupiah(item.product.price)}
                      </p>
                    </div>
                    <span className="text-xs font-black text-neutral-950 whitespace-nowrap">
                      {formatRupiah(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Invoice math breakdown */}
              <div className="border-t border-neutral-100 mt-6 pt-6 space-y-2.5 text-xs font-bold text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal Belanja</span>
                  <span className="text-neutral-950">{formatRupiah(subtotal)}</span>
                </div>

                {discountRate > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Diskon Kupon ({(discountRate * 100).toFixed(0)}%)</span>
                    <span>-{formatRupiah(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Biaya Kirim & Asuransi</span>
                  <span className="text-neutral-950">{formatRupiah(shippingFee)}</span>
                </div>

                <div className="border-t border-neutral-100 pt-3 mt-3 flex justify-between items-baseline text-sm">
                  <span className="font-black uppercase text-neutral-800">Total Tagihan</span>
                  <span className="text-xl font-black text-neutral-950">{formatRupiah(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

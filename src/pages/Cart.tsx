import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, Trash2, ArrowRight, Tag, Percent } from 'lucide-react';
import { CartItem, ActiveRoute } from '../types';
import { formatRupiah } from '../utils';

interface CartProps {
  cart: CartItem[];
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  setActiveRoute: (route: ActiveRoute) => void;
  couponCode: string;
  setCouponCode: (code: string) => void;
  discountRate: number;
  setDiscountRate: (rate: number) => void;
}

export default function Cart({
  cart,
  updateCartQty,
  removeFromCart,
  setActiveRoute,
  couponCode,
  setCouponCode,
  discountRate,
  setDiscountRate,
}: CartProps) {
  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(discountRate > 0 ? 'Kupon aktif' : '');

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingFee = subtotal > 0 ? 50000 : 0; // Flat 50,000 IDR shipping fee
  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount + shippingFee;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');

    const formattedCode = couponInput.toUpperCase().trim();
    if (formattedCode === 'RACINGDAYAT') {
      setDiscountRate(0.1); // 10% off
      setCouponCode(formattedCode);
      setCouponSuccess('Kupon RACINGDAYAT berhasil diterapkan! Diskon 10% diaktifkan.');
    } else if (formattedCode === 'SENTULSPEED') {
      setDiscountRate(0.15); // 15% off
      setCouponCode(formattedCode);
      setCouponSuccess('Kupon SENTULSPEED berhasil diterapkan! Diskon 15% diaktifkan.');
    } else if (formattedCode === '') {
      setCouponError('Silakan masukkan kode kupon.');
    } else {
      setCouponError('Kode kupon tidak valid. Coba RACINGDAYAT atau SENTULSPEED.');
    }
  };

  const handleRemoveCoupon = () => {
    setDiscountRate(0);
    setCouponCode('');
    setCouponInput('');
    setCouponSuccess('');
    setCouponError('');
  };

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="max-w-md mx-auto px-4 py-24 text-center"
      >
        <div className="bg-white rounded-3xl border border-neutral-200 p-10 shadow-lg">
          <div className="bg-yellow-100 text-yellow-600 w-16 h-16 flex items-center justify-center rounded-2xl mx-auto mb-6">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-neutral-900 uppercase">Keranjang Anda Kosong</h2>
          <p className="text-neutral-500 text-sm mt-3 leading-relaxed">
            Sepertinya Anda belum menambahkan suku cadang apa pun ke keranjang belanja Anda.
          </p>
          <button
            onClick={() => setActiveRoute({ name: 'catalog' })}
            className="mt-8 w-full bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-black py-4 rounded-xl uppercase tracking-wider text-xs hover:scale-105 transition-all shadow-md"
            id="cart-empty-cta"
          >
            Mulai Belanja Suku Cadang
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase tracking-tight mb-8">
          KERANJANG BELANJA ANDA
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl border border-black/10 p-4 sm:p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* Product image & title info */}
                <div 
                  className="flex items-center space-x-4 cursor-pointer group"
                  onClick={() => setActiveRoute({ name: 'product-detail', productId: item.product.id })}
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl border border-neutral-100 group-hover:scale-105 transition-transform"
                  />
                  <div>
                    <span className="text-[9px] bg-neutral-100 text-neutral-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                      {item.product.category}
                    </span>
                    <h3 className="font-extrabold text-neutral-900 text-sm sm:text-base leading-snug uppercase tracking-tight group-hover:text-yellow-600 transition-colors max-w-sm mt-1">
                      {item.product.name}
                    </h3>
                    <p className="font-black text-neutral-950 text-sm sm:text-base mt-1">
                      {formatRupiah(item.product.price)}
                    </p>
                  </div>
                </div>

                {/* Adjustments: Quantity and Delete */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="flex items-center border border-neutral-200 bg-neutral-50 rounded-xl h-10 overflow-hidden">
                    <button
                      onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                      className="w-8 h-full hover:bg-neutral-200 text-neutral-600 transition-colors font-bold"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-extrabold text-neutral-800 text-xs">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                      className="w-8 h-full hover:bg-neutral-200 text-neutral-600 transition-colors font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal of item */}
                  <div className="text-right">
                    <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">Subtotal</p>
                    <p className="font-black text-neutral-900 text-sm">
                      {formatRupiah(item.product.price * item.quantity)}
                    </p>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    title="Hapus Dari Keranjang"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Back to Shopping button */}
            <button
              onClick={() => setActiveRoute({ name: 'catalog' })}
              className="flex items-center space-x-2 text-black hover:bg-black/5 font-extrabold text-xs uppercase tracking-wider bg-white border border-black/10 px-5 py-3.5 rounded-xl shadow-md transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Lanjutkan Belanja Suku Cadang</span>
            </button>
          </div>

          {/* Right: Coupon & Invoice pricing panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Promo / Coupon Box */}
            <div className="bg-white rounded-2xl border border-black/10 p-6 shadow-md">
              <h3 className="font-black text-neutral-900 uppercase text-xs tracking-wider mb-3 flex items-center space-x-1.5">
                <Tag className="w-4 h-4 text-yellow-600" />
                <span>Punya Kode Kupon Balap?</span>
              </h3>

              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Contoh: RACINGDAYAT"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  disabled={discountRate > 0}
                  className="flex-1 bg-neutral-100 border-none rounded-xl px-3 py-2.5 text-xs font-bold text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-yellow-500 uppercase"
                />
                {discountRate > 0 ? (
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="bg-red-500 text-white font-black text-[10px] uppercase tracking-wide px-4 py-2.5 rounded-xl hover:bg-red-600 transition-colors"
                  >
                    Hapus
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-neutral-950 text-white font-black text-[10px] uppercase tracking-wide px-4 py-2.5 rounded-xl hover:bg-neutral-800 transition-colors"
                  >
                    Gunakan
                  </button>
                )}
              </form>

              {couponError && (
                <p className="text-red-500 text-[11px] font-bold mt-2">{couponError}</p>
              )}
              {couponSuccess && (
                <div className="flex items-start text-emerald-700 text-[11px] font-bold mt-2 bg-emerald-50 p-2.5 rounded-lg border border-emerald-100">
                  <Percent className="w-4 h-4 mr-1 shrink-0 mt-0.5" />
                  <span>{couponSuccess}</span>
                </div>
              )}

              <p className="text-[10px] text-neutral-400 mt-3 font-semibold">
                💡 Petunjuk: Gunakan kupon <strong className="text-neutral-700">RACINGDAYAT</strong> (Potongan 10%) atau <strong className="text-neutral-700">SENTULSPEED</strong> (Potongan 15%)!
              </p>
            </div>

            {/* Price Summary Breakdown Panel */}
            <div className="bg-white rounded-2xl border border-black/10 p-6 shadow-md space-y-4">
              <h3 className="font-black text-neutral-900 uppercase text-xs tracking-wider border-b border-neutral-100 pb-3">
                Ringkasan Pembayaran
              </h3>

              <div className="space-y-2.5 text-xs font-bold text-neutral-600">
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
                  <span>Biaya Pengiriman (Asuransi)</span>
                  <span className="text-neutral-950">{formatRupiah(shippingFee)}</span>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-4 flex justify-between items-baseline">
                <span className="text-xs font-black uppercase text-neutral-800">Total Tagihan</span>
                <span className="text-2xl font-black text-neutral-950">{formatRupiah(total)}</span>
              </div>

              <button
                onClick={() => setActiveRoute({ name: 'checkout' })}
                className="w-full h-14 bg-gradient-to-r from-[#FFEA93] to-[#FBC02D] text-neutral-950 font-black uppercase tracking-wider text-sm rounded-xl hover:shadow-lg hover:shadow-yellow-500/10 transition-all flex items-center justify-center space-x-2"
                id="cart-checkout-btn"
              >
                <span>Lanjut ke Formulir Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

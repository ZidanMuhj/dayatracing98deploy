import { Flag, ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';
import { ActiveRoute } from '../types';
import DayatLogo from './DayatLogo';

interface FooterProps {
  setActiveRoute: (route: ActiveRoute) => void;
}

export default function Footer({ setActiveRoute }: FooterProps) {
  return (
    <footer className="bg-neutral-950 text-white border-t border-yellow-500/15">
      {/* Badges / Value Proposition banner */}
      <div className="bg-neutral-900/60 border-b border-neutral-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center space-x-4">
              <div className="bg-yellow-400/10 p-3 rounded-xl text-yellow-400">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Pengiriman Cepat</h4>
                <p className="text-xs text-neutral-400">Kemasan ekstra aman & asuransi</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-yellow-400/10 p-3 rounded-xl text-yellow-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">100% Original</h4>
                <p className="text-xs text-neutral-400">Jaminan uang kembali jika palsu</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-yellow-400/10 p-3 rounded-xl text-yellow-400">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Garansi Presisi</h4>
                <p className="text-xs text-neutral-400">Tukar baru jika salah ukuran/tipe</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-yellow-400/10 p-3 rounded-xl text-yellow-400">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Layanan Konsultasi</h4>
                <p className="text-xs text-neutral-400">Hubungi ahli mekanik kami gratis</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-1.5 space-y-4">
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => setActiveRoute({ name: 'home' })}
            >
              <DayatLogo className="h-12" variant="yellow" />
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Dayat Racing adalah penyedia suku cadang kendaraan performa tinggi terbesar di Indonesia. Kami menyediakan knalpot titanium, suspensi sirkuit, ECU kustom, dan sistem pengereman tercanggih untuk mendongkrak performa kendaraan Anda.
            </p>
            <div className="pt-2 text-neutral-500 text-xs">
              <p>📍 Jl. Sirkuit Sentul No. 99, Babakan Madang, Bogor, Jawa Barat</p>
              <p className="mt-1">📞 +62 821-4567-8910 | ✉️ support@dayatracing.com</p>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-yellow-400 mb-5">Kategori Populer</h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              {['Knalpot', 'Suspensi', 'Pengereman', 'Mesin', 'Kelistrikan', 'Aksesoris'].map((cat) => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveRoute({ name: 'catalog' })}
                    className="hover:text-white transition-colors"
                  >
                    Suku Cadang {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-yellow-400 mb-5">Layanan</h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <button onClick={() => setActiveRoute({ name: 'tracking' })} className="hover:text-white transition-colors">
                  Lacak Status Pesanan
                </button>
              </li>
              <li>
                <button onClick={() => setActiveRoute({ name: 'catalog' })} className="hover:text-white transition-colors">
                  Panduan Ukuran & Spek
                </button>
              </li>
              <li>
                <span className="text-neutral-500 cursor-not-allowed">Syarat & Ketentuan</span>
              </li>
              <li>
                <span className="text-neutral-500 cursor-not-allowed">Kebijakan Privasi</span>
              </li>
            </ul>
          </div>

          {/* Payment Partner & Integrations */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-yellow-400 mb-5">Metode Pembayaran</h3>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Kami mendukung pembayaran otomatis aman via transfer Bank dengan Virtual Account otomatis (BCA, Mandiri, BNI, BRI, Permata).
            </p>
            <div className="flex flex-wrap gap-2">
              {['BCA', 'Mandiri', 'BNI', 'BRI', 'Permata'].map((bank) => (
                <span 
                  key={bank}
                  className="bg-neutral-900 border border-neutral-800 text-neutral-300 px-2.5 py-1 text-[10px] font-black tracking-wider rounded-md"
                >
                  {bank} VA
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom copyright */}
        <div className="border-t border-neutral-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500">
          <p>© 2026 Dayat Racing Indonesia. All Rights Reserved.</p>
          <p className="mt-4 sm:mt-0 tracking-wider">
            Dibuat dengan Dedikasi untuk Kecepatan & Presisi.
          </p>
        </div>
      </div>

      {/* Bottom Status Bar from Design HTML */}
      <div className="h-10 bg-black text-[10px] text-white/50 border-t border-neutral-900 flex items-center justify-between px-6 sm:px-8 shrink-0">
        <div className="font-mono">Connected to Next.js API Node v20.1.0</div>
        <div className="flex gap-4 font-mono">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> System Online
          </span>
          <span>Vercel Deployment: v2.4.1</span>
        </div>
      </div>
    </footer>
  );
}

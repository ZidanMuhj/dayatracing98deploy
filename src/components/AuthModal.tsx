import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, User as UserIcon, Phone, MapPin, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import { UserRole } from '../types';
import { safeFetchJson } from '../utils';
import DayatLogo from './DayatLogo';

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: AuthUser, token: string) => void;
  initialMode?: 'login' | 'register';
  requiredRole?: UserRole;
  message?: string;
}

export default function AuthModal({
  isOpen,
  onClose,
  onSuccess,
  initialMode = 'login',
  requiredRole,
  message,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setMode(initialMode);
    setError(null);
    setLoading(false);
  }, [isOpen, initialMode, requiredRole]);

  if (!isOpen) return null;

  const submitAuth = async (
    submitMode: 'login' | 'register',
    credentials?: { email: string; password: string }
  ) => {
    setError(null);
    setLoading(true);

    try {
      const endpoint =
        submitMode === 'login' ? '/api/auth/login' : '/api/auth/register';

      const body =
        submitMode === 'login'
          ? {
              email: credentials?.email ?? email,
              password: credentials?.password ?? password,
            }
          : {
              email,
              password,
              name,
              phone,
              address,
            };

      const data = await safeFetchJson(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const loggedInUser = data.user as AuthUser;
      const token = data.token as string;

      if (!loggedInUser || !token) {
        throw new Error('Respons login tidak lengkap dari server.');
      }

      if (requiredRole && loggedInUser.role !== requiredRole) {
        throw new Error(
          requiredRole === 'admin'
            ? 'Akun ini bukan akun admin.'
            : 'Akun ini tidak memiliki akses yang sesuai.'
        );
      }

      onSuccess(loggedInUser, token);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Login gagal. Silakan coba lagi.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitAuth(mode);
  };

  const fillDemoAdmin = async () => {
    setEmail('admin@dayat.com');
    setPassword('admin123');
    await submitAuth('login', {
      email: 'admin@dayat.com',
      password: 'admin123',
    });
  };

  const fillDemoBuyer = async () => {
    setEmail('buyer@dayat.com');
    setPassword('buyer123');
    await submitAuth('login', {
      email: 'buyer@dayat.com',
      password: 'buyer123',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white border-2 border-black rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative"
        >
          {/* Header */}
          <div className="bg-[#FBC02D] p-4 border-b border-black/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <DayatLogo className="h-8 sm:h-9" variant="black" />
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-black/10 transition-colors text-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6 space-y-4">
            {message && (
              <div className="bg-amber-50 border border-amber-300 text-amber-900 text-xs p-3 rounded-xl flex items-start space-x-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{message}</span>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-300 text-red-700 text-xs p-3 rounded-xl font-bold">
                ⚠️ {error}
              </div>
            )}

            {/* Quick 1-Click Login Section */}
            <div className="bg-neutral-900 text-white p-4 rounded-2xl shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#FBC02D] flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Akses Langsung Tanpa Ketik</span>
                </span>
                <span className="text-[9px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-full font-bold">1-Click Login</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={fillDemoBuyer}
                  disabled={loading}
                  className="bg-[#FBC02D] hover:bg-yellow-400 text-black font-black text-xs uppercase tracking-wider py-3 px-3 rounded-xl transition-all shadow hover:scale-[1.02] flex items-center justify-center space-x-2 cursor-pointer border border-black/20"
                >
                  <UserIcon className="w-4 h-4 text-black shrink-0" />
                  <span>KLIK LOGIN PEMBELI</span>
                </button>

                <button
                  type="button"
                  onClick={fillDemoAdmin}
                  disabled={loading}
                  className="bg-white hover:bg-neutral-100 text-black font-black text-xs uppercase tracking-wider py-3 px-3 rounded-xl transition-all shadow hover:scale-[1.02] flex items-center justify-center space-x-2 cursor-pointer border border-black/20"
                >
                  <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" />
                  <span>KLIK LOGIN ADMIN</span>
                </button>
              </div>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-neutral-200"></div>
              <span className="flex-shrink mx-3 text-[10px] font-black uppercase text-neutral-400">Atau Masuk / Daftar Manual</span>
              <div className="flex-grow border-t border-neutral-200"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'register' && (
                <div>
                  <label className="block text-[11px] font-black uppercase text-neutral-700 mb-1">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mas Joko"
                      className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-black uppercase text-neutral-700 mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-neutral-700 mb-1">
                  Kata Sandi (Password)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-[11px] font-black uppercase text-neutral-700 mb-1">
                      Nomor Telepon / WhatsApp
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="081234567890"
                        className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase text-neutral-700 mb-1">
                      Alamat Pengiriman
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Jl. Sirkuit Sentul No. 12"
                        className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-black"
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FBC02D] text-black font-black uppercase text-xs tracking-wider py-3 rounded-xl border border-black hover:bg-yellow-400 transition-all shadow flex items-center justify-center space-x-1 cursor-pointer"
              >
                <span>{loading ? 'Memproses...' : mode === 'login' ? 'Masuk Sekarang' : 'Buat Akun Baru'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Switch Mode Toggle */}
            {requiredRole !== 'admin' && (
              <div className="pt-2 text-center text-xs text-neutral-600 font-medium">
                {mode === 'login' ? (
                  <p>
                    Belum punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('register');
                        setError(null);
                      }}
                      className="text-black font-black underline cursor-pointer"
                    >
                      Daftar Pembeli Baru
                    </button>
                  </p>
                ) : (
                  <p>
                    Sudah memiliki akun?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setError(null);
                      }}
                      className="text-black font-black underline cursor-pointer"
                    >
                      Login Disini
                    </button>
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

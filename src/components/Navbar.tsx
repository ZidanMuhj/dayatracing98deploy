import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Settings, Clock, LogOut, LogIn, ShieldCheck } from 'lucide-react';
import { ActiveRoute, UserRole, CartItem } from '../types';
import DayatLogo from './DayatLogo';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
}

interface NavbarProps {
  activeRoute: ActiveRoute;
  setActiveRoute: (route: ActiveRoute) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  cart: CartItem[];
  currentUser: AuthUser | null;
  onLogout: () => void;
  onOpenLogin: () => void;
}

export default function Navbar({
  activeRoute,
  setActiveRoute,
  role,
  setRole,
  cart,
  currentUser,
  onLogout,
  onOpenLogin,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const isPathActive = (path: string) => {
    if (path === '/') return location.pathname === '/' || location.pathname === '/home';
    return location.pathname.startsWith(path);
  };

  const handleNavClick = (route: ActiveRoute) => {
    setActiveRoute(route);
    setIsOpen(false);
  };

  return (
    <nav className="bg-[#FBC02D] text-black sticky top-0 z-50 border-b border-black/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div 
            className="flex items-center cursor-pointer group py-1"
            onClick={() => handleNavClick({ name: 'home' })}
            id="nav-logo"
          >
            <DayatLogo className="h-10 sm:h-12" variant="black" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick({ name: 'home' })}
              className={`text-xs font-black tracking-widest uppercase transition-colors py-2 border-b-2 ${
                isPathActive('/') ? 'text-black border-black font-black' : 'text-black/60 border-transparent hover:text-black'
              }`}
              id="nav-home"
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavClick({ name: 'catalog' })}
              className={`text-xs font-black tracking-widest uppercase transition-colors py-2 border-b-2 ${
                isPathActive('/katalog') ? 'text-black border-black font-black' : 'text-black/60 border-transparent hover:text-black'
              }`}
              id="nav-catalog"
            >
              Katalog Suku Cadang
            </button>
            <button
              onClick={() => handleNavClick({ name: 'tracking' })}
              className={`text-xs font-black tracking-widest uppercase transition-colors py-2 border-b-2 flex items-center ${
                isPathActive('/lacak') ? 'text-black border-black font-black' : 'text-black/60 border-transparent hover:text-black'
              }`}
              id="nav-tracking"
            >
              <Clock className="w-3.5 h-3.5 mr-1" />
              Lacak Pesanan
            </button>

            {/* Admin Dashboard link ONLY visible when currentUser is Admin */}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => handleNavClick({ name: 'admin' })}
                className={`text-xs font-black tracking-widest uppercase transition-colors py-2 border-b-2 flex items-center text-red-900 border-red-900 bg-black/10 px-3 rounded-t-lg ${
                  isPathActive('/admin') ? 'bg-black text-[#FBC02D]' : 'hover:bg-black/20'
                }`}
                id="nav-admin"
              >
                <Settings className="w-3.5 h-3.5 mr-1" />
                Admin Dashboard
              </button>
            )}
          </div>

          {/* Cart & Auth Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* User Auth Status / Login */}
            {currentUser ? (
              <div className="flex items-center bg-black/10 border border-black/10 rounded-full pl-3 pr-1 py-1 space-x-2">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-black leading-tight flex items-center">
                    {currentUser.role === 'admin' && <ShieldCheck className="w-3 h-3 text-black mr-1 inline" />}
                    {currentUser.name}
                  </span>
                  <span className="text-[8px] font-bold text-black/60 capitalize leading-none">
                    {currentUser.role === 'admin' ? 'Admin Dayat' : 'Pembeli Active'}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  title="Keluar / Logout"
                  className="bg-black/20 hover:bg-black hover:text-[#FBC02D] text-black p-1.5 rounded-full transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="bg-black text-[#FBC02D] hover:bg-neutral-800 px-3.5 py-1.5 rounded-full font-black text-xs uppercase tracking-wider transition-all flex items-center space-x-1 shadow-sm cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Masuk / Daftar</span>
              </button>
            )}

            {/* Shopping Cart */}
            <button
              onClick={() => handleNavClick({ name: 'cart' })}
              className="relative p-2 text-black hover:bg-black/5 rounded-full transition-all cursor-pointer"
              id="nav-cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-[#FBC02D] text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-[#FBC02D]">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Cart Icon on mobile nav bar */}
            <button
              onClick={() => handleNavClick({ name: 'cart' })}
              className="relative p-2 text-black hover:bg-black/5 rounded-full"
              id="nav-cart-mobile"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-[#FBC02D] text-[9px] font-black rounded-full h-4.5 w-4.5 flex items-center justify-center border border-[#FBC02D]">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-black hover:bg-black/5 focus:outline-none"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FBC02D] border-t border-black/10 px-4 pt-3 pb-6 space-y-4 shadow-inner">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => handleNavClick({ name: 'home' })}
              className={`text-left px-3 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-colors ${
                isPathActive('/') ? 'bg-black text-[#FBC02D]' : 'text-black/70 hover:text-black hover:bg-black/5'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavClick({ name: 'catalog' })}
              className={`text-left px-3 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-colors ${
                isPathActive('/katalog') ? 'bg-black text-[#FBC02D]' : 'text-black/70 hover:text-black hover:bg-black/5'
              }`}
            >
              Katalog Suku Cadang
            </button>
            <button
              onClick={() => handleNavClick({ name: 'tracking' })}
              className={`text-left px-3 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-colors flex items-center ${
                isPathActive('/lacak') ? 'bg-black text-[#FBC02D]' : 'text-black/70 hover:text-black hover:bg-black/5'
              }`}
            >
              <Clock className="w-4 h-4 mr-2" />
              Lacak Pesanan
            </button>

            {/* Admin Dashboard mobile link ONLY when currentUser is Admin */}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => handleNavClick({ name: 'admin' })}
                className={`text-left px-3 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-colors flex items-center bg-black/10 text-red-900 ${
                  isPathActive('/admin') ? 'bg-black text-[#FBC02D]' : 'hover:bg-black/20'
                }`}
              >
                <Settings className="w-4 h-4 mr-2" />
                Admin Dashboard
              </button>
            )}
          </div>

          <div className="border-t border-black/10 pt-4">
            <p className="text-black/60 text-[10px] font-black uppercase tracking-wider mb-2 px-3">Status Akun</p>
            {currentUser ? (
              <div className="bg-black/10 p-3 rounded-xl flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase text-black flex items-center">
                    {currentUser.role === 'admin' && <ShieldCheck className="w-3.5 h-3.5 text-black mr-1" />}
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] text-black/70">{currentUser.email} ({currentUser.role === 'admin' ? 'Admin Dayat' : 'Pembeli Active'})</span>
                </div>
                <button
                  onClick={onLogout}
                  className="bg-black text-[#FBC02D] px-2.5 py-1 rounded-lg text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenLogin();
                }}
                className="w-full bg-black text-[#FBC02D] font-black uppercase text-xs py-2.5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk / Daftar Akun</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

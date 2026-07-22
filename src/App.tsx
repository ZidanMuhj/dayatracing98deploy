import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveRoute, UserRole, CartItem, Product, Order, OrderStatus } from './types';
import { 
  loadProducts, saveProducts, loadOrders, saveOrders, generateVANumber, normalizeOrder, safeFetchJson 
} from './utils';

// Pages & Components import
import Navbar, { AuthUser } from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PaymentGateway from './pages/PaymentGateway';
import AdminDashboard from './pages/AdminDashboard';
import OrderTracking from './pages/OrderTracking';
import { Lock, ShieldAlert, LogIn, UserPlus } from 'lucide-react';

// Route param wrappers
function ProductDetailRouteWrapper(props: {
  products: Product[];
  setActiveRoute: (route: ActiveRoute) => void;
  addToCart: (product: Product, quantity?: number) => void;
}) {
  const { productId } = useParams<{ productId: string }>();
  return (
    <ProductDetail
      productId={productId || ''}
      products={props.products}
      setActiveRoute={props.setActiveRoute}
      addToCart={props.addToCart}
    />
  );
}

function PaymentGatewayRouteWrapper(props: {
  orders: Order[];
  onPayOrder: (orderId: string) => void;
  setActiveRoute: (route: ActiveRoute) => void;
}) {
  const { orderId } = useParams<{ orderId: string }>();
  return (
    <PaymentGateway
      orderId={orderId || ''}
      orders={props.orders}
      onPayOrder={props.onPayOrder}
      setActiveRoute={props.setActiveRoute}
    />
  );
}

function OrderTrackingRouteWrapper(props: {
  orders: Order[];
  setActiveRoute: (route: ActiveRoute) => void;
}) {
  const { orderId } = useParams<{ orderId: string }>();
  return (
    <OrderTracking
      orderId={orderId}
      orders={props.orders}
      setActiveRoute={props.setActiveRoute}
    />
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Auth & User States
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalConfig, setAuthModalConfig] = useState<{
    initialMode?: 'login' | 'register';
    requiredRole?: UserRole;
    message?: string;
  }>({});

  // Global States
  const [role, setRole] = useState<UserRole>('buyer');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [categoryFilter, setCategoryFilter] = useState('Semua');

  // Coupon promo code states
  const [couponCode, setCouponCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);

  // Fetch products from local storage / state
  const fetchProducts = async () => {
    try {
      const data = await safeFetchJson('/api/products');
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data);
        saveProducts(data);
        return;
      }
    } catch (err) {
      // Silence network errors for local formal mode
    }
    setProducts(loadProducts());
  };

  // Fetch orders from local storage / state
  const fetchOrders = async () => {
    try {
      const data = await safeFetchJson('/api/orders');
      if (Array.isArray(data)) {
        const normalized = data.map(normalizeOrder);
        setOrders(normalized);
        saveOrders(normalized);
        return;
      }
    } catch (err) {
      // Silence network errors for local formal mode
    }
    setOrders(loadOrders().map(normalizeOrder));
  };

  // Initialize data and restore formal user login state on mount
  useEffect(() => {
    fetchProducts();
    fetchOrders();

    // Restore formal user session
    const savedUser = localStorage.getItem('dayat_racing_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setRole(user.role);
      } catch (e) {
        localStorage.removeItem('dayat_racing_user');
      }
    }

    // Load cart from session/local storage if exists
    const savedCart = localStorage.getItem('dayat_racing_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart', e);
      }
    }
  }, []);

  const openLoginModal = (config?: { initialMode?: 'login' | 'register'; requiredRole?: UserRole; message?: string }) => {
    setAuthModalConfig(config || {});
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: AuthUser, token: string) => {
    setCurrentUser(user);
    setAuthToken(token);
    setRole(user.role);
    localStorage.setItem('dayat_racing_user', JSON.stringify(user));
    localStorage.setItem('dayat_token', token);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthToken(null);
    setRole('buyer');
    localStorage.removeItem('dayat_racing_user');
    localStorage.removeItem('dayat_token');
    alert('Anda telah berhasil keluar (logout) dari akun Dayat Racing.');
    navigate('/');
  };

  // Handler for route navigation triggered by legacy setActiveRoute calls
  const handleSetActiveRoute = (route: ActiveRoute) => {
    switch (route.name) {
      case 'home':
        navigate('/');
        break;
      case 'catalog':
        navigate('/katalog');
        break;
      case 'product-detail':
        navigate(`/produk/${route.productId}`);
        break;
      case 'cart':
        navigate('/keranjang');
        break;
      case 'checkout':
        if (!currentUser) {
          openLoginModal({
            initialMode: 'login',
            message: 'Silakan login atau daftar akun pembeli terlebih dahulu sebelum melanjutkan checkout.',
          });
          return;
        }
        navigate('/checkout');
        break;
      case 'payment':
        navigate(`/pembayaran/${route.orderId}`);
        break;
      case 'tracking':
        if (route.orderId) {
          navigate(`/lacak/${route.orderId}`);
        } else {
          navigate('/lacak');
        }
        break;
      case 'admin':
        if (!currentUser || currentUser.role !== 'admin') {
          openLoginModal({
            initialMode: 'login',
            requiredRole: 'admin',
            message: 'Akses terbatas! Silakan login dengan akun Admin Dayat Racing.',
          });
          return;
        }
        navigate('/admin');
        break;
      default:
        navigate('/');
        break;
    }
  };

  // Sync cart to local storage
  const syncCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('dayat_racing_cart', JSON.stringify(newCart));
  };

  // Add Item to Cart
  const addToCart = (product: Product, quantity: number = 1) => {
    const existing = cart.find((item) => item.product.id === product.id);
    
    // Check if adding exceeds stock
    const currentQtyInCart = existing ? existing.quantity : 0;
    const requestedQty = currentQtyInCart + quantity;

    if (requestedQty > product.stock) {
      alert(`Maaf, stok ${product.name} tidak mencukupi. Maksimal stok yang bisa dipesan adalah ${product.stock} pcs.`);
      return;
    }

    let updatedCart: CartItem[];
    if (existing) {
      updatedCart = cart.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedCart = [...cart, { product, quantity }];
    }

    syncCart(updatedCart);
    alert(`${quantity} pcs ${product.name} ditambahkan ke keranjang belanja!`);
  };

  // Update Cart Quantity
  const updateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const product = products.find((p) => p.id === productId);
    if (product && quantity > product.stock) {
      alert(`Stok hanya tersedia ${product.stock} pcs.`);
      return;
    }

    const updatedCart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    syncCart(updatedCart);
  };

  // Remove Item from Cart
  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter((item) => item.product.id !== productId);
    syncCart(updatedCart);
  };

  // Place Order (Submit Checkout formally)
  const handlePlaceOrder = async (buyerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    bank: string;
  }) => {
    if (!currentUser) {
      openLoginModal({
        initialMode: 'login',
        message: 'Silakan login terlebih dahulu untuk menyelesaikan pesanan.',
      });
      return;
    }

    const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    const shippingFee = 50000;
    const discountAmount = subtotal * discountRate;
    const totalAmount = subtotal - discountAmount + shippingFee;

    const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const vaNumber = generateVANumber(buyerInfo.bank);
    const createdAt = new Date().toISOString();
    const paymentTimer = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    const orderPayload = {
      id: orderId,
      userId: currentUser.id,
      buyerName: buyerInfo.name,
      buyerEmail: buyerInfo.email,
      buyerPhone: buyerInfo.phone,
      buyerAddress: buyerInfo.address,
      customerName: buyerInfo.name,
      customerPhone: buyerInfo.phone,
      customerAddress: buyerInfo.address,
      bank: buyerInfo.bank,
      vaNumber: vaNumber,
      paymentMethod: `${buyerInfo.bank} Virtual Account (${vaNumber})`,
      status: 'pending',
      totalAmount,
      items: cart,
      createdAt,
      paymentTimer,
    };

    const localNormalized = normalizeOrder(orderPayload);
    const currentOrders = loadOrders();
    const updatedOrders = [localNormalized, ...currentOrders.filter(o => o.id !== localNormalized.id)];
    saveOrders(updatedOrders);
    setOrders(updatedOrders);

    // Try optional sync silently
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload),
    }).catch(() => {});

    // Clear cart & coupons
    syncCart([]);
    setDiscountRate(0);
    setCouponCode('');

    // Navigate to payment simulator
    handleSetActiveRoute({ name: 'payment', orderId: orderId });
  };

  // Payment Success callback
  const handlePayOrder = async (orderId: string) => {
    const currentOrders = loadOrders();
    const updated = currentOrders.map((o) =>
      o.id === orderId ? { ...o, status: 'paid' as OrderStatus } : o
    );
    saveOrders(updated);
    setOrders(updated);

    fetch(`/api/orders/${orderId}/pay`, { method: 'PUT' }).catch(() => {});
  };

  // Admin Actions: Add Product
  const handleAddProduct = async (newProduct: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => {
    const created: Product = {
      ...newProduct,
      id: `prod_${Date.now()}`,
      rating: 5,
      reviewsCount: 0,
    };

    const currentProds = loadProducts();
    const updated = [created, ...currentProds];
    saveProducts(updated);
    setProducts(updated);

    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(created),
    }).catch(() => {});

    alert('Suku cadang baru berhasil disimpan!');
  };

  // Admin Actions: Edit Product
  const handleEditProduct = async (editedProduct: Product) => {
    const currentProds = loadProducts();
    const updated = currentProds.map((p) => (p.id === editedProduct.id ? editedProduct : p));
    saveProducts(updated);
    setProducts(updated);

    fetch(`/api/products/${editedProduct.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editedProduct),
    }).catch(() => {});

    alert('Detail suku cadang berhasil diperbarui!');
  };

  // Admin Actions: Delete Product
  const handleDeleteProduct = async (productId: string) => {
    const currentProds = loadProducts();
    const updated = currentProds.filter((p) => p.id !== productId);
    saveProducts(updated);
    setProducts(updated);

    fetch(`/api/products/${productId}`, { method: 'DELETE' }).catch(() => {});

    alert('Produk berhasil dihapus!');
  };

  // Admin Actions: Update Order Status
  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const currentOrders = loadOrders();
    const updated = currentOrders.map((o) => (o.id === orderId ? { ...o, status } : o));
    saveOrders(updated);
    setOrders(updated);

    fetch(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => {});

    alert(`Status pesanan ${orderId} berhasil diperbarui menjadi: ${status.toUpperCase()}`);
  };

  // Admin Actions: Reset Products
  const handleResetProducts = async () => {
    const { INITIAL_PRODUCTS } = await import('./data/initialProducts');
    saveProducts(INITIAL_PRODUCTS);
    setProducts(INITIAL_PRODUCTS);

    fetch('/api/products/reset', { method: 'POST' }).catch(() => {});

    alert('Katalog suku cadang berhasil direset ke data awal!');
  };

  // Helper to construct current ActiveRoute state for Navbar compatibility
  const currentActiveRoute: ActiveRoute = (() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') return { name: 'home' };
    if (path.startsWith('/katalog')) return { name: 'catalog' };
    if (path.startsWith('/produk/')) return { name: 'product-detail', productId: path.split('/')[2] || '' };
    if (path === '/keranjang') return { name: 'cart' };
    if (path === '/checkout') return { name: 'checkout' };
    if (path.startsWith('/pembayaran/')) return { name: 'payment', orderId: path.split('/')[2] || '' };
    if (path.startsWith('/lacak')) return { name: 'tracking', orderId: path.split('/')[2] };
    if (path === '/admin') return { name: 'admin' };
    return { name: 'home' };
  })();

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 font-sans text-neutral-800">
      
      {/* Auth Modal for Login & Registration */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        initialMode={authModalConfig.initialMode || 'login'}
        requiredRole={authModalConfig.requiredRole}
        message={authModalConfig.message}
      />

      {/* Global Navigation Bar Wrapper */}
      <Navbar
        activeRoute={currentActiveRoute}
        setActiveRoute={handleSetActiveRoute}
        role={role}
        setRole={(newRole) => {
          setRole(newRole);
          if (newRole === 'admin') {
            if (!currentUser || currentUser.role !== 'admin') {
              openLoginModal({
                initialMode: 'login',
                requiredRole: 'admin',
                message: 'Silakan login dengan akun Admin Dayat Racing.',
              });
            } else {
              handleSetActiveRoute({ name: 'admin' });
            }
          } else {
            handleSetActiveRoute({ name: 'home' });
          }
        }}
        cart={cart}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenLogin={() => openLoginModal({ initialMode: 'login' })}
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            <Routes location={location}>
              <Route 
                path="/" 
                element={
                  <Home
                    products={products}
                    setActiveRoute={handleSetActiveRoute}
                    addToCart={addToCart}
                    setCategoryFilter={setCategoryFilter}
                  />
                } 
              />
              <Route 
                path="/home" 
                element={<Navigate to="/" replace />} 
              />
              <Route 
                path="/katalog" 
                element={
                  <Catalog
                    products={products}
                    setActiveRoute={handleSetActiveRoute}
                    addToCart={addToCart}
                    categoryFilter={categoryFilter}
                    setCategoryFilter={setCategoryFilter}
                  />
                } 
              />
              <Route 
                path="/produk/:productId" 
                element={
                  <ProductDetailRouteWrapper
                    products={products}
                    setActiveRoute={handleSetActiveRoute}
                    addToCart={addToCart}
                  />
                } 
              />
              <Route 
                path="/keranjang" 
                element={
                  <Cart
                    cart={cart}
                    updateCartQty={updateCartQty}
                    removeFromCart={removeFromCart}
                    setActiveRoute={handleSetActiveRoute}
                    couponCode={couponCode}
                    setCouponCode={setCouponCode}
                    discountRate={discountRate}
                    setDiscountRate={setDiscountRate}
                  />
                } 
              />
              <Route 
                path="/checkout" 
                element={
                  !currentUser ? (
                    <div className="py-16 max-w-lg mx-auto px-4 text-center">
                      <div className="bg-white border-2 border-black rounded-3xl p-8 shadow-xl space-y-4">
                        <div className="w-16 h-16 bg-[#FBC02D] text-black border-2 border-black rounded-2xl mx-auto flex items-center justify-center">
                          <Lock className="w-8 h-8" />
                        </div>
                        <h2 className="text-xl font-black uppercase tracking-tight">Login Pembeli Diperlukan</h2>
                        <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                          Sesuai ketentuan toko Dayat Racing, Anda wajib melakukan <strong>LOGIN</strong> atau <strong>DAFTAR AKUN</strong> pembeli sebelum menyelesaikan pesanan.
                        </p>
                        <div className="pt-2 flex flex-col space-y-2">
                          <button
                            onClick={() => openLoginModal({
                              initialMode: 'login',
                              message: 'Silakan login ke akun pembeli Anda untuk melanjutkan checkout.',
                            })}
                            className="w-full bg-[#FBC02D] text-black font-black uppercase text-xs py-3 rounded-xl border border-black hover:bg-yellow-400 transition-all flex items-center justify-center space-x-2"
                          >
                            <LogIn className="w-4 h-4" />
                            <span>Login Akun Pembeli</span>
                          </button>
                          <button
                            onClick={() => openLoginModal({
                              initialMode: 'register',
                              message: 'Buat akun pembeli baru untuk kemudahan transaksi.',
                            })}
                            className="w-full bg-black text-white font-black uppercase text-xs py-3 rounded-xl hover:bg-neutral-800 transition-all flex items-center justify-center space-x-2"
                          >
                            <UserPlus className="w-4 h-4" />
                            <span>Daftar Akun Baru</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Checkout
                      cart={cart}
                      setActiveRoute={handleSetActiveRoute}
                      discountRate={discountRate}
                      onPlaceOrder={handlePlaceOrder}
                    />
                  )
                } 
              />
              <Route 
                path="/pembayaran/:orderId" 
                element={
                  <PaymentGatewayRouteWrapper
                    orders={orders}
                    onPayOrder={handlePayOrder}
                    setActiveRoute={handleSetActiveRoute}
                  />
                } 
              />
              <Route 
                path="/admin" 
                element={
                  !currentUser || currentUser.role !== 'admin' ? (
                    <div className="py-20 max-w-lg mx-auto px-4 text-center">
                      <div className="bg-white border-2 border-black rounded-3xl p-8 shadow-xl space-y-4">
                        <div className="w-16 h-16 bg-red-100 text-red-600 border-2 border-black rounded-2xl mx-auto flex items-center justify-center">
                          <ShieldAlert className="w-8 h-8" />
                        </div>
                        <h2 className="text-xl font-black uppercase tracking-tight">Otentikasi Admin Diperlukan</h2>
                        <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                          Halaman Management Dashboard khusus untuk Admin Dayat Racing. Silakan login menggunakan kredensial Admin.
                        </p>
                        <div className="pt-2">
                          <button
                            onClick={() => openLoginModal({
                              initialMode: 'login',
                              requiredRole: 'admin',
                              message: 'Login dengan akun Admin untuk mengelola stok dan pesanan.',
                            })}
                            className="w-full bg-[#FBC02D] text-black font-black uppercase text-xs py-3.5 rounded-xl border border-black hover:bg-yellow-400 transition-all flex items-center justify-center space-x-2 shadow"
                          >
                            <LogIn className="w-4 h-4" />
                            <span>Login Sebagai Admin</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <AdminDashboard
                      products={products}
                      orders={orders}
                      onAddProduct={handleAddProduct}
                      onEditProduct={handleEditProduct}
                      onDeleteProduct={handleDeleteProduct}
                      onUpdateOrderStatus={handleUpdateOrderStatus}
                      onResetProducts={handleResetProducts}
                      setActiveRoute={handleSetActiveRoute}
                    />
                  )
                } 
              />
              <Route 
                path="/lacak" 
                element={
                  <OrderTrackingRouteWrapper
                    orders={orders}
                    setActiveRoute={handleSetActiveRoute}
                  />
                } 
              />
              <Route 
                path="/lacak/:orderId" 
                element={
                  <OrderTrackingRouteWrapper
                    orders={orders}
                    setActiveRoute={handleSetActiveRoute}
                  />
                } 
              />
              <Route 
                path="*" 
                element={<Navigate to="/" replace />} 
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Business Footer Section */}
      <Footer setActiveRoute={handleSetActiveRoute} />
      
    </div>
  );
}

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import DashboardPage from './pages/DashboardPage';
import { cartItems as initialCartItems } from './data/products';

type Page = 'home' | 'products' | 'collections' | 'product' | 'cart' | 'checkout' | 'dashboard' | 'admin' | 'wishlist';

interface CartItem {
  id: string;
  name: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image: string;
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentProductId, setCurrentProductId] = useState<string>('p1');
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const navigate = (page: string, productId?: string) => {
    setCurrentPage(page as Page);
    if (productId) setCurrentProductId(productId);
  };

  const addToCart = (productId: string) => {
    const existing = cartItems.find(item => item.id === productId);
    if (existing) {
      setCartItems(prev => prev.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      // Simulate adding product
      const newItem: CartItem = {
        id: productId,
        name: 'Selected Piece',
        size: 'M',
        color: 'Noir',
        price: 1200,
        quantity: 1,
        image: '/images/product-blazer.jpg'
      };
      setCartItems(prev => [...prev, newItem]);
    }
    showToast('Added to shopping bag');
  };

  const addToWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      setWishlist(prev => prev.filter(id => id !== productId));
      showToast('Removed from wishlist');
    } else {
      setWishlist(prev => [...prev, productId]);
      showToast('Saved to favorites');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigate}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
          />
        );
      case 'products':
      case 'collections':
        return (
          <ProductsPage
            onNavigate={navigate}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
          />
        );
      case 'product':
        return (
          <ProductPage
            productId={currentProductId}
            onNavigate={navigate}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
          />
        );
      case 'cart':
      case 'wishlist':
        return (
          <CartPage
            onNavigate={navigate}
            cartItems={cartItems}
            onUpdateCart={setCartItems}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            onNavigate={navigate}
            cartItems={cartItems}
          />
        );
      case 'dashboard':
      case 'admin':
        return (
          <DashboardPage onNavigate={navigate} />
        );
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
          />
        );
    }
  };

  if (!loaded) {
    return <LoadingScreen onComplete={() => setLoaded(true)} />;
  }

  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)}
        wishlistCount={wishlist.length}
      />

      {/* Page Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <Footer onNavigate={navigate} />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.3 }}
            className="toast"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

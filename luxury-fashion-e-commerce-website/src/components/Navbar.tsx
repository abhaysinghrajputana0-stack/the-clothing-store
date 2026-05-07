import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, X, Menu, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount: number;
  wishlistCount: number;
}

export default function Navbar({ currentPage, onNavigate, cartCount, wishlistCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Collections', page: 'collections' },
    { label: 'Editorial', page: 'home' },
    { label: 'Boutique', page: 'products' },
    { label: 'Atelier', page: 'home' },
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[9990] transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="flex items-center justify-between px-6 md:px-12 h-16 md:h-20">
          {/* Left nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 2).map(link => (
              <button
                key={link.label}
                onClick={() => onNavigate(link.page)}
                className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} strokeWidth={1} />
          </button>

          {/* Logo - Center */}
          <button
            onClick={() => onNavigate('home')}
            className="absolute left-1/2 transform -translate-x-1/2"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', fontWeight: 600, letterSpacing: '0.35em', color: '#fff', textTransform: 'uppercase' }}
          >
            AETERNA
          </button>

          {/* Right nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(2).map(link => (
              <button
                key={link.label}
                onClick={() => onNavigate(link.page)}
                className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 md:gap-5 ml-auto md:ml-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex nav-link items-center gap-2"
            >
              <Search size={14} strokeWidth={1.5} />
              <span className="text-[0.55rem] tracking-widest">Search</span>
            </button>
            
            <button onClick={() => onNavigate('wishlist')} className="relative text-white/70 hover:text-white transition-colors">
              <Heart size={16} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-white text-black text-[0.45rem] flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button onClick={() => onNavigate('cart')} className="relative text-white/70 hover:text-white transition-colors">
              <ShoppingBag size={16} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-white text-black text-[0.45rem] flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                className="text-white/70 hover:text-white transition-colors flex items-center gap-1"
                onClick={() => setUserDropdown(!userDropdown)}
              >
                <User size={16} strokeWidth={1.5} />
                <ChevronDown size={10} strokeWidth={1.5} />
              </button>
              <AnimatePresence>
                {userDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-8 glass-card-dark min-w-[160px] py-2"
                    style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    {[
                      { label: 'My Account', page: 'dashboard' },
                      { label: 'Orders', page: 'dashboard' },
                      { label: 'Wishlist', page: 'wishlist' },
                      { label: 'Admin Panel', page: 'admin' },
                    ].map(item => (
                      <button
                        key={item.label}
                        onClick={() => { onNavigate(item.page); setUserDropdown(false); }}
                        className="w-full text-left px-4 py-2.5 text-[0.6rem] tracking-widest uppercase text-white/50 hover:text-white hover:bg-white/5 transition-all"
                      >
                        {item.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9995] flex items-center justify-center"
            style={{ background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <button
              className="absolute top-8 right-10 text-white/40 hover:text-white transition-colors"
              onClick={() => setSearchOpen(false)}
            >
              <X size={20} strokeWidth={1} />
            </button>
            <div className="w-full max-w-2xl px-8">
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', marginBottom: '24px', textTransform: 'uppercase' }}>
                Search the Atelier
              </div>
              <input
                autoFocus
                type="text"
                placeholder="Overcoat, trousers, boots..."
                className="luxury-input"
                style={{ fontSize: '1.5rem', letterSpacing: '0.05em', textTransform: 'none', fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
              />
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.2)', marginTop: '0' }} />
              <div className="flex gap-6 mt-8 flex-wrap">
                {['Outerwear', 'Footwear', 'Accessories', 'New Arrivals'].map(tag => (
                  <span key={tag} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', cursor: 'pointer' }}
                    className="hover:text-white transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="mobile-menu"
          >
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              <X size={24} strokeWidth={1} />
            </button>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', letterSpacing: '0.3em', color: '#fff', marginBottom: '48px' }}>
              AETERNA
            </div>
            <div className="flex flex-col items-center gap-8">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Collections', page: 'collections' },
                { label: 'Products', page: 'products' },
                { label: 'Cart', page: 'cart' },
                { label: 'Dashboard', page: 'dashboard' },
              ].map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  onClick={() => { onNavigate(item.page); setMobileOpen(false); }}
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 300, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.7)' }}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

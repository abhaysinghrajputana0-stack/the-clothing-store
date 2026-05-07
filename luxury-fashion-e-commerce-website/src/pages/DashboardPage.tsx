import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, ShoppingBag, Heart, BarChart2, Package, Settings, Plus } from 'lucide-react';

interface Props {
  onNavigate?: (page: string) => void;
}

const revenueData = [65, 80, 55, 90, 75, 85, 70, 95, 80, 100, 88, 92];
const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

function RevenueChart() {
  const maxVal = Math.max(...revenueData);
  return (
    <div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '16px' }}>
        Revenue Performance
      </div>
      <div className="flex items-end gap-2" style={{ height: '120px', marginBottom: '8px' }}>
        {revenueData.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(v / maxVal) * 100}%` }}
              transition={{ delay: i * 0.05, duration: 0.8, ease: 'easeOut' }}
              className="w-full chart-bar"
              style={{ minHeight: '4px' }}
            />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.4rem', color: 'rgba(255,255,255,0.2)' }}>{months[i]}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-8">
        <div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '4px' }}>Total Revenue</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: '#b8964e', fontWeight: 400 }}>€412,800.00</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '4px' }}>Avg. Order Value</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: '#fff', fontWeight: 400 }}>€1,240.00</div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage({ onNavigate: _onNavigate }: Props) {
  const [activeTab, setActiveTab] = useState('profile');
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Outerwear', price: '', description: '' });
  const [productAdded, setProductAdded] = useState(false);

  const sidebarItems = [
    { id: 'profile', label: 'Profile', icon: User, section: 'ACCOUNT' },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, section: '' },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, section: '' },
    { id: 'analytics', label: 'Analytics', icon: BarChart2, section: 'MANAGEMENT' },
    { id: 'inventory', label: 'Inventory', icon: Package, section: '' },
    { id: 'settings', label: 'Settings', icon: Settings, section: '' },
  ];

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setProductAdded(true);
    setNewProduct({ name: '', category: 'Outerwear', price: '', description: '' });
    setTimeout(() => setProductAdded(false), 2500);
  };

  const orders = [
    { id: 'AEB218', name: 'Sculpted Wool Overcoat', price: 2450, status: 'Delivered', date: 'Nov 12', image: '/images/product-coat.jpg' },
    { id: 'AEB104', name: 'Linear Tailored Trousers', price: 890, status: 'Processing', date: 'Nov 18', image: '/images/product-blazer.jpg' },
    { id: 'AEB097', name: 'Facet Silver Ring', price: 350, status: 'Shipped', date: 'Nov 20', image: '/images/collection-accessories.jpg' },
  ];

  const inventory = [
    { name: 'Essential Tee / White', stock: 2, image: '/images/brand-story.jpg' },
    { name: 'Brutalist Boot / Black', stock: 1, image: '/images/collection-streetwear.jpg' },
    { name: 'Soft-Shoulder Blazer', stock: 5, image: '/images/product-blazer.jpg' },
    { name: 'Monolith Overcoat', stock: 8, image: '/images/product-coat.jpg' },
  ];

  return (
    <div style={{ background: '#080808', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="hidden md:flex flex-col" style={{ width: '200px', borderRight: '1px solid rgba(255,255,255,0.05)', padding: '32px 0', flexShrink: 0 }}>
          {sidebarItems.map((item, i) => {
            const prevItem = sidebarItems[i - 1];
            const showSection = item.section && (!prevItem || prevItem.section !== item.section);
            return (
              <div key={item.id}>
                {showSection && (
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', padding: '20px 24px 8px', marginTop: i > 0 ? '8px' : '0' }}>
                    {item.section}
                  </div>
                )}
                <button
                  onClick={() => setActiveTab(item.id)}
                  className="w-full flex items-center gap-3 px-6 py-3 transition-all"
                  style={{
                    background: activeTab === item.id ? 'rgba(255,255,255,0.04)' : 'transparent',
                    borderLeft: activeTab === item.id ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent',
                  }}
                >
                  <item.icon size={14} strokeWidth={1.5} style={{ color: activeTab === item.id ? '#fff' : 'rgba(255,255,255,0.3)' }} />
                  <span style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', letterSpacing: '0.15em',
                    color: activeTab === item.id ? '#fff' : 'rgba(255,255,255,0.3)',
                    textTransform: 'uppercase'
                  }}>
                    {item.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 px-8 md:px-12 py-12">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>
                Client Dashboard
              </h1>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em', marginBottom: '40px' }}>
                Welcome back, Adrian. Explore your curated selection and manage your architectural wardrobe.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Profile Card */}
                <div className="glass-card p-8 flex flex-col md:flex-row items-center gap-8">
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#222', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(255,255,255,0.1)' }}>
                    <img src="/images/hero-bg.jpg" alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>Adrian Arnault</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.25em', color: '#b8964e', textTransform: 'uppercase', marginBottom: '20px' }}>Platinum Member</div>
                    <div className="flex gap-10">
                      <div className="text-center">
                        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', color: '#fff' }}>24</div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Orders</div>
                      </div>
                      <div className="text-center">
                        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', color: '#fff' }}>12</div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Wishlist</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="glass-card p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Recent Orders</div>
                    <button style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }} className="hover:text-white transition-colors">View All</button>
                  </div>
                  <div className="flex flex-col gap-4">
                    {orders.slice(0, 2).map(order => (
                      <div key={order.id} className="flex items-center gap-4">
                        <div style={{ width: '48px', aspectRatio: '3/4', overflow: 'hidden', background: '#1a1a1a', flexShrink: 0 }}>
                          <img src={order.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '2px' }}>
                            Order #{order.id}
                          </div>
                          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', fontWeight: 400, color: '#fff', marginBottom: '2px' }}>{order.name}</div>
                          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.15em', color: order.status === 'Delivered' ? '#4ade80' : 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>
                            {order.status} — {order.date}
                          </div>
                        </div>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#fff' }}>€{order.price.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 500, color: '#fff', marginBottom: '4px' }}>
                    Atelier Insights
                  </h1>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 200, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>
                    Administrative control and global logistics tracking.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('inventory')}
                  className="btn-luxury-ghost flex items-center gap-2"
                  style={{ padding: '10px 20px' }}
                >
                  <Plus size={14} strokeWidth={1} />
                  <span>Add New Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {[
                  { label: 'Total Revenue', val: '€412,800', change: '+18.4%' },
                  { label: 'Orders This Month', val: '334', change: '+12.1%' },
                  { label: 'Active Clients', val: '1,248', change: '+5.7%' },
                ].map(card => (
                  <div key={card.label} className="glass-card p-6">
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '8px' }}>{card.label}</div>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', color: '#fff', marginBottom: '4px' }}>{card.val}</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', color: '#4ade80', letterSpacing: '0.1em' }}>{card.change} vs last month</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 glass-card p-8">
                  <RevenueChart />
                </div>
                <div className="glass-card p-6">
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '16px' }}>
                    Low Inventory Alerts
                  </div>
                  <div className="flex flex-col gap-4">
                    {inventory.filter(i => i.stock <= 5).map(item => (
                      <div key={item.name} className="flex items-center gap-3">
                        <div style={{ width: '40px', height: '40px', overflow: 'hidden', background: '#1a1a1a', flexShrink: 0 }}>
                          <img src={item.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 300, color: '#fff', marginBottom: '2px' }}>{item.name}</div>
                          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', color: item.stock <= 2 ? '#ef4444' : '#f59e0b', letterSpacing: '0.1em' }}>
                            {item.stock} Units Left
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginTop: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '2px' }}
                    className="hover:text-white transition-colors">
                    Manage All Stock
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Inventory / Add Product Tab */}
          {activeTab === 'inventory' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 500, color: '#fff', marginBottom: '40px' }}>
                Curate New Piece
              </h1>
              <div className="glass-card p-8 md:p-12 max-w-2xl">
                <form onSubmit={handleAddProduct} className="flex flex-col gap-8">
                  <div>
                    <label className="form-label">Product Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Oversized Silk Shirt"
                      className="luxury-input"
                      style={{ fontSize: '0.9rem', textTransform: 'none', letterSpacing: '0.03em', fontFamily: 'Cormorant Garamond, serif' }}
                      value={newProduct.name}
                      onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <label className="form-label">Category</label>
                      <select
                        className="luxury-input"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        value={newProduct.category}
                        onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                      >
                        {['Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories', 'Jewelry'].map(c => (
                          <option key={c} value={c} style={{ background: '#111' }}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Price (€)</label>
                      <input
                        type="number"
                        placeholder="1200"
                        className="luxury-input"
                        value={newProduct.price}
                        onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Narrative Description</label>
                    <textarea
                      placeholder="Describe the architectural intent and materiality..."
                      className="luxury-input"
                      style={{ minHeight: '100px', resize: 'none', paddingTop: '12px' }}
                      value={newProduct.description}
                      onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn-luxury">
                    <span>{productAdded ? '✓ Published to Atelier' : 'Publish to Atelier'}</span>
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 500, color: '#fff', marginBottom: '40px' }}>Order History</h1>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {orders.map(order => (
                  <div key={order.id} className="flex items-center gap-6 py-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ width: '60px', aspectRatio: '3/4', overflow: 'hidden', background: '#1a1a1a', flexShrink: 0 }}>
                      <img src={order.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '4px' }}>Order #{order.id}</div>
                      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>{order.name}</div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.15em', color: order.status === 'Delivered' ? '#4ade80' : order.status === 'Processing' ? '#f59e0b' : '#60a5fa', textTransform: 'uppercase' }}>
                        {order.status} — {order.date}
                      </div>
                    </div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: '#fff' }}>€{order.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 500, color: '#fff', marginBottom: '40px' }}>Account Settings</h1>
              <div className="glass-card p-8 max-w-xl">
                <div className="flex flex-col gap-8">
                  {[
                    { label: 'Full Name', placeholder: 'Adrian Arnault' },
                    { label: 'Email Address', placeholder: 'a.arnault@maison.fr' },
                    { label: 'Phone', placeholder: '+33 6 00 00 00 00' },
                  ].map(field => (
                    <div key={field.label}>
                      <label className="form-label">{field.label}</label>
                      <input type="text" placeholder={field.placeholder} className="luxury-input" />
                    </div>
                  ))}
                  <button className="btn-luxury" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 500, color: '#fff', marginBottom: '40px' }}>Saved Pieces</h1>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { name: 'Monolith Overcoat', price: 3400, image: '/images/product-coat.jpg' },
                  { name: 'Archaic Structure Blazer', price: 2450, image: '/images/product-blazer.jpg' },
                  { name: 'Vector Leather Boots', price: 880, image: '/images/collection-streetwear.jpg' },
                ].map(p => (
                  <div key={p.name}>
                    <div className="img-zoom mb-3" style={{ aspectRatio: '3/4', overflow: 'hidden', background: '#111' }}>
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>{p.name}</div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)' }}>€{p.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

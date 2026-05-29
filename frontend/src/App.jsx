import React, { useState, useEffect } from 'react';
import { UserProvider } from './context/UserContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';

// Pages
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';

// Icons for Footer
import { Mail, Phone, MapPin, ShieldCheck, HelpCircle } from 'lucide-react';

const AppContent = () => {
  // SPA View Routing States
  const [view, setView] = useState('home'); // 'home' | 'products' | 'details' | 'cart' | 'checkout' | 'success' | 'orders'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Curated Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // Sync body theme classes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // View state handlers
  const handleViewDetails = (productId) => {
    setSelectedProductId(productId);
    setView('details');
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setSearchQuery(''); // Reset search when clicking category
    setView('products');
  };

  const handleSearchSubmit = (query) => {
    setSearchQuery(query);
    setSelectedCategory(''); // Reset category when searching
    setView('products');
  };

  const handleOrderPlaced = (order) => {
    setActiveOrder(order);
    setView('success');
  };

  // Dynamic View Switch Router
  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <Home 
            onViewChange={setView} 
            onCategorySelect={handleCategorySelect} 
            onViewDetails={handleViewDetails} 
          />
        );
      case 'products':
        return (
          <ProductListing 
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onViewDetails={handleViewDetails}
            onResetSearch={() => setSearchQuery('')}
          />
        );
      case 'details':
        return (
          <ProductDetails 
            productId={selectedProductId} 
            onViewChange={setView} 
            onViewDetails={handleViewDetails} 
          />
        );
      case 'cart':
        return (
          <Cart onViewChange={setView} />
        );
      case 'checkout':
        return (
          <Checkout 
            onViewChange={setView} 
            onOrderPlaced={handleOrderPlaced} 
          />
        );
      case 'success':
        return (
          <OrderSuccess 
            order={activeOrder} 
            onViewChange={setView} 
          />
        );
      case 'orders':
        return (
          <Orders onViewChange={setView} />
        );
      default:
        return (
          <Home 
            onViewChange={setView} 
            onCategorySelect={handleCategorySelect} 
            onViewDetails={handleViewDetails} 
          />
        );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      
      {/* Ambient background glowing particles */}
      <div className="glow-particle-1" />
      <div className="glow-particle-2" />

      {/* Navbar header */}
      <Navbar 
        activeView={view} 
        onViewChange={setView} 
        onSearchSubmit={handleSearchSubmit} 
        onCartOpen={() => setIsCartOpen(true)} 
        isDarkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(prev => !prev)}
      />

      {/* Main Pages Container */}
      <main className="container" style={{ flexGrow: 1, padding: '2rem 1.5rem' }}>
        {renderView()}
      </main>

      {/* CartDrawer sliding overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onViewChange={setView} 
      />

      {/* Secure floating Toasts */}
      <Toast />

      {/* Premium responsive Footer */}
      <footer 
        className="glass"
        style={{
          marginTop: 'auto',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'hsl(var(--card))',
          padding: '3rem 0 2rem 0',
          transition: 'background-color var(--transition-normal)'
        }}
      >
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2rem'
        }}>
          
          {/* Logo & Slogan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'hsl(var(--primary))', fontWeight: 800 }}>FreshCart</h3>
            <p style={{ fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.5 }}>
              Premium modern organic shopping experience. Delivering top-tier handpicked farm produce, fresh bakery selections, and sustainably raised meats right to your kitchen.
            </p>
          </div>

          {/* Quick links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Quick Shop</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
              <span onClick={() => handleCategorySelect(1)} style={{ cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }} className="hover-underline">Fruits & Vegetables</span>
              <span onClick={() => handleCategorySelect(2)} style={{ cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }} className="hover-underline">Daily Bakery & Bread</span>
              <span onClick={() => handleCategorySelect(3)} style={{ cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }} className="hover-underline">Dairy & Fresh Eggs</span>
              <span onClick={() => handleCategorySelect(4)} style={{ cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }} className="hover-underline">Meat & Catch Seafood</span>
            </div>
          </div>

          {/* Value Props Support */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Our Assurances</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))' }}>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <ShieldCheck size={16} color="hsl(var(--primary))" />
                <span>Handpicked Inspection</span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <HelpCircle size={16} color="hsl(var(--primary))" />
                <span>24/7 Secure Inquiries</span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <MapPin size={16} color="hsl(var(--primary))" />
                <span>Local Eco-friendly Farming</span>
              </div>
            </div>
          </div>

          {/* Direct Support */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Contact Fresh Support</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))' }}>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <Mail size={16} />
                <span>support@freshcart.com</span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <Phone size={16} />
                <span>+1 (800) 555-FRESH</span>
              </div>
            </div>
          </div>

        </div>

        {/* copyright row */}
        <div className="container" style={{
          borderTop: '1px solid hsl(var(--border))',
          paddingTop: '1.5rem',
          textAlign: 'center',
          fontSize: '0.78rem',
          color: 'hsl(var(--muted-foreground))'
        }}>
          &copy; {new Date().getFullYear()} FreshCart E-Commerce. Built with Vite, React, and modular Vanilla CSS. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

const App = () => {
  return (
    <UserProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </UserProvider>
  );
};

export default App;

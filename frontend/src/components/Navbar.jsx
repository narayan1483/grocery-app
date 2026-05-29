import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBasket, Search, History, Home as HomeIcon, Store, Leaf, Sun, Moon } from 'lucide-react';

const Navbar = ({ activeView, onViewChange, onSearchSubmit, onCartOpen, isDarkMode, onToggleDarkMode }) => {
  const { cartItemCount, cartSubtotal, cartBump } = useCart();
  const [localSearch, setLocalSearch] = React.useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit(localSearch);
    onViewChange('products');
  };

  return (
    <header className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '1rem 0',
      borderBottom: '1px solid var(--glass-border)',
      transition: 'background-color var(--transition-normal)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        {/* Logo */}
        <div 
          onClick={() => {
            setLocalSearch('');
            onSearchSubmit('');
            onViewChange('home');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            fontFamily: 'var(--font-header)',
            fontSize: '1.5rem',
            fontWeight: 800,
            color: 'hsl(var(--primary))'
          }}
        >
          <Leaf size={28} fill="hsl(var(--primary))" style={{ transform: 'rotate(-15deg)' }} />
          <span>Fresh<span style={{ color: 'hsl(var(--foreground))' }}>Cart</span></span>
        </div>

        {/* Search Bar */}
        <form 
          onSubmit={handleSearchSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'hsl(var(--muted))',
            borderRadius: '9999px',
            padding: '0.25rem 0.5rem 0.25rem 1rem',
            width: '100%',
            maxWidth: '450px',
            flex: '1 1 300px',
            border: '1.5px solid transparent',
            transition: 'border-color var(--transition-fast)'
          }}
          className="search-container"
        >
          <Search size={18} color="hsl(var(--muted-foreground))" style={{ marginRight: '0.5rem' }} />
          <input 
            type="text" 
            placeholder="Search fresh groceries (e.g. apple, sourdough, steak)..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              width: '100%',
              fontSize: '0.9rem',
              padding: '0.4rem 0'
            }}
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{
              padding: '0.4rem 1.2rem',
              borderRadius: '9999px',
              fontSize: '0.85rem'
            }}
          >
            Search
          </button>
        </form>

        {/* Navigation Actions */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <button 
            onClick={() => {
              setLocalSearch('');
              onSearchSubmit('');
              onViewChange('home');
            }}
            className={`btn ${activeView === 'home' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.9rem',
              borderRadius: '9999px'
            }}
          >
            <HomeIcon size={16} />
            <span style={{ display: 'none', md: 'inline' }}>Home</span>
          </button>

          <button 
            onClick={() => {
              setLocalSearch('');
              onSearchSubmit('');
              onViewChange('products');
            }}
            className={`btn ${activeView === 'products' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.9rem',
              borderRadius: '9999px'
            }}
          >
            <Store size={16} />
            <span>Shop</span>
          </button>

          <button 
            onClick={() => onViewChange('orders')}
            className={`btn ${activeView === 'orders' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.9rem',
              borderRadius: '9999px'
            }}
          >
            <History size={16} />
            <span>Orders</span>
          </button>

          {/* Glowing Dark Mode / Light Mode Toggle */}
          <button 
            type="button"
            onClick={onToggleDarkMode}
            className="btn btn-outline btn-icon"
            style={{
              borderRadius: '50%',
              width: '2.5rem',
              height: '2.5rem',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isDarkMode ? 'hsl(var(--secondary))' : 'hsl(var(--muted-foreground))',
              borderColor: isDarkMode ? 'hsl(var(--secondary))' : 'hsl(var(--border))',
              boxShadow: isDarkMode ? '0 0 10px rgba(245, 158, 11, 0.2)' : 'none',
              transition: 'all var(--transition-fast)'
            }}
            title="Toggle Visual Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Cart Floating Button */}
          <button 
            onClick={onCartOpen}
            className={`btn btn-primary ${cartBump ? 'cart-bump' : ''}`}
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '9999px',
              position: 'relative',
              fontSize: '0.9rem',
              boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.35)'
            }}
          >
            <ShoppingBasket size={18} />
            <span>Cart</span>
            {cartItemCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: 'hsl(var(--secondary))',
                color: '#1e293b',
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 800,
                border: '2px solid white'
              }}>
                {cartItemCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { Filter, EyeOff, RotateCcw, SearchX } from 'lucide-react';

const ProductListing = ({ searchQuery, selectedCategory, onCategoryChange, onViewDetails, onResetSearch }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hideOutOfStock, setHideOutOfStock] = useState(false);
  const [priceRange, setPriceRange] = useState(25); // Max price limit slider

  useEffect(() => {
    const fetchCatalogData = async () => {
      setIsLoading(true);
      try {
        const [prods, cats] = await Promise.all([
          api.getProducts(searchQuery, selectedCategory),
          api.getCategories()
        ]);
        setProducts(prods);
        setCategories(cats);
      } catch (error) {
        console.error('Error fetching catalog products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCatalogData();
  }, [searchQuery, selectedCategory]);

  // Apply frontend-only filters (out of stock, price range slider)
  const filteredProducts = products.filter(prod => {
    if (hideOutOfStock && prod.stock <= 0) return false;
    if (prod.price > priceRange) return false;
    return true;
  });

  const activeCategoryObject = categories.find(c => c.id === parseInt(selectedCategory, 10));

  const handleResetAll = () => {
    onResetSearch();
    onCategoryChange('');
    setHideOutOfStock(false);
    setPriceRange(25);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1.5rem 0 4rem 0' }} className="fade-in">
      
      {/* Title Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Browse Groceries</h1>
        <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.95rem' }}>
          {isLoading ? 'Loading fresh items...' : `Showing ${filteredProducts.length} premium quality products`}
        </p>
      </div>

      {/* Catalog Layout Split */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        gap: '2.5rem',
        alignItems: 'start',
        position: 'relative'
      }}
      className="catalog-container"
      >
        
        {/* Responsive CSS handled: let's keep styling clean and inline-friendly for lists */}
        {/* Sidebar Filters */}
        <aside 
          className="glass"
          style={{
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
            position: 'sticky',
            top: '90px'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.75rem' }}>
            <Filter size={18} color="hsl(var(--primary))" />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Filter Catalog</h2>
          </div>

          {/* Categories Pill List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Category
            </h3>
            <button 
              onClick={() => onCategoryChange('')}
              className="btn"
              style={{
                justifyContent: 'flex-start',
                padding: '0.5rem 0.75rem',
                fontSize: '0.875rem',
                backgroundColor: selectedCategory === '' ? 'hsl(var(--primary-light))' : 'transparent',
                color: selectedCategory === '' ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                borderRadius: 'var(--radius-sm)',
                fontWeight: selectedCategory === '' ? 700 : 500,
                border: 'none',
                textAlign: 'left'
              }}
            >
              All Categories
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className="btn"
                style={{
                  justifyContent: 'flex-start',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.875rem',
                  backgroundColor: parseInt(selectedCategory, 10) === cat.id ? 'hsl(var(--primary-light))' : 'transparent',
                  color: parseInt(selectedCategory, 10) === cat.id ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: parseInt(selectedCategory, 10) === cat.id ? 700 : 500,
                  border: 'none',
                  textAlign: 'left'
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Price Range Filter Slider */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Max Price
              </h3>
              <span style={{ fontWeight: 800, color: 'hsl(var(--primary))', fontSize: '0.9rem' }}>
                ${priceRange.toFixed(2)}
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="25" 
              step="0.5"
              value={priceRange} 
              onChange={(e) => setPriceRange(parseFloat(e.target.value))}
              style={{
                width: '100%',
                accentColor: 'hsl(var(--primary))',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
              <span>$1.00</span>
              <span>$25.00</span>
            </div>
          </div>

          {/* Toggle Availability Switch */}
          <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', gap: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid hsl(var(--border))' }}>
            <input 
              type="checkbox" 
              id="hideOutOfStock"
              checked={hideOutOfStock}
              onChange={(e) => setHideOutOfStock(e.target.checked)}
              style={{
                width: '18px',
                height: '18px',
                accentColor: 'hsl(var(--primary))',
                cursor: 'pointer'
              }}
            />
            <label 
              htmlFor="hideOutOfStock" 
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <EyeOff size={14} color="hsl(var(--muted-foreground))" />
              <span>Hide Out of Stock</span>
            </label>
          </div>

          {/* Reset Filters Shortcut */}
          <button 
            onClick={handleResetAll}
            className="btn btn-outline"
            style={{
              padding: '0.6rem 1rem',
              fontSize: '0.85rem',
              width: '100%',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem'
            }}
          >
            <RotateCcw size={14} />
            <span>Reset Filters</span>
          </button>
        </aside>

        {/* Catalog Grid Area */}
        <main style={{ flexGrow: 1 }}>
          
          {/* Active filter markers (Tag helpers) */}
          {(searchQuery || selectedCategory || hideOutOfStock || priceRange < 25) && (
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>
                Active Filters:
              </span>
              
              {searchQuery && (
                <span className="badge badge-primary">
                  Search: "{searchQuery}"
                </span>
              )}
              
              {activeCategoryObject && (
                <span className="badge badge-primary">
                  Category: {activeCategoryObject.name}
                </span>
              )}
              
              {priceRange < 25 && (
                <span className="badge badge-primary">
                  Under: ${priceRange.toFixed(2)}
                </span>
              )}

              {hideOutOfStock && (
                <span className="badge badge-primary">
                  In-Stock Only
                </span>
              )}

              <button 
                onClick={handleResetAll}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ef4444',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: '0.1rem 0.25rem',
                  textDecoration: 'underline'
                }}
              >
                Clear All
              </button>
            </div>
          )}

          {/* Results Render */}
          {isLoading ? (
            <SkeletonLoader count={6} />
          ) : filteredProducts.length === 0 ? (
            /* Empty Search/Filter State */
            <div 
              className="glass fade-in"
              style={{
                padding: '4rem 2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem'
              }}
            >
              <div style={{
                color: 'hsl(var(--muted-foreground))',
                backgroundColor: 'hsl(var(--muted))',
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.5rem'
              }}>
                <SearchX size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>No products matched your criteria</h3>
              <p style={{
                fontSize: '0.9rem',
                color: 'hsl(var(--muted-foreground))',
                maxWidth: '360px',
                lineHeight: 1.5
              }}>
                We couldn't find any products matching those filters. Try searching for broader terms or clearing active filters.
              </p>
              <button 
                onClick={handleResetAll}
                className="btn btn-primary"
                style={{
                  marginTop: '0.5rem',
                  padding: '0.6rem 1.5rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <RotateCcw size={16} />
                <span>Reset Catalog View</span>
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map(prod => (
                <ProductCard 
                  key={prod.id} 
                  product={prod} 
                  onViewDetails={onViewDetails} 
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Styled Responsive overrides using standard media selectors built into head if needed,
          but this flex and grid structure naturally supports stacking seamlessly! */}
    </div>
  );
};

export default ProductListing;

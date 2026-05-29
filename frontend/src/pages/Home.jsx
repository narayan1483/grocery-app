import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { Apple, Croissant, Egg, Fish, Cookie, ArrowRight, Truck, ShieldCheck, Sparkles } from 'lucide-react';

const Home = ({ onViewChange, onCategorySelect, onViewDetails }) => {
  const [popularProducts, setPopularProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Map backend icon strings to Lucide components
  const categoryIcons = {
    Apple: <Apple size={24} />,
    Croissant: <Croissant size={24} />,
    Egg: <Egg size={24} />,
    Fish: <Fish size={24} />,
    Cookie: <Cookie size={24} />
  };

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [prods, cats] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ]);
        
        // Filter popular products on home screen
        setPopularProducts(prods.filter(p => p.isPopular).slice(0, 4));
        setCategories(cats);
      } catch (error) {
        console.error('Failed to load home page content:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadHomeData();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', paddingBottom: '4rem' }} className="fade-in">
      
      {/* Hero Banner Section */}
      <section 
        className="glass float-slow"
        style={{
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, hsl(var(--primary-light)) 0%, #ffffff 100%)',
          padding: '3rem 2.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem',
          marginTop: '1.5rem',
          border: '1px solid var(--glass-border)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Glow decoration */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1.25rem', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge badge-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Sparkles size={12} fill="hsl(var(--primary))" />
              <span>100% Organic & Handpicked</span>
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.25rem)',
            lineHeight: 1.15,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'hsl(var(--foreground))'
          }}>
            Fresh Groceries <br />
            <span style={{ color: 'hsl(var(--primary))' }}>Delivered To Your Door</span>
          </h1>

          <p style={{
            fontSize: '1.05rem',
            color: 'hsl(var(--muted-foreground))',
            lineHeight: 1.5,
            maxWidth: '480px'
          }}>
            Experience fresh, handpicked farm veggies, daily baked sourdough, prime grass-fed cuts, and organic pantry items shipped instantly to you.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            <button 
              onClick={() => onViewChange('products')}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 1.75rem',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)'
              }}
            >
              <span>Shop Groceries</span>
              <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => {
                onCategorySelect(1); // Jump to Fruits & Vegetables
                onViewChange('products');
              }}
              className="btn btn-outline"
              style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}
            >
              Fresh Harvest
            </button>
          </div>
        </div>

        {/* Hero Image Illustration */}
        <div style={{
          display: 'none',
          lg: 'block',
          width: '320px',
          height: '320px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          backgroundColor: '#e6f7f0',
          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)',
          flexShrink: 0,
          border: '4px solid white'
        }}
        className="hero-image-box"
        >
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80" 
            alt="Fresh Organic Vegetables"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* Feature Value Props Section */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.5rem',
        marginTop: '-0.5rem'
      }}>
        {[
          { icon: <Truck size={24} color="hsl(var(--primary))" />, title: "Free & Fast Delivery", desc: "Free delivery on all orders over $35, delivered fresh within hours." },
          { icon: <ShieldCheck size={24} color="hsl(var(--primary))" />, title: "Quality Guarantee", desc: "100% satisfaction or your money back. Freshness carefully inspected." },
          { icon: <Sparkles size={24} color="hsl(var(--primary))" />, title: "Curated Selections", desc: "Direct relations with local organic farmers and sustainable suppliers." }
        ].map((prop, idx) => (
          <div 
            key={idx}
            className="glass"
            style={{
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
              border: '1px solid var(--border)'
            }}
          >
            <div style={{
              backgroundColor: 'hsl(var(--primary-light))',
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              {prop.icon}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{prop.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.4 }}>{prop.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Category Selection Carousel Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'hsl(var(--primary))', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Categories
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Browse by Category</h2>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '1rem'
        }}>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{ height: '110px', borderRadius: 'var(--radius-md)' }} className="skeleton" />
            ))
          ) : (
            categories.map(cat => (
              <div 
                key={cat.id}
                onClick={() => {
                  onCategorySelect(cat.id);
                  onViewChange('products');
                }}
                className="hover-scale"
                style={{
                  backgroundColor: 'white',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.5rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  cursor: 'pointer',
                  textAlign: 'center',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.01)'
                }}
              >
                <div style={{
                  color: 'hsl(var(--primary))',
                  backgroundColor: 'hsl(var(--primary-light))',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {categoryIcons[cat.icon] || <Apple size={24} />}
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{cat.name}</span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Featured / Popular Products Grid */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'hsl(var(--primary))', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Organic Freshness
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Popular Items</h2>
          </div>
          <button 
            onClick={() => {
              onCategorySelect('');
              onViewChange('products');
            }}
            className="btn btn-outline"
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            <span>See All Products</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {isLoading ? (
          <SkeletonLoader count={4} />
        ) : (
          <div className="product-grid">
            {popularProducts.map(prod => (
              <ProductCard 
                key={prod.id} 
                product={prod} 
                onViewDetails={onViewDetails} 
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import SkeletonLoader from '../components/SkeletonLoader';
import ProductCard from '../components/ProductCard';
import { Star, ShoppingCart, ArrowLeft, Plus, Minus, ShieldCheck, CornerDownLeft, Sparkles } from 'lucide-react';

const ProductDetails = ({ productId, onViewChange, onViewDetails }) => {
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      try {
        const prod = await api.getProductById(productId);
        setProduct(prod);

        // Fetch related recommendations in same category (exclude current product)
        const allProds = await api.getProducts('', prod.categoryId);
        setRecommendations(allProds.filter(p => p.id !== prod.id).slice(0, 3));
      } catch (error) {
        console.error('Failed to load product details:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
    setQuantity(1); // Reset quantity selector
  }, [productId]);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (isLoading) {
    return <SkeletonLoader type="details" />;
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }} className="fade-in">
        <h2>Product Not Found</h2>
        <button onClick={() => onViewChange('products')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Shop
        </button>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 15;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', padding: '1.5rem 0 4rem 0' }} className="fade-in">
      
      {/* Back Button trigger */}
      <div>
        <button 
          onClick={() => onViewChange('products')}
          className="btn btn-outline"
          style={{
            padding: '0.4rem 1rem',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </button>
      </div>

      {/* Main Details Section */}
      <section 
        className="glass"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          padding: '2.5rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)'
        }}
      >
        {/* Product Zoom Image Container */}
        <div style={{
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          backgroundColor: 'hsl(var(--muted))',
          height: '400px',
          boxShadow: '0 8px 16px -5px rgba(0,0,0,0.05)',
          border: '1px solid hsl(var(--border))'
        }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80';
            }}
          />
        </div>

        {/* Text descriptions and triggers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Badge indicator */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge badge-primary">{product.unit}</span>
            {product.isPopular && <span className="badge badge-secondary">Popular Item</span>}
            {isOutOfStock ? (
              <span className="badge badge-danger">Out of stock</span>
            ) : isLowStock ? (
              <span className="badge badge-danger" style={{ backgroundColor: '#fffbeb', color: '#b45309', border: '1px solid #fde68a' }}>
                Only {product.stock} items left!
              </span>
            ) : null}
          </div>

          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1.2 }}>{product.name}</h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.1rem', color: 'hsl(var(--secondary))' }}>
              <Star size={16} fill="hsl(var(--secondary))" />
              <span style={{ fontWeight: 800, color: 'hsl(var(--foreground))', fontSize: '0.95rem' }}>
                {product.rating}
              </span>
            </div>
            <span style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.85rem' }}>• Customer Verified</span>
          </div>

          {/* Price Tag */}
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'hsl(var(--foreground))', padding: '0.5rem 0', borderY: '1px solid hsl(var(--border))' }}>
            ${product.price.toFixed(2)}
          </div>

          {/* Detailed description */}
          <p style={{
            fontSize: '0.95rem',
            color: 'hsl(var(--muted-foreground))',
            lineHeight: 1.6
          }}>
            {product.description}
          </p>

          {/* Form interaction row */}
          {!isOutOfStock && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', marginTop: '1rem' }}>
              
              {/* Quantity counter widget */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '1.5px solid hsl(var(--border))',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'white',
                padding: '0.2rem'
              }}>
                <button 
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="btn btn-outline btn-icon"
                  style={{ width: '2.25rem', height: '2.25rem', border: 'none' }}
                >
                  <Minus size={14} />
                </button>
                
                <span style={{
                  minWidth: '40px',
                  textAlign: 'center',
                  fontWeight: 800,
                  fontSize: '1rem'
                }}>
                  {quantity}
                </span>

                <button 
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock}
                  className="btn btn-outline btn-icon"
                  style={{ width: '2.25rem', height: '2.25rem', border: 'none' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to basket trigger */}
              <button 
                onClick={() => addToCart(product.id, quantity)}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 6px 20px -5px rgba(16, 185, 129, 0.4)',
                  flexGrow: 1,
                  maxWidth: '300px'
                }}
              >
                <ShoppingCart size={18} />
                <span>Add to Basket</span>
              </button>
            </div>
          )}

          {/* Secure value assurances */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            borderTop: '1px solid hsl(var(--border))',
            paddingTop: '1.25rem',
            marginTop: '1.25rem',
            fontSize: '0.85rem',
            color: 'hsl(var(--muted-foreground))'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="hsl(var(--primary))" />
              <span style={{ fontWeight: 600, color: 'hsl(var(--foreground))' }}>100% Quality Inspected:</span>
              <span>Direct cold-chain transportation handles extreme freshness.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CornerDownLeft size={16} color="hsl(var(--primary))" />
              <span style={{ fontWeight: 600, color: 'hsl(var(--foreground))' }}>Instant Return:</span>
              <span>Dissatisfied? Request instant returns within 24 hours.</span>
            </div>
          </div>

        </div>
      </section>

      {/* Category Recommendations Slider */}
      {recommendations.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'hsl(var(--primary))', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              You Might Also Like
            </span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Related Groceries</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {recommendations.map(prod => (
              <ProductCard 
                key={prod.id} 
                product={prod} 
                onViewDetails={onViewDetails} 
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetails;

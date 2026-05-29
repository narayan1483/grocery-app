import React from 'react';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, onViewDetails }) => {
  const { addToCart } = useCart();

  const handleCardClick = (e) => {
    // If the click is inside the "Add to Cart" button or its elements, don't trigger details
    if (e.target.closest('.add-to-cart-btn')) {
      return;
    }
    onViewDetails(product.id);
  };

  const isLowStock = product.stock > 0 && product.stock <= 15;
  const isOutOfStock = product.stock <= 0;

  return (
    <div 
      onClick={handleCardClick}
      className="hover-scale fade-in"
      style={{
        border: '1px solid hsl(var(--border))',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        backgroundColor: 'hsl(var(--card))',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '400px',
        position: 'relative',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
        transition: 'all var(--transition-normal)'
      }}
    >
      {/* Popular badge */}
      {product.isPopular && (
        <span 
          className="badge badge-secondary"
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            zIndex: 10
          }}
        >
          Popular
        </span>
      )}

      {/* Stock status badge */}
      {isOutOfStock ? (
        <span 
          className="badge badge-danger"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10
          }}
        >
          Sold Out
        </span>
      ) : isLowStock ? (
        <span 
          className="badge badge-danger"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            backgroundColor: '#fffbeb',
            color: '#b45309',
            border: '1px solid #fde68a'
          }}
        >
          Only {product.stock} Left
        </span>
      ) : null}

      {/* Product Image Container */}
      <div style={{
        height: '180px',
        width: '100%',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        backgroundColor: 'hsl(var(--muted))',
        marginBottom: '0.75rem'
      }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform var(--transition-slow)'
          }}
          onError={(e) => {
            // Fallback image in case the Unsplash URL doesn't load or user is offline
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80';
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        />
      </div>

      {/* Metadata */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
        flexGrow: 1
      }}>
        {/* Category placeholder lookups could map category ID, let's keep unit descriptive */}
        <span style={{
          fontSize: '0.8rem',
          color: 'hsl(var(--muted-foreground))',
          fontWeight: 600
        }}>
          {product.unit}
        </span>

        <h3 style={{
          fontSize: '1.05rem',
          fontWeight: 700,
          lineHeight: 1.3,
          color: 'hsl(var(--foreground))',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          height: '2.7rem' // Fixes line shifts
        }}>
          {product.name}
        </h3>

        {/* Rating and price line */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginTop: '0.25rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.1rem' }}>
            <Star size={14} fill="hsl(var(--secondary))" color="hsl(var(--secondary))" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{product.rating}</span>
          </div>
        </div>
      </div>

      {/* Purchase row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 'auto',
        paddingTop: '0.75rem',
        borderTop: '1px solid hsl(var(--border))'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{
            fontSize: '1.35rem',
            fontWeight: 800,
            color: 'hsl(var(--foreground))'
          }}>
            ${product.price.toFixed(2)}
          </span>
        </div>

        <button 
          onClick={() => addToCart(product.id, 1)}
          disabled={isOutOfStock}
          className="btn btn-primary add-to-cart-btn"
          style={{
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.85rem',
            gap: '0.4rem',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <ShoppingCart size={16} />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

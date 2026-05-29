import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, onViewChange }) => {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, isLoading } = useCart();

  if (!isOpen) return null;

  // Real-time Shipping fee calculation: Free above $35, else $4.99
  const SHIPPING_THRESHOLD = 35;
  const shippingFee = cartSubtotal >= SHIPPING_THRESHOLD ? 0 : 4.99;
  const totalAmount = cartSubtotal + shippingFee;

  const handleCheckoutClick = () => {
    onClose();
    onViewChange('checkout');
  };

  const handleShopClick = () => {
    onClose();
    onViewChange('products');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 2000,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)'
        }}
        className="fade-in"
      />

      {/* Drawer Panel */}
      <div 
        className="glass slide-in-right"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '440px',
          height: '100%',
          backgroundColor: 'hsl(var(--card))',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-10px 0 30px -5px rgba(0, 0, 0, 0.1)',
          borderLeft: '1px solid var(--glass-border)'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid hsl(var(--border))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={20} color="hsl(var(--primary))" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Your Basket</h2>
            <span style={{
              backgroundColor: 'hsl(var(--primary-light))',
              color: 'hsl(var(--primary))',
              padding: '0.1rem 0.5rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 800
            }}>
              {cart.items.length}
            </span>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'hsl(var(--muted-foreground))',
              padding: '0.25rem'
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable Items Container */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '1.5rem'
        }}>
          {cart.items.length === 0 ? (
            /* Empty State */
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '80%',
              textAlign: 'center',
              gap: '1rem'
            }} className="fade-in">
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: '2px dashed hsl(var(--border))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'hsl(var(--muted-foreground))',
                marginBottom: '0.5rem'
              }}>
                <ShoppingBag size={36} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Your basket is empty</h3>
              <p style={{
                fontSize: '0.875rem',
                color: 'hsl(var(--muted-foreground))',
                maxWidth: '280px',
                lineHeight: 1.4
              }}>
                Fresh fruits, vegetables, bakery delights, and organic snacks are waiting for you!
              </p>
              <button 
                onClick={handleShopClick}
                className="btn btn-primary"
                style={{
                  marginTop: '0.5rem',
                  padding: '0.6rem 1.5rem',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            /* Cart Items List */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cart.items.map(item => (
                <div 
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid hsl(var(--border))'
                  }}
                  className="fade-in"
                >
                  {/* Thumbnail */}
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    backgroundColor: 'hsl(var(--muted))',
                    flexShrink: 0
                  }}>
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&auto=format&fit=crop&q=80';
                      }}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <h4 style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {item.product.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                      {item.product.unit} • ${item.product.price.toFixed(2)}
                    </span>
                    
                    {/* Controls row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.35rem' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1.5px solid hsl(var(--border))',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'hsl(var(--card))'
                      }}>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '0.2rem 0.4rem',
                            cursor: 'pointer',
                            color: 'hsl(var(--muted-foreground))',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          minWidth: '24px',
                          textAlign: 'center'
                        }}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '0.2rem 0.4rem',
                            cursor: 'pointer',
                            color: 'hsl(var(--muted-foreground))',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.productId)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#ef4444',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0.25rem',
                          marginLeft: '0.5rem'
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Total Line Item Price */}
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary (Sticky at bottom) */}
        {cart.items.length > 0 && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid hsl(var(--border))',
            backgroundColor: 'hsl(var(--card))',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            {/* Calculation Lines */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'hsl(var(--muted-foreground))' }}>
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'hsl(var(--muted-foreground))' }}>
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              
              {/* Shipping progress bar indicator (Delight factor) */}
              {shippingFee > 0 && (
                <div style={{ marginTop: '0.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.15rem' }}>
                    <span style={{ color: 'hsl(var(--primary))', fontWeight: 600 }}>
                      Add ${(SHIPPING_THRESHOLD - cartSubtotal).toFixed(2)} more for FREE shipping!
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '4px', backgroundColor: 'hsl(var(--muted))', borderRadius: '2px' }}>
                    <div style={{
                      width: `${Math.min((cartSubtotal / SHIPPING_THRESHOLD) * 100, 100)}%`,
                      height: '100%',
                      backgroundColor: 'hsl(var(--primary))',
                      borderRadius: '2px',
                      transition: 'width var(--transition-normal)'
                    }} />
                  </div>
                </div>
              )}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 800,
              fontSize: '1.15rem',
              paddingTop: '0.5rem',
              borderTop: '1.5px dashed hsl(var(--border))',
              marginTop: '0.25rem'
            }}>
              <span>Total</span>
              <span style={{ color: 'hsl(var(--foreground))' }}>${totalAmount.toFixed(2)}</span>
            </div>

            {/* Checkout Action Button */}
            <button 
              onClick={handleCheckoutClick}
              disabled={isLoading}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.9rem',
                fontSize: '1rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px -5px rgba(16, 185, 129, 0.4)',
                marginTop: '0.5rem'
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;

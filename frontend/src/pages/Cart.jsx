import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, ArrowLeft, Ticket, Percent } from 'lucide-react';

const Cart = ({ onViewChange }) => {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, isLoading, showToast } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percentage
  const [promoError, setPromoError] = useState('');

  const SHIPPING_THRESHOLD = 35;
  const shippingFee = cartSubtotal >= SHIPPING_THRESHOLD ? 0 : 4.99;
  const discountAmount = (cartSubtotal * appliedDiscount) / 100;
  const totalAmount = cartSubtotal + shippingFee - discountAmount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'FRESH10') {
      setAppliedDiscount(10);
      setPromoError('');
      showToast('Promo code "FRESH10" applied! You saved 10%.');
    } else if (code === 'ORGANIC20') {
      setAppliedDiscount(20);
      setPromoError('');
      showToast('Promo code "ORGANIC20" applied! You saved 20%.');
    } else {
      setPromoError('Invalid promo code. Try "FRESH10" or "ORGANIC20"!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1.5rem 0 4rem 0' }} className="fade-in">
      
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Shopping Basket</h1>
        <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.95rem' }}>
          Review your items and proceed to checkout
        </p>
      </div>

      {cart.items.length === 0 ? (
        /* Empty State */
        <div 
          className="glass"
          style={{
            padding: '5rem 2rem',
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
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.5rem'
          }}>
            <ShoppingCart size={36} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Your basket is currently empty</h3>
          <p style={{
            fontSize: '0.95rem',
            color: 'hsl(var(--muted-foreground))',
            maxWidth: '320px',
            lineHeight: 1.5
          }}>
            Looks like you haven't added anything to your cart yet. Head over to our catalog to select some fresh groceries!
          </p>
          <button 
            onClick={() => onViewChange('products')}
            className="btn btn-primary"
            style={{
              marginTop: '0.5rem',
              padding: '0.75rem 2rem',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <ArrowLeft size={16} />
            <span>Go Shop Groceries</span>
          </button>
        </div>
      ) : (
        /* Cart Page Grid Split */
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 360px',
          gap: '2.5rem',
          alignItems: 'start'
        }}
        className="cart-split-container"
        >
          
          {/* Items List Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div 
              className="glass"
              style={{
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                overflow: 'hidden',
                backgroundColor: 'white'
              }}
            >
              {/* Header Titles */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 100px 100px 80px',
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid hsl(var(--border))',
                fontWeight: 700,
                fontSize: '0.85rem',
                color: 'hsl(var(--muted-foreground))',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
              className="cart-headers-row"
              >
                <span>Product Details</span>
                <span style={{ textAlign: 'center' }}>Quantity</span>
                <span style={{ textAlign: 'right' }}>Unit Price</span>
                <span style={{ textAlign: 'right' }}>Total</span>
              </div>

              {/* Items Rows */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {cart.items.map(item => (
                  <div 
                    key={item.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 100px 100px 80px',
                      padding: '1.5rem',
                      alignItems: 'center',
                      borderBottom: '1px solid hsl(var(--border))'
                    }}
                    className="cart-item-row"
                  >
                    {/* Info */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: 'var(--radius-md)',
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3 }}>
                          {item.product.name}
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                          Unit: {item.product.unit}
                        </span>
                        <button 
                          onClick={() => removeFromCart(item.productId)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#ef4444',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.2rem',
                            marginTop: '0.25rem',
                            width: 'fit-content'
                          }}
                        >
                          <Trash2 size={12} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Quantity Edit Counter */}
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1.5px solid hsl(var(--border))',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'hsl(var(--card))',
                        padding: '0.1rem'
                      }}>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '0.2rem 0.5rem',
                            cursor: 'pointer',
                            color: 'hsl(var(--muted-foreground))',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{
                          fontSize: '0.875rem',
                          fontWeight: 700,
                          minWidth: '28px',
                          textAlign: 'center'
                        }}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '0.2rem 0.5rem',
                            cursor: 'pointer',
                            color: 'hsl(var(--muted-foreground))',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div style={{ textAlign: 'right', fontWeight: 600, fontSize: '0.95rem' }}>
                      ${item.product.price.toFixed(2)}
                    </div>

                    {/* Total Row */}
                    <div style={{ textAlign: 'right', fontWeight: 800, fontSize: '0.95rem', color: 'hsl(var(--foreground))' }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Return buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <button 
                onClick={() => onViewChange('products')}
                className="btn btn-outline"
                style={{
                  padding: '0.6rem 1.25rem',
                  fontSize: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <ArrowLeft size={16} />
                <span>Continue Shopping</span>
              </button>
            </div>
          </div>

          {/* Pricing Column Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Promo Card */}
            <div 
              className="glass"
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                backgroundColor: 'white'
              }}
            >
              <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                <Ticket size={18} color="hsl(var(--primary))" />
                <span>Promo Code</span>
              </h3>
              
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Enter (e.g. FRESH10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="form-input"
                  style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                />
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem', borderRadius: 'var(--radius-md)' }}
                >
                  Apply
                </button>
              </form>

              {promoError && (
                <span style={{ fontSize: '0.75rem', color: 'hsl(var(--destructive))', fontWeight: 600, display: 'block', marginTop: '0.35rem' }}>
                  {promoError}
                </span>
              )}

              {appliedDiscount > 0 && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: 'hsl(var(--primary))',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  marginTop: '0.5rem',
                  backgroundColor: 'hsl(var(--primary-light))',
                  padding: '0.25rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  width: 'fit-content'
                }}>
                  <Percent size={12} />
                  <span>Promo applied: {appliedDiscount}% discount loaded</span>
                </div>
              )}
            </div>

            {/* Calculations Card */}
            <div 
              className="glass"
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                backgroundColor: 'white',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem' }}>
                Order Summary
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'hsl(var(--muted-foreground))' }}>
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                
                {appliedDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'hsl(var(--primary))', fontWeight: 600 }}>
                    <span>Promo Discount ({appliedDiscount}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'hsl(var(--muted-foreground))' }}>
                  <span>Shipping Fee</span>
                  <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
                </div>

                {shippingFee > 0 && (
                  <div style={{ marginTop: '0.25rem' }}>
                    <div style={{ width: '100%', height: '4px', backgroundColor: 'hsl(var(--muted))', borderRadius: '2px' }}>
                      <div style={{
                        width: `${Math.min((cartSubtotal / SHIPPING_THRESHOLD) * 100, 100)}%`,
                        height: '100%',
                        backgroundColor: 'hsl(var(--primary))',
                        borderRadius: '2px'
                      }} />
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'hsl(var(--primary))', fontWeight: 600, display: 'block', marginTop: '0.25rem' }}>
                      Add ${(SHIPPING_THRESHOLD - cartSubtotal).toFixed(2)} more for FREE shipping
                    </span>
                  </div>
                )}
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 800,
                fontSize: '1.25rem',
                borderTop: '1.5px dashed hsl(var(--border))',
                paddingTop: '0.75rem',
                marginTop: '0.25rem'
              }}>
                <span>Total Amount</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>

              <button 
                onClick={() => onViewChange('checkout')}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '1rem',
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
          </div>

        </div>
      )}

    </div>
  );
};

export default Cart;

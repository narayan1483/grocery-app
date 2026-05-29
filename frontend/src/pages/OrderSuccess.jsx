import React from 'react';
import { Check, Calendar, MapPin, CreditCard, ChevronRight, ShoppingBag } from 'lucide-react';

const OrderSuccess = ({ order, onViewChange }) => {
  if (!order) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 0' }}>
        <h2>No Active Order Confirmed</h2>
        <button onClick={() => onViewChange('home')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Go Home
        </button>
      </div>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div style={{ maxWidth: '640px', margin: '2rem auto 4rem auto', display: 'flex', flexDirection: 'column', gap: '2rem' }} className="fade-in">
      
      {/* Animated Success Badge */}
      <div 
        className="glass"
        style={{
          padding: '2.5rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          backgroundColor: 'white',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}
      >
        {/* Animated Check circle */}
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          backgroundColor: 'hsl(var(--primary-light))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'hsl(var(--primary))',
          boxShadow: '0 8px 24px -5px rgba(16, 185, 129, 0.3)',
          marginBottom: '0.5rem',
          animation: 'bounce 0.8s ease-out'
        }}>
          <Check size={36} strokeWidth={3} />
        </div>

        <span className="badge badge-primary">Order Confirmed</span>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Thank you for your order!</h1>
        <p style={{
          fontSize: '0.9rem',
          color: 'hsl(var(--muted-foreground))',
          maxWidth: '440px',
          lineHeight: 1.5
        }}>
          Your order <strong style={{ color: 'hsl(var(--foreground))' }}>#{order.id}</strong> has been successfully placed. We will send you an email confirmation shortly and begin packing your fresh items!
        </p>
      </div>

      {/* Invoice receipt breakdown */}
      <div 
        className="glass"
        style={{
          padding: '2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem' }}>
          Order Invoice Details
        </h3>

        {/* Basic metadata grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.25rem',
          fontSize: '0.85rem'
        }}
        className="invoice-info-grid"
        >
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <Calendar size={16} color="hsl(var(--primary))" style={{ marginTop: '0.1rem', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Date Placed</span>
              <span style={{ fontWeight: 600 }}>{formattedDate}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <CreditCard size={16} color="hsl(var(--primary))" style={{ marginTop: '0.1rem', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Payment Method</span>
              <span style={{ fontWeight: 600 }}>{order.paymentMethod}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', gridColumn: 'span 2' }}>
            <MapPin size={16} color="hsl(var(--primary))" style={{ marginTop: '0.1rem', flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Shipping To</span>
              <span style={{ fontWeight: 600, lineHeight: 1.4 }}>
                {order.shippingName} <br />
                {order.shippingAddress} <br />
                Phone: {order.shippingPhone}
              </span>
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem' }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
            Items Shipped
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {order.items.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, color: 'hsl(var(--primary))' }}>{item.quantity}x</span>
                  <span style={{ fontWeight: 600 }}>{item.product?.name || 'Fresh Grocery Product'}</span>
                  <span style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.75rem' }}>({item.product?.unit})</span>
                </div>
                <span style={{ fontWeight: 700 }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Final Price Line */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontWeight: 800,
          fontSize: '1.25rem',
          borderTop: '1.5px dashed hsl(var(--border))',
          paddingTop: '1rem',
          marginTop: '0.5rem'
        }}>
          <span>Grand Total Paid</span>
          <span style={{ color: 'hsl(var(--primary))' }}>${order.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* Navigation Triggers */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button 
          onClick={() => onViewChange('home')}
          className="btn btn-outline"
          style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)' }}
        >
          Return to Home
        </button>

        <button 
          onClick={() => onViewChange('orders')}
          className="btn btn-primary"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 14px rgba(16, 185, 129, 0.25)'
          }}
        >
          <ShoppingBag size={16} />
          <span>View Order History</span>
          <ChevronRight size={16} />
        </button>
      </div>

    </div>
  );
};

export default OrderSuccess;

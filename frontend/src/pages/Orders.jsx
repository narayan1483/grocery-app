import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Calendar, Package, ChevronDown, ChevronUp, MapPin, Receipt, Clock } from 'lucide-react';

const Orders = ({ onViewChange }) => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const history = await api.getOrderHistory();
        setOrders(history);
      } catch (error) {
        console.error('Failed to retrieve order history:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const toggleExpand = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(orderId);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1.5rem 0 4rem 0' }} className="fade-in">
      
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Order History</h1>
        <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.95rem' }}>
          Inspect your past purchases, invoices, and delivery statuses
        </p>
      </div>

      {isLoading ? (
        /* Loading skeleton */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ height: '80px', borderRadius: 'var(--radius-md)' }} className="skeleton" />
          ))}
        </div>
      ) : orders.length === 0 ? (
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
            <Package size={36} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>No orders found</h3>
          <p style={{
            fontSize: '0.95rem',
            color: 'hsl(var(--muted-foreground))',
            maxWidth: '320px',
            lineHeight: 1.5
          }}>
            You haven't placed any grocery orders yet. Start adding fresh organic foods to your basket!
          </p>
          <button 
            onClick={() => onViewChange('products')}
            className="btn btn-primary"
            style={{
              marginTop: '0.5rem',
              padding: '0.75rem 2rem',
              borderRadius: 'var(--radius-md)'
            }}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        /* Orders list */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {orders.map(order => {
            const isExpanded = expandedOrderId === order.id;
            const dateStr = new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });

            return (
              <div 
                key={order.id}
                className="glass fade-in"
                style={{
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  backgroundColor: 'white',
                  overflow: 'hidden',
                  transition: 'box-shadow var(--transition-fast)'
                }}
              >
                {/* Order Summary Header strip */}
                <div 
                  onClick={() => toggleExpand(order.id)}
                  style={{
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    cursor: 'pointer',
                    backgroundColor: isExpanded ? 'hsl(var(--primary-light))' : 'transparent',
                    transition: 'background-color var(--transition-fast)'
                  }}
                  className="order-header-strip"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                    
                    {/* Order ID */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase' }}>
                        Order ID
                      </span>
                      <span style={{ fontWeight: 800 }}>#{order.id}</span>
                    </div>

                    {/* Date */}
                    <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                      <Calendar size={16} color="hsl(var(--muted-foreground))" />
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase' }}>
                          Date Placed
                        </span>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{dateStr}</span>
                      </div>
                    </div>

                    {/* Total Amount */}
                    <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                      <Receipt size={16} color="hsl(var(--muted-foreground))" />
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase' }}>
                          Total Paid
                        </span>
                        <span style={{ fontWeight: 800, fontSize: '0.85rem', color: 'hsl(var(--primary))' }}>
                          ${order.totalAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                      <Clock size={16} color="hsl(var(--muted-foreground))" />
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase' }}>
                          Status
                        </span>
                        <span className="badge badge-primary" style={{ padding: '0.05rem 0.4rem', fontSize: '0.7rem' }}>
                          {order.status}
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Expand toggle */}
                  <div style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>

                {/* Expandable Invoice Details Panel */}
                {isExpanded && (
                  <div 
                    style={{
                      padding: '1.5rem',
                      borderTop: '1px solid hsl(var(--border))',
                      backgroundColor: '#fafafa',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem'
                    }}
                    className="fade-in"
                  >
                    
                    {/* Shipping mapping info */}
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.85rem' }}>
                      <MapPin size={16} color="hsl(var(--primary))" style={{ marginTop: '0.1rem', flexShrink: 0 }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                        <span style={{ fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Delivery Target</span>
                        <span style={{ fontWeight: 600 }}>
                          {order.shippingName} — {order.shippingAddress} (Phone: {order.shippingPhone})
                        </span>
                      </div>
                    </div>

                    {/* Items table list */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Purchased Groceries ({order.items.length} items)
                      </span>
                      
                      {order.items.map(item => (
                        <div 
                          key={item.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'white',
                            border: '1px solid hsl(var(--border))'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            {/* Small thumbnail */}
                            <div style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: 'var(--radius-sm)',
                              overflow: 'hidden',
                              backgroundColor: 'hsl(var(--muted))'
                            }}>
                              <img 
                                src={item.product?.image} 
                                alt={item.product?.name} 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => {
                                  e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&auto=format&fit=crop&q=80';
                                }}
                              />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{item.product?.name || 'Fresh Grocery'}</span>
                              <span style={{ fontSize: '0.72rem', color: 'hsl(var(--muted-foreground))' }}>
                                Unit: {item.product?.unit || '1 unit'} • Price: ${item.price.toFixed(2)}
                              </span>
                            </div>
                          </div>

                          <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
                            <span style={{ fontWeight: 800 }}>{item.quantity}x</span> • <span style={{ fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default Orders;

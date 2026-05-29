import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { ArrowLeft, CreditCard, ShieldCheck, Truck, ShoppingCart, Landmark, QrCode, Smartphone } from 'lucide-react';

const Checkout = ({ onViewChange, onOrderPlaced }) => {
  const { cart, cartSubtotal, checkoutOrder, showToast } = useCart();
  const { user, updateUserProfile } = useUser();
  const [isLoading, setIsLoading] = useState(false);

  // Form Fields
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [address, setAddress] = useState(user.address);
  const [phone, setPhone] = useState(user.phone);
  
  // Payment States
  const [paymentMethod, setPaymentMethod] = useState('UPI Transfer'); // Default to popular UPI!
  
  // Credit Card Details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // UPI Details
  const [upiId, setUpiId] = useState('');
  const [activeUpiApp, setActiveUpiApp] = useState('GPay');

  // Shipping Calculations
  const SHIPPING_THRESHOLD = 35;
  const shippingFee = cartSubtotal >= SHIPPING_THRESHOLD ? 0 : 4.99;
  const totalAmount = cartSubtotal + shippingFee;

  // Handle Quick UPI App click
  const handleUpiAppSelect = (appName) => {
    setActiveUpiApp(appName);
    const suffix = appName === 'GPay' ? 'okaxis' : 
                   appName === 'PhonePe' ? 'ybl' : 
                   appName === 'Paytm' ? 'paytm' : 'upi';
    // Pre-fill a realistic UPI ID for the user
    const username = name.toLowerCase().replace(/\s+/g, '');
    setUpiId(`${username || 'johndoe'}@${suffix}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validation
    if (!name.trim() || !email.trim() || !address.trim() || !phone.trim()) {
      showToast('Please fill out all shipping details.', 'error');
      return;
    }

    if (!email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    if (paymentMethod === 'Credit Card') {
      if (!cardNumber.trim() || !cardExpiry.trim() || !cardCvv.trim()) {
        showToast('Please enter your credit card information.', 'error');
        return;
      }
    }

    if (paymentMethod === 'UPI Transfer') {
      if (!upiId.trim() || !upiId.includes('@')) {
        showToast('Please enter a valid UPI ID (e.g. username@bank).', 'error');
        return;
      }
    }

    setIsLoading(true);

    try {
      // Sync shipping profile to user database Context (so it saves on next loads)
      updateUserProfile({ name, email, address, phone });

      const shippingDetails = { name, address, email, phone };
      const order = await checkoutOrder(shippingDetails, `${paymentMethod} (${paymentMethod === 'UPI Transfer' ? activeUpiApp : 'Secured'})`);
      
      // Pass order details up to trigger OrderSuccess page!
      onOrderPlaced(order);
      onViewChange('success');
    } catch (error) {
      console.error('Error placing order:', error);
      showToast(error.message || 'Checkout failed. Verify product stock levels.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1.5rem 0 4rem 0' }} className="fade-in">
      
      {/* Back button */}
      <div>
        <button 
          onClick={() => onViewChange('cart')}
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
          <span>Back to Basket</span>
        </button>
      </div>

      {/* Grid container */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 380px',
        gap: '2.5rem',
        alignItems: 'start'
      }}
      className="checkout-split-container"
      >
        
        {/* Left Shipping/Payment column */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Shipping Address panel */}
          <div 
            className="glass"
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem' }}>
              <Truck size={20} color="hsl(var(--primary))" />
              <span>Shipping Details</span>
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-double-col">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Full Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="form-input" 
                  required
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="form-input" 
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Delivery Address</label>
              <textarea 
                value={address} 
                onChange={(e) => setAddress(e.target.value)} 
                className="form-input" 
                rows="3" 
                style={{ resize: 'vertical' }}
                required
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxWidth: '300px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Phone Number</label>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                className="form-input" 
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>
          </div>

          {/* Payment selector panel */}
          <div 
            className="glass"
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem' }}>
              <CreditCard size={20} color="hsl(var(--primary))" />
              <span>Payment Method</span>
            </h2>

            {/* Methods Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { name: 'UPI Transfer', icon: <QrCode size={18} />, desc: 'Pay instantly using Google Pay, PhonePe, Paytm, or BHIM' },
                { name: 'Credit Card', icon: <CreditCard size={18} />, desc: 'Pay securely using Credit or Debit Card' },
                { name: 'Cash on Delivery', icon: <Truck size={18} />, desc: 'Pay cash upon package arrival' },
                { name: 'PayPal', icon: <Landmark size={18} />, desc: 'Express checkouts with PayPal' }
              ].map(method => (
                <div 
                  key={method.name}
                  onClick={() => setPaymentMethod(method.name)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    border: `1.5px solid ${paymentMethod === method.name ? 'hsl(var(--primary))' : 'hsl(var(--border))'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    backgroundColor: paymentMethod === method.name ? 'hsl(var(--primary-light))' : 'transparent',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={paymentMethod === method.name}
                    onChange={() => setPaymentMethod(method.name)}
                    style={{ accentColor: 'hsl(var(--primary))', width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <div style={{ color: 'hsl(var(--primary))' }}>{method.icon}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{method.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>{method.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* UPI Transfer Panel */}
            {paymentMethod === 'UPI Transfer' && (
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  padding: '1.5rem',
                  border: '1.5px dashed hsl(var(--border))',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#fbfbfb',
                  marginTop: '0.5rem'
                }}
                className="fade-in"
              >
                {/* 1. Quick UPI App Selection */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>
                    Select UPI App for Auto-fill:
                  </label>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {[
                      { name: 'GPay', class: 'logo-gpay', text: 'GP' },
                      { name: 'PhonePe', class: 'logo-phonepe', text: 'PP' },
                      { name: 'Paytm', class: 'logo-paytm', text: 'PM' },
                      { name: 'BHIM', class: 'logo-bhim', text: 'BH' }
                    ].map(app => (
                      <div 
                        key={app.name}
                        onClick={() => handleUpiAppSelect(app.name)}
                        className={`upi-app-btn ${activeUpiApp === app.name ? 'active' : ''}`}
                      >
                        <div className={`upi-app-logo ${app.class}`}>
                          {app.text}
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{app.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Text Input for UPI ID */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>
                    Or Enter UPI ID:
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="e.g. mobileNumber@ybl"
                      value={upiId} 
                      onChange={(e) => setUpiId(e.target.value)} 
                      className="form-input" 
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--muted-foreground))', fontSize: '0.75rem', fontWeight: 600 }}>
                  <div style={{ height: '1px', flexGrow: 1, backgroundColor: 'hsl(var(--border))' }} />
                  <span>OR SCAN QR CODE TO PAY</span>
                  <div style={{ height: '1px', flexGrow: 1, backgroundColor: 'hsl(var(--border))' }} />
                </div>

                {/* 3. Stunning SVG QR Code simulated scan */}
                <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div className="qr-box">
                    {/* Glowing Scan Line Animation */}
                    <div className="qr-scan-line" />

                    {/* Realistic SVG QR code structure */}
                    <svg width="140" height="140" viewBox="0 0 100 100" style={{ fill: '#0f172a' }}>
                      {/* Finder Pattern Top Left */}
                      <rect x="0" y="0" width="30" height="30" rx="3" />
                      <rect x="5" y="5" width="20" height="20" rx="2" fill="white" />
                      <rect x="10" y="10" width="10" height="10" rx="1" />
                      
                      {/* Finder Pattern Top Right */}
                      <rect x="70" y="0" width="30" height="30" rx="3" />
                      <rect x="75" y="5" width="20" height="20" rx="2" fill="white" />
                      <rect x="80" y="10" width="10" height="10" rx="1" />
                      
                      {/* Finder Pattern Bottom Left */}
                      <rect x="0" y="70" width="30" height="30" rx="3" />
                      <rect x="5" y="75" width="20" height="20" rx="2" fill="white" />
                      <rect x="10" y="80" width="10" height="10" rx="1" />
                      
                      {/* Center Organic Brand Leaf Mockup inside QR */}
                      <path d="M46 54 C46 48 54 44 54 44 C54 44 52 50 46 54 Z" fill="hsl(var(--primary))" />
                      
                      {/* Random Data Dots */}
                      <rect x="40" y="5" width="5" height="10" />
                      <rect x="50" y="0" width="10" height="5" />
                      <rect x="60" y="10" width="5" height="15" />
                      <rect x="45" y="20" width="10" height="5" />
                      <rect x="5" y="40" width="10" height="5" />
                      <rect x="20" y="45" width="5" height="10" />
                      <rect x="0" y="55" width="15" height="5" />
                      <rect x="40" y="40" width="5" height="5" />
                      <rect x="55" y="45" width="5" height="5" />
                      <rect x="70" y="40" width="10" height="5" />
                      <rect x="85" y="45" width="5" height="15" />
                      <rect x="75" y="55" width="15" height="5" />
                      <rect x="40" y="70" width="5" height="10" />
                      <rect x="50" y="75" width="15" height="5" />
                      <rect x="45" y="85" width="10" height="10" />
                      <rect x="60" y="85" width="5" height="5" />
                      <rect x="55" y="60" width="5" height="10" />
                      <rect x="65" y="70" width="5" height="5" />
                      <rect x="80" y="80" width="15" height="15" />
                    </svg>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', fontWeight: 600 }}>
                    Scan with any UPI app to pay <strong style={{ color: 'hsl(var(--primary))' }}>${totalAmount.toFixed(2)}</strong>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', color: 'hsl(var(--primary))', fontSize: '0.75rem', fontWeight: 700 }}>
                    <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: 'hsl(var(--primary))', borderRadius: '50%', animation: 'bounce 0.6s infinite alternate' }} />
                    <span>Awaiting your secure transaction scan...</span>
                  </div>
                </div>
              </div>
            )}

            {/* Credit Card inputs */}
            {paymentMethod === 'Credit Card' && (
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  padding: '1.25rem',
                  border: '1.5px dashed hsl(var(--border))',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#fafafa',
                  marginTop: '0.5rem'
                }}
                className="fade-in"
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Card Number</label>
                  <input 
                    type="text" 
                    placeholder="1234 5678 9101 1121"
                    value={cardNumber} 
                    onChange={(e) => setCardNumber(e.target.value)} 
                    className="form-input" 
                    style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>Expiry Date</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      value={cardExpiry} 
                      onChange={(e) => setCardExpiry(e.target.value)} 
                      className="form-input" 
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>CVV</label>
                    <input 
                      type="password" 
                      placeholder="•••"
                      maxLength="3"
                      value={cardCvv} 
                      onChange={(e) => setCardCvv(e.target.value)} 
                      className="form-input" 
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>

        {/* Right review summaries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Summary Items Panel */}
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
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem' }}>
              <ShoppingCart size={18} color="hsl(var(--primary))" />
              <span>Review Order</span>
            </h3>

            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '220px', overflowY: 'auto', paddingRight: '0.25rem' }}>
              {cart.items.map(item => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 800, color: 'hsl(var(--primary))' }}>{item.quantity}x</span>
                    <span style={{ fontWeight: 600, display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', maxWidth: '160px' }}>
                      {item.product.name}
                    </span>
                  </div>
                  <span style={{ fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Sub/Total breakdowns */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              fontSize: '0.85rem',
              borderTop: '1px solid hsl(var(--border))',
              paddingTop: '0.75rem',
              color: 'hsl(var(--muted-foreground))'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping Fee</span>
                <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 800,
                fontSize: '1.1rem',
                color: 'hsl(var(--foreground))',
                borderTop: '1.5px dashed hsl(var(--border))',
                paddingTop: '0.5rem',
                marginTop: '0.25rem'
              }}>
                <span>Total Due</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Submission triggers */}
            <button 
              onClick={handleSubmit}
              disabled={isLoading || cart.items.length === 0}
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
              {isLoading ? 'Processing Order...' : 'Place Secure Order'}
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', justifyContent: 'center', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
              <ShieldCheck size={14} color="hsl(var(--primary))" />
              <span>SSL Secure payment transactions</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Checkout;

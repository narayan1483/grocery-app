import React from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const Toast = () => {
  const { toast } = useCart();

  if (!toast.visible) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '1rem 1.25rem',
        borderRadius: 'var(--radius-md)',
        color: isSuccess ? '#065f46' : '#991b1b',
        backgroundColor: isSuccess ? '#ecfdf5' : '#fef2f2',
        border: `1.5px solid ${isSuccess ? '#a7f3d0' : '#fecaca'}`,
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
        zIndex: 9999,
        fontWeight: 600,
        fontSize: '0.95rem'
      }}
      className="fade-in"
    >
      {isSuccess ? (
        <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0 }} />
      ) : (
        <AlertCircle size={20} color="#ef4444" style={{ flexShrink: 0 }} />
      )}
      <span>{toast.message}</span>
    </div>
  );
};

export default Toast;

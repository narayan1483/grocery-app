import React from 'react';

const SkeletonLoader = ({ type = 'card', count = 4 }) => {
  const cards = Array.from({ length: count });

  if (type === 'details') {
    return (
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          margin: '2rem 0'
        }}
        className="fade-in"
      >
        <div style={{ height: '350px', borderRadius: 'var(--radius-lg)' }} className="skeleton" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ height: '2.5rem', width: '70%' }} className="skeleton" />
          <div style={{ height: '1.25rem', width: '30%' }} className="skeleton" />
          <div style={{ height: '1.5rem', width: '40%' }} className="skeleton" />
          <div style={{ height: '6rem', width: '100%' }} className="skeleton" />
          <div style={{ height: '3rem', width: '50%', marginTop: '1rem' }} className="skeleton" />
        </div>
      </div>
    );
  }

  return (
    <div className="product-grid fade-in">
      {cards.map((_, index) => (
        <div 
          key={index} 
          style={{
            padding: '1rem',
            border: '1px solid hsl(var(--border))',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            height: '380px'
          }}
        >
          <div style={{ height: '180px', width: '100%', borderRadius: 'var(--radius-md)' }} className="skeleton" />
          <div style={{ height: '1.25rem', width: '40%' }} className="skeleton" />
          <div style={{ height: '1.75rem', width: '80%' }} className="skeleton" />
          <div style={{ height: '1.25rem', width: '30%' }} className="skeleton" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
            <div style={{ height: '1.75rem', width: '30%' }} className="skeleton" />
            <div style={{ height: '2.5rem', width: '40%', borderRadius: 'var(--radius-md)' }} className="skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;

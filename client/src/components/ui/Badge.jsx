import React from 'react';

export const Badge = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const isDark = variant === 'dark';
  return (
    <span
      className={`inline-flex items-center font-mono ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: size === 'sm' ? '2px 8px' : '4px 10px',
        fontSize: size === 'sm' ? '12px' : '13px',
        fontWeight: '600',
        border: '1px solid #000000',
        backgroundColor: isDark ? '#000000' : '#FFFFFF',
        color: isDark ? '#FFFFFF' : '#000000',
        letterSpacing: '-0.02em',
        userSelect: 'none',
      }}
    >
      {children}
    </span>
  );
};

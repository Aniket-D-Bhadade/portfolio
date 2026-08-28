import React from 'react';
import { IconLoader } from './Icons';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  as = 'button',
  href,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseStyles = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-weight: 600;
    letter-spacing: -0.01em;
    cursor: pointer;
    text-decoration: none;
    border: 1.5px solid #000000;
    transition: all 150ms ease;
    user-select: none;
    white-space: nowrap;
    border-radius: 0px;
  `;

  // Size configurations
  const sizeStyles = {
    sm: { padding: '5px 10px', fontSize: '13px' },
    md: { padding: '8px 16px', fontSize: '14px' },
    lg: { padding: '12px 24px', fontSize: '16px' }
  }[size];

  // Variant configurations
  const variantStyles = {
    primary: {
      backgroundColor: '#FFFFFF',
      color: '#000000',
      boxShadow: 'none',
      ':hover': {
        backgroundColor: '#000000',
        color: '#FFFFFF'
      }
    },
    dark: {
      backgroundColor: '#000000',
      color: '#FFFFFF',
      ':hover': {
        backgroundColor: '#FFFFFF',
        color: '#000000'
      }
    },
    subtle: {
      backgroundColor: '#EBEBE6',
      color: '#000000',
      ':hover': {
        backgroundColor: '#000000',
        color: '#FFFFFF'
      }
    }
  }[variant];

  const Component = as === 'a' ? 'a' : 'button';

  return (
    <Component
      type={as === 'button' ? type : undefined}
      href={href}
      onClick={disabled || isLoading ? undefined : onClick}
      disabled={disabled || isLoading}
      style={{
        ...sizeStyles,
        backgroundColor: variantStyles.backgroundColor,
        color: variantStyles.color,
        opacity: disabled || isLoading ? 0.6 : 1,
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer'
      }}
      className={`retro-btn retro-btn-${variant} ${className}`}
      onMouseEnter={(e) => {
        if (!disabled && !isLoading) {
          e.currentTarget.style.backgroundColor = variantStyles[':hover'].backgroundColor;
          e.currentTarget.style.color = variantStyles[':hover'].color;
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && !isLoading) {
          e.currentTarget.style.backgroundColor = variantStyles.backgroundColor;
          e.currentTarget.style.color = variantStyles.color;
        }
      }}
      {...props}
    >
      {isLoading && <IconLoader size={16} />}
      {children}
    </Component>
  );
};

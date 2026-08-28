import React from 'react';
import { IconCheck, IconClose, IconInfo } from './Icons';

export const Toast = ({
  type = 'success',
  title,
  message,
  onClose,
  className = ''
}) => {
  const isSuccess = type === 'success';

  return (
    <div
      style={{
        border: '2px solid #000000',
        backgroundColor: '#FFFFFF',
        boxShadow: '4px 4px 0px #000000',
        padding: '16px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        position: 'relative',
        width: '100%',
        animation: 'fadeIn 150ms ease-in-out'
      }}
      className={className}
    >
      <div
        style={{
          width: '24px',
          height: '24px',
          backgroundColor: '#000000',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}
      >
        {isSuccess ? <IconCheck size={14} /> : <IconInfo size={14} />}
      </div>

      <div style={{ flex: 1 }}>
        {title && (
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: '700',
              fontSize: '14px',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              marginBottom: '4px'
            }}
          >
            {title}
          </div>
        )}
        <div style={{ fontSize: '13px', color: '#222222', lineHeight: '1.5' }}>
          {message}
        </div>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '2px',
            color: '#000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Close message"
        >
          <IconClose size={16} />
        </button>
      )}
    </div>
  );
};

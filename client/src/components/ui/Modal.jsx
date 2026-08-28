import React, { useEffect } from 'react';
import { IconClose } from './Icons';

export const Modal = ({
  isOpen,
  onClose,
  title = 'document.view',
  children,
  maxWidth = '720px'
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(2px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        style={{
          width: '100%',
          maxWidth,
          backgroundColor: '#FFFFFF',
          border: '2px solid #000000',
          boxShadow: '8px 8px 0px #000000',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          animation: 'scaleUp 150ms ease-out'
        }}
      >
        {/* Retro Window Header */}
        <div
          style={{
            height: '36px',
            backgroundColor: '#DFDFD8',
            borderBottom: '2px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            userSelect: 'none'
          }}
        >
          {/* Dual Retro Circles */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                border: '1.5px solid #000000',
                backgroundColor: '#FFFFFF',
                display: 'inline-block'
              }}
            />
            <span
              style={{
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                border: '1.5px solid #000000',
                backgroundColor: '#FFFFFF',
                display: 'inline-block'
              }}
            />
          </div>

          {/* Filename title */}
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              fontWeight: '700',
              color: '#000000',
              letterSpacing: '-0.01em'
            }}
          >
            {title}
          </span>

          {/* Close Window Box */}
          <button
            onClick={onClose}
            aria-label="Close window"
            style={{
              width: '20px',
              height: '20px',
              border: '1.5px solid #000000',
              backgroundColor: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
              transition: 'background-color 150ms ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#000000';
              e.currentTarget.style.color = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FFFFFF';
              e.currentTarget.style.color = '#000000';
            }}
          >
            <IconClose size={12} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div
          style={{
            padding: '24px',
            overflowY: 'auto',
            flex: 1
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

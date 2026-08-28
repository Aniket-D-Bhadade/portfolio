import React from 'react';
import { IconLoader } from './Icons';

export const Loader = ({ message = 'Processing system request...', size = 20 }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        gap: '12px'
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          border: '2px solid #000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FFFFFF',
          boxShadow: '2px 2px 0px #000000'
        }}
      >
        <IconLoader size={size} />
      </div>
      <span
        style={{
          fontSize: '13px',
          fontFamily: 'var(--font-mono)',
          fontWeight: '600',
          letterSpacing: '-0.01em',
          color: '#000000'
        }}
      >
        {message}
      </span>
    </div>
  );
};

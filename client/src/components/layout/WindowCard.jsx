import React from 'react';

export const WindowCard = ({
  filename = 'window.sys',
  children,
  className = '',
  style = {},
  headerActions = null,
  hasShadow = false,
  titlebarBg = '#DFDFD8',
  bodyPadding = '20px',
  onClick
}) => {
  return (
    <div
      className={`retro-window-card ${className}`}
      onClick={onClick}
      style={{
        backgroundColor: '#FFFFFF',
        border: '1.5px solid #000000',
        boxShadow: hasShadow ? '4px 4px 0px #000000' : 'none',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'transform 150ms ease, box-shadow 150ms ease',
        ...style
      }}
    >
      {/* Title bar */}
      <div
        style={{
          height: '32px',
          backgroundColor: titlebarBg,
          borderBottom: '1.5px solid #000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          userSelect: 'none'
        }}
      >
        {/* Left window chrome dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              border: '1.5px solid #000000',
              backgroundColor: '#FFFFFF',
              display: 'inline-block'
            }}
          />
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              border: '1.5px solid #000000',
              backgroundColor: '#FFFFFF',
              display: 'inline-block'
            }}
          />
        </div>

        {/* Center / Right Filename label */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            fontWeight: '600',
            color: '#000000',
            letterSpacing: '-0.02em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {filename}
        </div>

        {/* Optional right header action */}
        {headerActions ? (
          <div>{headerActions}</div>
        ) : (
          <div style={{ width: '25px' }} />
        )}
      </div>

      {/* Window Body */}
      <div
        style={{
          padding: bodyPadding,
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {children}
      </div>
    </div>
  );
};

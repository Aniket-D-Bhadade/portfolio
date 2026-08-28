import React from 'react';

export const TextArea = ({
  label,
  id,
  error,
  required = false,
  rows = 5,
  maxLength,
  value,
  className = '',
  ...props
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {label && (
          <label
            htmlFor={id}
            style={{
              fontSize: '13px',
              fontWeight: '700',
              fontFamily: 'var(--font-mono)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              color: '#000000',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {label}
            {required && <span>*</span>}
          </label>
        )}
        {maxLength && (
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#666666' }}>
            {value?.length || 0} / {maxLength}
          </span>
        )}
      </div>
      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        value={value}
        style={{
          width: '100%',
          padding: '10px 12px',
          fontSize: '14px',
          fontFamily: 'var(--font-body)',
          color: '#000000',
          backgroundColor: '#FFFFFF',
          border: error ? '2px solid #000000' : '1.5px solid #000000',
          outline: 'none',
          borderRadius: '0px',
          resize: 'vertical',
          boxShadow: error ? '2px 2px 0px #000000' : 'none',
          transition: 'all 150ms ease'
        }}
        onFocus={(e) => {
          e.currentTarget.style.boxShadow = '2px 2px 0px #000000';
          e.currentTarget.style.backgroundColor = '#FAFAFA';
        }}
        onBlur={(e) => {
          if (!error) {
            e.currentTarget.style.boxShadow = 'none';
          }
          e.currentTarget.style.backgroundColor = '#FFFFFF';
        }}
        className={className}
        {...props}
      />
      {error && (
        <span
          style={{
            fontSize: '12px',
            fontFamily: 'var(--font-mono)',
            fontWeight: '600',
            color: '#000000',
            backgroundColor: '#F0F0EC',
            padding: '2px 6px',
            border: '1px solid #000000',
            width: 'fit-content'
          }}
        >
          ⚠ {error}
        </span>
      )}
    </div>
  );
};

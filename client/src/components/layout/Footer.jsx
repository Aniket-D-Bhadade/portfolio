import React from 'react';
import { IconGithub, IconLinkedin, IconMail, IconMacFinder } from '../ui/Icons';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: '2px solid #000000',
        marginTop: '64px',
        padding: '32px 0 24px 0'
      }}
    >
      <div className="app-container">
        {/* Top bar inside footer */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            paddingBottom: '24px',
            borderBottom: '1px dashed #CCCCCC'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#F4F4F0'
              }}
            >
              <IconMacFinder size={18} />
            </div>
            <div>
              <div style={{ fontWeight: '700', fontSize: '14px', fontFamily: 'var(--font-mono)' }}>
                ANIKET BHADADE // PORTFOLIO
              </div>
              <div style={{ fontSize: '12px', color: '#666666' }}>
                Full Stack &amp; AI/ML Developer
              </div>
            </div>
          </div>

          {/* Operational Status */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#F4F4F0',
              padding: '6px 12px',
              border: '1px solid #000000',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px'
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#000000',
                display: 'inline-block'
              }}
            />
            <span>SYSTEM STATUS: NORMAL</span>
          </div>

          {/* Social Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href="https://github.com/Aniket-D-Bhadade/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              style={{
                width: '34px',
                height: '34px',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FFFFFF',
                color: '#000000',
                transition: 'all 150ms ease'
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
              <IconGithub size={16} />
            </a>

            <a
              href="https://www.linkedin.com/in/aniket-bhadade/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              style={{
                width: '34px',
                height: '34px',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FFFFFF',
                color: '#000000',
                transition: 'all 150ms ease'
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
              <IconLinkedin size={16} />
            </a>

            <a
              href="mailto:official.aniketbhadade@gmail.com"
              aria-label="Send Direct Email"
              style={{
                width: '34px',
                height: '34px',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FFFFFF',
                color: '#000000',
                transition: 'all 150ms ease'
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
              <IconMail size={16} />
            </a>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            paddingTop: '16px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            fontSize: '12px',
            fontFamily: 'var(--font-mono)',
            color: '#666666'
          }}
        >
          <div>
            © {currentYear} Aniket Bhadade. All rights reserved.
          </div>
          <div>
            MEMORY: 640K OK · SYSTEM DISK INSERTED
          </div>
        </div>
      </div>
    </footer>
  );
};

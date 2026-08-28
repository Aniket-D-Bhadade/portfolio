import React from 'react';
import { IconExternalLink } from '../ui/Icons';

export const QuickLinks = () => {
  const links = [
    { label: 'Blog', href: '#blog', description: 'Technical essays & notes' },
    { label: 'Projects', href: '#projects', description: 'Featured case studies' },
    { label: 'About', href: '#about', description: 'Experience & skills' },
    { label: 'Contact', href: '#contact', description: 'Send transmission' },
  ];

  return (
    <section
      style={{
        padding: '36px 0',
        backgroundColor: '#FFFFFF',
        borderBottom: '2px solid #000000'
      }}
    >
      <div className="app-container">
        <div
          style={{
            fontSize: '14px',
            fontFamily: 'var(--font-mono)',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            marginBottom: '12px',
            color: '#000000'
          }}
        >
          Quick links
        </div>

        {/* 4-Item Grid Bordered Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            border: '2px solid #000000',
            backgroundColor: '#000000',
            gap: '1.5px'
          }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#000000',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textDecoration: 'none',
                transition: 'background-color 150ms ease, color 150ms ease',
                userSelect: 'none'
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
              <div>
                <span
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.01em'
                  }}
                >
                  {link.label}
                </span>
                <span
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    opacity: 0.7,
                    marginTop: '2px'
                  }}
                >
                  {link.description}
                </span>
              </div>
              <IconExternalLink size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

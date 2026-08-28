import React, { useState } from 'react';
import { IconMacFinder, IconMenu, IconClose, IconExternalLink, IconGithub, IconLinkedin } from '../ui/Icons';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Blog', href: '#blog' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: '#FFFFFF',
        borderBottom: '2px solid #000000',
        userSelect: 'none'
      }}
    >
      <div
        className="app-container"
        style={{
          height: '52px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Left: Retro Mac Logo & Brand */}
        <a
          href="#home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#000000',
            fontWeight: '700',
            fontSize: '16px',
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.02em'
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              border: '1.5px solid #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#F4F4F0'
            }}
          >
            <IconMacFinder size={22} />
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Aniket</span>
            <span
              style={{
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                backgroundColor: '#000000',
                color: '#FFFFFF',
                padding: '1px 5px',
                fontWeight: '600'
              }}
            >
              AI/ML DEV
            </span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '24px'
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '14px',
                fontWeight: '600',
                color: '#000000',
                textDecoration: 'none',
                position: 'relative',
                padding: '4px 0',
                transition: 'opacity 150ms ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              {link.label}
            </a>
          ))}

          {/* Social Icon Links */}
          <a
            href="https://github.com/Aniket-D-Bhadade/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            style={{
              width: '32px',
              height: '32px',
              border: '1.5px solid #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FFFFFF',
              color: '#000000',
              transition: 'all 150ms ease',
              flexShrink: 0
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
            <IconGithub size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/aniket-bhadade/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            style={{
              width: '32px',
              height: '32px',
              border: '1.5px solid #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FFFFFF',
              color: '#000000',
              transition: 'all 150ms ease',
              flexShrink: 0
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
            <IconLinkedin size={15} />
          </a>

          <Button
            as="a"
            href="#contact"
            variant="dark"
            size="sm"
          >
            Get in touch
          </Button>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            border: '1.5px solid #000000',
            backgroundColor: '#FFFFFF',
            cursor: 'pointer'
          }}
          className="mobile-nav-toggle"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <IconClose size={18} /> : <IconMenu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #000000',
            borderBottom: '2px solid #000000',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
          className="mobile-nav-menu"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '15px',
                fontWeight: '600',
                color: '#000000',
                padding: '8px 0',
                borderBottom: '1px dashed #E0E0E0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{link.label}</span>
              <IconExternalLink size={14} />
            </a>
          ))}
          <div style={{ marginTop: '8px' }}>
            <Button
              as="a"
              href="#contact"
              variant="dark"
              size="md"
              style={{ width: '100%' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Get in touch
            </Button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-nav-toggle {
            display: none !important;
          }
          .mobile-nav-menu {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

import React from 'react';
import { Button } from '../ui/Button';
import { IconExternalLink, IconSend } from '../ui/Icons';

export const Hero = () => {
  return (
    <section
      id="home"
      style={{
        padding: '60px 0 40px 0',
        backgroundColor: '#FFFFFF',
        borderBottom: '2px solid #000000',
      }}
    >
      <div className="app-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Hero Text & CTAs */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 10px',
                border: '1px solid #000000',
                backgroundColor: '#F4F4F0',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: '600',
                marginBottom: '20px'
              }}
            >
              <span>●</span>
              <span>ASPIRING FULL STACK &amp; AI/ML DEVELOPER</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(42px, 7vw, 68px)',
                lineHeight: '0.98',
                fontWeight: '800',
                marginBottom: '20px',
                letterSpacing: '-0.03em',
              }}
            >
              Hello.<br />
              I'm Aniket.
            </h1>

            <p
              style={{
                fontSize: '18px',
                lineHeight: '1.55',
                color: '#222222',
                maxWidth: '480px',
                marginBottom: '28px',
              }}
            >
              Python, FastAPI, JavaScript &mdash; Building ML/DL Models &mdash; Incoming @ VIT Pune (IT)
            </p>

            {/* CTA Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              <Button
                as="a"
                href="#projects"
                variant="dark"
                size="lg"
              >
                View my work
              </Button>
              <Button
                as="a"
                href="#contact"
                variant="primary"
                size="lg"
              >
                <IconSend size={16} />
                Contact me
              </Button>
            </div>
          </div>

          {/* Right Column: Retro Mac Vector Illustration */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              userSelect: 'none'
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '360px',
                border: '2px solid #000000',
                backgroundColor: '#FFFFFF',
                boxShadow: '6px 6px 0px #000000',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              <svg
                viewBox="0 0 340 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto' }}
              >
                {/* Vintage Pen Tool Held by Hand */}
                <g id="pen-tool">
                  <path
                    d="M55 240 L55 120 C55 105 75 80 90 60 C105 80 125 105 125 120 L125 240 Z"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="90" cy="115" r="9" fill="#000000" />
                  <line x1="90" y1="60" x2="90" y2="106" stroke="#000000" strokeWidth="3" />
                  <path d="M70 240 L110 240 L115 260 L65 260 Z" fill="#000000" />
                  
                  {/* Stylized Holding Hand */}
                  <path
                    d="M45 180 C40 180 35 185 35 195 C35 205 45 210 55 210 L65 210"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M45 205 C38 205 32 210 32 220 C32 230 42 235 55 235 L65 235"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M45 230 C38 230 32 235 32 245 C32 255 42 260 55 260 L75 260"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Arm Base */}
                  <path
                    d="M50 260 L50 285 L130 285 L130 260"
                    stroke="#000000"
                    strokeWidth="3.5"
                    fill="#FFFFFF"
                  />
                </g>

                {/* Classic Macintosh Computer Body */}
                <g id="macintosh">
                  {/* Outer Case Bevel */}
                  <rect
                    x="150"
                    y="70"
                    width="160"
                    height="170"
                    rx="16"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="4"
                  />
                  
                  {/* Screen Bezel */}
                  <rect
                    x="170"
                    y="88"
                    width="120"
                    height="100"
                    rx="10"
                    fill="#000000"
                  />

                  {/* Inner Screen Surface */}
                  <rect
                    x="176"
                    y="94"
                    width="108"
                    height="88"
                    rx="6"
                    fill="#FFFFFF"
                  />

                  {/* Smiling Finder Face on Screen */}
                  <circle cx="210" cy="126" r="6" fill="#000000" />
                  <circle cx="250" cy="126" r="6" fill="#000000" />
                  {/* Nose */}
                  <path d="M230 128 L230 138 L224 138" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Smile */}
                  <path
                    d="M208 148 C220 162 240 162 252 148"
                    stroke="#000000"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Floppy Disk Drive Slot */}
                  <rect
                    x="240"
                    y="204"
                    width="50"
                    height="6"
                    rx="2"
                    fill="#000000"
                  />

                  {/* Rainbow Apple Logo Placeholder (Retro B&W Square) */}
                  <rect
                    x="172"
                    y="202"
                    width="10"
                    height="10"
                    fill="#000000"
                  />

                  {/* Computer Base Stand */}
                  <path
                    d="M140 240 L320 240 L310 262 L150 262 Z"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />

                  {/* Keyboard Base */}
                  <rect
                    x="170"
                    y="266"
                    width="110"
                    height="18"
                    rx="2"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="3"
                  />
                  <line x1="178" y1="274" x2="272" y2="274" stroke="#000000" strokeWidth="2" strokeDasharray="3 3" />

                  {/* Mouse with Cable */}
                  <rect
                    x="294"
                    y="268"
                    width="22"
                    height="16"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M305 268 C305 250 330 230 316 210 C310 200 315 185 324 175"
                    stroke="#000000"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>

                {/* Sparkling vector nodes */}
                <circle cx="170" cy="50" r="3" fill="#000000" />
                <circle cx="190" cy="40" r="4" fill="#000000" />
                <circle cx="210" cy="48" r="3" fill="#000000" />
              </svg>
              
              <div
                style={{
                  width: '100%',
                  borderTop: '1px dashed #000000',
                  marginTop: '8px',
                  paddingTop: '6px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  color: '#444444'
                }}
              >
                <span>aniket-bhadade.art</span>
                <span>1-BIT BITMAP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

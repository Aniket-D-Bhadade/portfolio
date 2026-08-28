import React from 'react';
import { WindowCard } from '../layout/WindowCard';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';
import { Toast } from '../ui/Toast';
import { useContactForm } from '../../hooks/useContactForm';
import { IconSend, IconMail, IconTerminal, IconCheck, IconGithub, IconLinkedin } from '../ui/Icons';

export const Contact = () => {
  const {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleSubmit,
    clearStatus
  } = useContactForm();

  return (
    <section
      id="contact"
      style={{
        padding: '64px 0',
        backgroundColor: '#FFFFFF'
      }}
    >
      <div className="app-container">
        {/* Section Header */}
        <div style={{ marginBottom: '32px' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: '6px',
              color: '#666666'
            }}
          >
            COMMUNICATIONS // SEND TRANSMISSION
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 44px)',
              fontWeight: '800',
              letterSpacing: '-0.02em',
              color: '#000000'
            }}
          >
            Get in touch
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'start'
          }}
        >
          {/* Left: Contact Form in Retro Window Chrome */}
          <WindowCard
            filename="send-transmission.eml"
            hasShadow={true}
            bodyPadding="24px"
          >
            {/* Status Toast Notification */}
            {submitStatus && (
              <div style={{ marginBottom: '20px' }}>
                <Toast
                  type={submitStatus.type}
                  title={submitStatus.type === 'success' ? 'TRANSMISSION COMPLETE' : 'TRANSMISSION ERROR'}
                  message={submitStatus.message}
                  onClose={clearStatus}
                />
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Honeypot Field for Spambots (Hidden visually, visible to bots) */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="website_url_hp">Do not fill this field</label>
                <input
                  type="text"
                  id="website_url_hp"
                  name="website_url_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website_url_hp}
                  onChange={handleChange}
                />
              </div>

              {/* Name & Email Row */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}
              >
                <Input
                  id="name"
                  name="name"
                  label="Your Name"
                  required
                  placeholder="e.g. Ada Lovelace"
                  value={values.name}
                  onChange={handleChange}
                  error={errors.name}
                  disabled={isSubmitting}
                />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  label="Email Address"
                  required
                  placeholder="ada@example.com"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  disabled={isSubmitting}
                />
              </div>

              {/* Subject Field */}
              <Input
                id="subject"
                name="subject"
                label="Subject"
                required
                placeholder="Project inquiry, consulting, or greeting"
                value={values.subject}
                onChange={handleChange}
                error={errors.subject}
                disabled={isSubmitting}
              />

              {/* Message Field */}
              <TextArea
                id="message"
                name="message"
                label="Message Payload"
                required
                rows={5}
                maxLength={5000}
                placeholder="Share project goals, timeline, and details..."
                value={values.message}
                onChange={handleChange}
                error={errors.message}
                disabled={isSubmitting}
              />

              {/* Action Toolbar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '8px',
                  borderTop: '1px dashed #CCCCCC',
                  marginTop: '8px'
                }}
              >
                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#666666' }}>
                  PROTECTED BY SLIDING RATE LIMIT &amp; BOT DEFENSE
                </div>

                <Button
                  type="submit"
                  variant="dark"
                  size="md"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                >
                  <IconSend size={15} />
                  <span>{isSubmitting ? 'Transmitting...' : 'Send message'}</span>
                </Button>
              </div>
            </form>
          </WindowCard>

          {/* Right: Direct Information Terminal */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <WindowCard
              filename="network-directory.sys"
              hasShadow={true}
              bodyPadding="24px"
            >
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <IconTerminal size={18} />
                Direct Channels
              </h3>

              <p style={{ fontSize: '14px', color: '#444444', marginBottom: '20px', lineHeight: '1.5' }}>
                Prefer direct communication or have a question? You can reach me directly across these verified channels.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a
                  href="mailto:aniket@example.com"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px',
                    border: '1px solid #000000',
                    backgroundColor: '#FFFFFF',
                    textDecoration: 'none',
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <IconMail size={16} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: '600' }}>
                      aniket@example.com
                    </span>
                  </div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}>EMAIL ↗</span>
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px',
                    border: '1px solid #000000',
                    backgroundColor: '#FFFFFF',
                    textDecoration: 'none',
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <IconGithub size={16} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: '600' }}>
                      github.com/aniket
                    </span>
                  </div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}>CODE ↗</span>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px',
                    border: '1px solid #000000',
                    backgroundColor: '#FFFFFF',
                    textDecoration: 'none',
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <IconLinkedin size={16} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: '600' }}>
                      linkedin.com/in/aniket
                    </span>
                  </div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}>CONNECT ↗</span>
                </a>
              </div>
            </WindowCard>

            {/* SLA / Availability Box */}
            <div
              style={{
                border: '1.5px solid #000000',
                backgroundColor: '#F4F4F0',
                padding: '16px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                lineHeight: '1.6'
              }}
            >
              <div style={{ fontWeight: '700', marginBottom: '4px', textTransform: 'uppercase' }}>
                RESPONSE SERVICE LEVEL (SLA)
              </div>
              <div style={{ color: '#444444' }}>
                Typical response time: &lt; 24 hours. Messages sent through this terminal are processed by FastAPI and delivered directly to my inbox.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

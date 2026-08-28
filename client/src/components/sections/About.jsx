import React from 'react';
import { WindowCard } from '../layout/WindowCard';
import { Badge } from '../ui/Badge';
import { skillsData, experienceTimeline } from '../../data/skillsData';
import { IconCode, IconFloppy, IconFolder } from '../ui/Icons';

export const About = () => {
  return (
    <section
      id="about"
      style={{
        padding: '64px 0',
        backgroundColor: '#F4F4F0',
        borderBottom: '2px solid #000000'
      }}
    >
      <div className="app-container">
        {/* Section Title */}
        <div style={{ marginBottom: '32px' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: '6px',
              color: '#555555'
            }}
          >
            SYSTEM PROFILE // ABOUT THE DEVELOPER
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 44px)',
              fontWeight: '800',
              letterSpacing: '-0.02em',
              color: '#000000'
            }}
          >
            About &amp; Experience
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
          {/* Left Column: Bio & Experience History Window */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <WindowCard
              filename="aniket-bio.txt"
              hasShadow={true}
              bodyPadding="24px"
            >
              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  marginBottom: '14px',
                  letterSpacing: '-0.01em'
                }}
              >
                Aniket Bhadade
              </h3>
              <p style={{ marginBottom: '14px', lineHeight: '1.6', color: '#333333' }}>
                Information Technology student with hands-on experience building backend systems and machine learning models. Enjoys turning ideas into working software — from designing APIs to training models that solve real problems.
              </p>
              <p style={{ marginBottom: '14px', lineHeight: '1.6', color: '#333333' }}>
                Skilled in <strong>Full Stack development (MERN)</strong> and <strong>AI/ML (ML, DL, RAG)</strong>, with a strong focus on <strong>FastAPI-based backend development</strong>.
              </p>
              <div
                style={{
                  backgroundColor: '#F4F4F0',
                  border: '1px solid #000000',
                  padding: '12px 16px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  marginTop: '8px'
                }}
              >
                <div>STATUS: INCOMING @ VIT PUNE — B.TECH IT (2026)</div>
                <div style={{ color: '#666666', marginTop: '4px' }}>PREV: GOVT. POLYTECHNIC NAGPUR — AI &amp; ML DIPLOMA · 95.55%</div>
              </div>
            </WindowCard>

            {/* Education Timeline */}
            <WindowCard
              filename="education-log.sys"
              hasShadow={true}
              bodyPadding="24px"
            >
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <IconFolder size={18} />
                Education &amp; Qualifications
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {experienceTimeline.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      borderLeft: '2px solid #000000',
                      paddingLeft: '16px',
                      position: 'relative'
                    }}
                  >
                    {/* Retro bullet marker */}
                    <div
                      style={{
                        position: 'absolute',
                        left: '-5px',
                        top: '4px',
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#000000'
                      }}
                    />
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: '700',
                        color: '#666666'
                      }}
                    >
                      {item.period}
                    </div>
                    <div
                      style={{
                        fontSize: '15px',
                        fontWeight: '700',
                        color: '#000000',
                        marginTop: '2px'
                      }}
                    >
                      {item.role}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        fontFamily: 'var(--font-mono)',
                        color: '#444444',
                        marginBottom: '6px'
                      }}
                    >
                      @ {item.company}
                    </div>
                    <div style={{ fontSize: '13px', color: '#444444', lineHeight: '1.5' }}>
                      {item.description}
                    </div>
                  </div>
                ))}
              </div>
            </WindowCard>
          </div>

          {/* Right Column: Skills Matrix */}
          <div id="skills">
            <WindowCard
              filename="system-capabilities.cfg"
              hasShadow={true}
              bodyPadding="24px"
            >
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <IconCode size={18} />
                Skills &amp; Technologies
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {skillsData.map((categoryGroup) => (
                  <div key={categoryGroup.category}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        borderBottom: '1px solid #000000',
                        paddingBottom: '4px',
                        marginBottom: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <span>{categoryGroup.category}</span>
                      <span style={{ fontSize: '11px', color: '#666666' }}>
                        {categoryGroup.items.length} MODULES
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                        gap: '8px'
                      }}
                    >
                      {categoryGroup.items.map((skill) => (
                        <div
                          key={skill.name}
                          style={{
                            border: '1px solid #000000',
                            backgroundColor: '#FFFFFF',
                            padding: '8px 10px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '3px'
                          }}
                        >
                          <div style={{ fontSize: '13px', fontWeight: '600', color: '#000000' }}>
                            {skill.name}
                          </div>
                          <div
                            style={{
                              fontSize: '11px',
                              fontFamily: 'var(--font-mono)',
                              color: '#666666',
                              display: 'flex',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span>{skill.level}</span>
                            <span>{skill.years}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </WindowCard>
          </div>
        </div>
      </div>
    </section>
  );
};

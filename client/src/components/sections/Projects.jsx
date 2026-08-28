import React, { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { projectsData } from '../../data/projectsData';

export const Projects = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend / UI', 'Backend Systems', 'Creative Tools'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section
      id="projects"
      style={{
        padding: '64px 0',
        backgroundColor: '#E7E7E0',
        backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)',
        backgroundSize: '10px 10px',
        borderBottom: '2px solid #000000'
      }}
    >
      <div className="app-container">
        {/* Section Title Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '32px',
            gap: '16px'
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: '6px',
                color: '#333333'
              }}
            >
              DIRECTORY // VOLUME_HD/PROJECTS
            </div>
            <h2
              style={{
                fontSize: 'clamp(32px, 5vw, 44px)',
                fontWeight: '800',
                letterSpacing: '-0.02em',
                color: '#000000'
              }}
            >
              Projects
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '4px',
              border: '1.5px solid #000000',
              backgroundColor: '#FFFFFF',
              padding: '3px'
            }}
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    border: 'none',
                    backgroundColor: isSelected ? '#000000' : 'transparent',
                    color: isSelected ? '#FFFFFF' : '#000000',
                    padding: '6px 12px',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 150ms ease'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div
            style={{
              border: '1.5px solid #000000',
              backgroundColor: '#FFFFFF',
              boxShadow: '4px 4px 0px #000000',
              overflow: 'hidden'
            }}
          >
            {/* Retro Window Chrome */}
            <div
              style={{
                height: '32px',
                backgroundColor: '#DFDFD8',
                borderBottom: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 12px',
                userSelect: 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', border: '1.5px solid #000000', backgroundColor: '#FFFFFF', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', border: '1.5px solid #000000', backgroundColor: '#FFFFFF', display: 'inline-block' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: '600' }}>projects-coming-soon.sys</span>
              <div style={{ width: '25px' }} />
            </div>
            {/* Body */}
            <div
              style={{
                padding: '48px 24px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '36px',
                  letterSpacing: '-0.02em',
                  fontWeight: '700',
                  color: '#000000'
                }}
              >
                [ _ ]
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '22px',
                  fontWeight: '700',
                  color: '#000000'
                }}
              >
                Projects coming soon
              </div>
              <p style={{ fontSize: '14px', color: '#555555', maxWidth: '400px', lineHeight: '1.6' }}>
                Real projects are on the way. This section will be populated with case studies, demos, and source links shortly.
              </p>
              <div
                style={{
                  marginTop: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1px solid #000000',
                  backgroundColor: '#F4F4F0',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: '600'
                }}
              >
                <span>STATUS: LOADING ASSETS...</span>
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px'
            }}
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

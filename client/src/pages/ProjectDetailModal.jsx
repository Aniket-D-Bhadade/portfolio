import React from 'react';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { IconGithub, IconExternalLink, IconCheck } from '../components/ui/Icons';

export const ProjectDetailModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project.filename}
      maxWidth="780px"
    >
      {/* Project Image Banner */}
      <div
        style={{
          width: '100%',
          maxHeight: '260px',
          border: '1.5px solid #000000',
          marginBottom: '20px',
          overflow: 'hidden',
          backgroundColor: '#F4F4F0'
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(100%)',
            display: 'block'
          }}
        />
      </div>

      {/* Header Info */}
      <div style={{ marginBottom: '16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '6px',
            fontSize: '12px',
            fontFamily: 'var(--font-mono)',
            color: '#666666'
          }}
        >
          <span>CATEGORY: {project.category.toUpperCase()}</span>
          <span>·</span>
          <span>COMPLETED: {project.completedDate}</span>
        </div>

        <h2
          style={{
            fontSize: '26px',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            marginBottom: '10px'
          }}
        >
          {project.title}
        </h2>

        {/* Tech Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {project.tags.map((tag) => (
            <Badge key={tag} size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Description Content */}
      <div
        style={{
          borderTop: '1.5px solid #000000',
          borderBottom: '1.5px solid #000000',
          padding: '16px 0',
          marginBottom: '20px',
          lineHeight: '1.6',
          fontSize: '15px',
          color: '#222222'
        }}
      >
        <p style={{ marginBottom: '16px' }}>{project.description}</p>

        {project.highlights && (
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: '700',
                textTransform: 'uppercase',
                marginBottom: '8px',
                color: '#000000'
              }}
            >
              Key Engineering Highlights:
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    fontSize: '14px',
                    color: '#333333'
                  }}
                >
                  <span style={{ marginTop: '2px', color: '#000000' }}>
                    <IconCheck size={14} />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer Action Links */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', gap: '10px' }}>
          {project.githubUrl && (
            <Button
              as="a"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
            >
              <IconGithub size={16} />
              View Source Code
            </Button>
          )}

          {project.liveUrl && (
            <Button
              as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              size="md"
            >
              <IconExternalLink size={16} />
              Launch Live Demo
            </Button>
          )}
        </div>

        <Button variant="subtle" size="md" onClick={onClose}>
          Close Window
        </Button>
      </div>
    </Modal>
  );
};

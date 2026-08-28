import React from 'react';
import { WindowCard } from '../layout/WindowCard';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { IconExternalLink, IconGithub } from '../ui/Icons';

export const ProjectCard = ({ project, onSelect }) => {
  return (
    <WindowCard
      filename={project.filename}
      hasShadow={true}
      bodyPadding="0px"
      style={{ height: '100%' }}
    >
      {/* Project Image Box with Bottom Border */}
      <div
        style={{
          width: '100%',
          height: '190px',
          borderBottom: '1.5px solid #000000',
          backgroundColor: '#F4F4F0',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(100%) contrast(110%)',
            display: 'block'
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            backgroundColor: '#000000',
            color: '#FFFFFF',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
            padding: '2px 6px',
            fontWeight: '600'
          }}
        >
          {project.category}
        </div>
      </div>

      {/* Project Card Text Content */}
      <div
        style={{
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between'
        }}
      >
        <div>
          <h3
            style={{
              fontSize: '20px',
              fontWeight: '700',
              marginBottom: '10px',
              letterSpacing: '-0.02em',
              color: '#000000'
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#333333',
              marginBottom: '16px'
            }}
          >
            {project.excerpt}
          </p>

          {/* Tags */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              marginBottom: '20px'
            }}
          >
            {project.tags.map((tag) => (
              <Badge key={tag} size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Card Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            paddingTop: '12px',
            borderTop: '1px dashed #CCCCCC'
          }}
        >
          <Button
            variant="primary"
            size="sm"
            onClick={() => onSelect(project)}
          >
            View project
          </Button>

          <div style={{ display: 'flex', gap: '6px' }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View source code on GitHub"
                style={{
                  width: '28px',
                  height: '28px',
                  border: '1px solid #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#FFFFFF',
                  color: '#000000'
                }}
              >
                <IconGithub size={14} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View live project"
                style={{
                  width: '28px',
                  height: '28px',
                  border: '1px solid #000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#FFFFFF',
                  color: '#000000'
                }}
              >
                <IconExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </WindowCard>
  );
};

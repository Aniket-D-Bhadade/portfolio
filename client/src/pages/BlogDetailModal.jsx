import React from 'react';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const BlogDetailModal = ({ post, isOpen, onClose }) => {
  if (!post) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={post.filename}
      maxWidth="780px"
    >
      {/* Header Info */}
      <div style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
            fontSize: '12px',
            fontFamily: 'var(--font-mono)',
            color: '#666666'
          }}
        >
          <span>PUBLISHED: {post.publishedDate}</span>
          <span>·</span>
          <span>ESTIMATED: {post.readingTime}</span>
          <span>·</span>
          <span>AUTHOR: {post.author.toUpperCase()}</span>
        </div>

        <h2
          style={{
            fontSize: '28px',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            lineHeight: '1.25',
            marginBottom: '14px'
          }}
        >
          {post.title}
        </h2>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {post.tags.map((tag) => (
            <Badge key={tag} size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Article Content Rendered */}
      <div
        style={{
          borderTop: '1.5px solid #000000',
          borderBottom: '1.5px solid #000000',
          padding: '24px 0',
          marginBottom: '24px',
          lineHeight: '1.7',
          fontSize: '15px',
          color: '#1A1A1A'
        }}
      >
        <div style={{ whiteSpace: 'pre-line', fontFamily: 'var(--font-body)' }}>
          {post.content}
        </div>
      </div>

      {/* Footer Modal Action */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="primary" size="md" onClick={onClose}>
          Close Document
        </Button>
      </div>
    </Modal>
  );
};

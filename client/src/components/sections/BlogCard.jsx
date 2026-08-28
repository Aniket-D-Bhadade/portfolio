import React from 'react';
import { WindowCard } from '../layout/WindowCard';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const BlogCard = ({ post, onSelect }) => {
  return (
    <WindowCard
      filename={post.filename}
      hasShadow={true}
      bodyPadding="0px"
      style={{ height: '100%' }}
    >
      {/* Blog Cover Thumbnail */}
      <div
        style={{
          width: '100%',
          height: '160px',
          borderBottom: '1.5px solid #000000',
          backgroundColor: '#FFFFFF',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <img
          src={post.coverImage}
          alt={post.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(100%)',
            display: 'block'
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #000000',
            color: '#000000',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
            padding: '2px 6px',
            fontWeight: '600'
          }}
        >
          {post.readingTime}
        </div>
      </div>

      {/* Post Content */}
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
          <div
            style={{
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
              color: '#666666',
              marginBottom: '6px',
              textTransform: 'uppercase'
            }}
          >
            {post.publishedDate} · {post.author}
          </div>

          <h3
            style={{
              fontSize: '18px',
              fontWeight: '700',
              lineHeight: '1.3',
              marginBottom: '10px',
              letterSpacing: '-0.01em',
              color: '#000000'
            }}
          >
            {post.title}
          </h3>

          <p
            style={{
              fontSize: '13px',
              lineHeight: '1.5',
              color: '#444444',
              marginBottom: '16px'
            }}
          >
            {post.excerpt}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              marginBottom: '16px'
            }}
          >
            {post.tags.map((tag) => (
              <Badge key={tag} size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: '12px', borderTop: '1px dashed #CCCCCC' }}>
          <Button
            variant="primary"
            size="sm"
            style={{ width: '100%' }}
            onClick={() => onSelect(post)}
          >
            Read article
          </Button>
        </div>
      </div>
    </WindowCard>
  );
};

import React, { useState } from 'react';
import { BlogCard } from './BlogCard';
import { blogData } from '../../data/blogData';

export const Blog = ({ onSelectPost }) => {
  const [selectedTag, setSelectedTag] = useState('All');

  const allTags = ['All', 'Design Systems', 'FastAPI', 'React', 'Security', 'UI/UX'];

  const filteredPosts = selectedTag === 'All'
    ? blogData
    : blogData.filter((p) => p.tags.includes(selectedTag));

  return (
    <section
      id="blog"
      style={{
        padding: '64px 0',
        backgroundColor: '#FFFFFF',
        borderBottom: '2px solid #000000'
      }}
    >
      <div className="app-container">
        {/* Section Header */}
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
                color: '#666666'
              }}
            >
              ARCHIVE // ARTICLES & ESSAYS
            </div>
            <h2
              style={{
                fontSize: 'clamp(32px, 5vw, 44px)',
                fontWeight: '800',
                letterSpacing: '-0.02em',
                color: '#000000'
              }}
            >
              From the blog
            </h2>
          </div>

          {/* Tags */}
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
            {allTags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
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
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}
        >
          {filteredPosts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              onSelect={onSelectPost}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

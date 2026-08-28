import React, { useState } from 'react';
import { Hero } from '../components/sections/Hero';
import { QuickLinks } from '../components/sections/QuickLinks';
import { Projects } from '../components/sections/Projects';
import { About } from '../components/sections/About';
import { Blog } from '../components/sections/Blog';
import { Contact } from '../components/sections/Contact';
import { ProjectDetailModal } from './ProjectDetailModal';
import { BlogDetailModal } from './BlogDetailModal';

export const Home = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [activeBlogPost, setActiveBlogPost] = useState(null);

  return (
    <main>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Quick Links Shortcut Strip */}
      <QuickLinks />

      {/* 3. Projects Section */}
      <Projects onSelectProject={(project) => setActiveProject(project)} />

      {/* 4. From the Blog Section */}
      <Blog onSelectPost={(post) => setActiveBlogPost(post)} />

      {/* 5. About & Skills Section */}
      <About />

      {/* 6. Contact Transmission Section */}
      <Contact />

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        project={activeProject}
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
      />

      {/* Interactive Blog Reader Modal */}
      <BlogDetailModal
        post={activeBlogPost}
        isOpen={Boolean(activeBlogPost)}
        onClose={() => setActiveBlogPost(null)}
      />
    </main>
  );
};

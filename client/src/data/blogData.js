export const blogData = [
  {
    id: 'post-01',
    slug: 'modern-retro-web-design-principles',
    filename: '2024-08-07-blog.pdf',
    title: 'Engineering Tactility: Modern Web UIs with Retro Mac Aesthetics',
    excerpt: 'Why the high-contrast monochrome constraints of early GUI systems create stronger visual hierarchy and sharper digital ergonomics.',
    publishedDate: '2024-08-07',
    readingTime: '4 min read',
    tags: ['Design Systems', 'UI/UX', 'Retro', 'Architecture'],
    author: 'Aniket',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300"><rect width="600" height="300" fill="%23FFFFFF"/><rect x="40" y="30" width="520" height="240" fill="%23F4F4F0" stroke="%23000000" stroke-width="2"/><line x1="40" y1="65" x2="560" y2="65" stroke="%23000000" stroke-width="2"/><circle cx="65" cy="48" r="4.5" fill="%23000000"/><circle cx="80" cy="48" r="4.5" fill="%23000000"/><text x="105" y="52" font-family="monospace" font-weight="bold" font-size="13" fill="%23000000">ARTICLE_DOC_01.pdf</text><line x1="70" y1="100" x2="530" y2="100" stroke="%23000000" stroke-width="2"/><line x1="70" y1="130" x2="480" y2="130" stroke="%23666666" stroke-width="1.5"/><line x1="70" y1="155" x2="510" y2="155" stroke="%23666666" stroke-width="1.5"/><line x1="70" y1="180" x2="350" y2="180" stroke="%23666666" stroke-width="1.5"/><rect x="70" y="210" width="80" height="30" fill="%23000000"/><text x="85" y="230" font-family="monospace" font-weight="bold" font-size="12" fill="%23FFFFFF">READ</text></svg>',
    content: `## The Power of Constraint in Digital Design

Modern web interfaces frequently drown user attention in gradient blurs, heavy motion, and saturated palettes. By returning to the foundational ethos of early personal computing—specifically the Susan Kare and Macintosh System 1–7 era—we rediscover the power of intentional contrast and tactile window chrome.

### 1. Spatial Windows and Digital Tangibility
When user interface cards mimic desktop windows with title bars and distinct double-ring window widgets, cognitive load decreases. The user intuitively grasps containment, hierarchy, and affordance.

### 2. High Contrast and Accessibility
Pure monochrome (\`#000000\` on \`#FFFFFF\` / \`#F4F4F0\`) achieves maximum luminance contrast, ensuring readability in all lighting conditions and effortlessly satisfying WCAG AAA standards.

### 3. Performance as a Design Feature
Stripping away heavy 3D rendering engines and decorative animation libraries drops the bundle footprint dramatically. What remains is lightning-fast HMR, sub-100ms first contentful paint, and buttery smooth responsive reflows.`
  },
  {
    id: 'post-02',
    slug: 'building-resilient-fastapi-services',
    filename: '2024-08-06-blog.pdf',
    title: 'Hardening FastAPI Endpoints: Sliding Rate Limiting & Bot Defense',
    excerpt: 'A deep dive into layered backend security, asynchronous email workers, and bot mitigation strategies for public web APIs.',
    publishedDate: '2024-08-06',
    readingTime: '6 min read',
    tags: ['FastAPI', 'Python', 'Security', 'Backend'],
    author: 'Aniket',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300"><rect width="600" height="300" fill="%23F4F4F0"/><rect x="40" y="30" width="520" height="240" fill="%23FFFFFF" stroke="%23000000" stroke-width="2"/><line x1="40" y1="65" x2="560" y2="65" stroke="%23000000" stroke-width="2"/><circle cx="65" cy="48" r="4.5" fill="%23000000"/><circle cx="80" cy="48" r="4.5" fill="%23000000"/><text x="105" y="52" font-family="monospace" font-weight="bold" font-size="13" fill="%23000000">SEC_AUDIT_REPORT.pdf</text><rect x="70" y="90" width="200" height="60" fill="%23000000"/><text x="85" y="125" font-family="monospace" font-weight="bold" font-size="14" fill="%23FFFFFF">FASTAPI SECURITY</text><rect x="290" y="90" width="230" height="60" fill="%23F4F4F0" stroke="%23000000" stroke-width="1.5"/><text x="310" y="125" font-family="monospace" font-size="13" fill="%23000000">RATE_LIMIT: 15/MIN</text><line x1="70" y1="180" x2="520" y2="180" stroke="%23000000" stroke-width="1.5"/><line x1="70" y1="210" x2="440" y2="210" stroke="%23666666" stroke-width="1.5"/></svg>',
    content: `## Building Resilient Public Endpoints

Public contact and registration endpoints are the most frequent targets of automated credential testing, spam scrapers, and denial-of-service attempts. Here is how we construct layered defense mechanisms in FastAPI.

### 1. Sliding Window In-Memory Rate Limiting
Instead of naive fixed-window counters that can be overwhelmed at window boundaries, a sliding window maintains timestamp histories per client IP, preventing burst flooding while preserving legitimate bursts.

### 2. The Honeypot Strategy
Bots crawl forms by inspecting the DOM and aggressively filling all \`<input>\` elements. By creating a hidden input (\`website_url_hp\`) with styling that human users never interact with, we can identify automated bots without degrading user experience with frustrating CAPTCHAs.

### 3. Asynchronous SMTP Offloading
SMTP handshakes can take hundreds of milliseconds. By executing mail delivery asynchronously or delegating to thread workers via \`asyncio.to_thread\`, we ensure the HTTP worker threads remain completely unblocked.`
  },
  {
    id: 'post-03',
    slug: 'component-driven-react-tokens',
    filename: '2024-07-28-blog.pdf',
    title: 'Zero-Dependency Design Tokens with CSS Custom Properties in React',
    excerpt: 'How to build a modular token system that keeps your codebase clean, flexible, and completely free of component library bloat.',
    publishedDate: '2024-07-28',
    readingTime: '5 min read',
    tags: ['React', 'CSS', 'Frontend', 'Vite'],
    author: 'Aniket',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300"><rect width="600" height="300" fill="%23FFFFFF"/><rect x="40" y="30" width="520" height="240" fill="%23F4F4F0" stroke="%23000000" stroke-width="2"/><line x1="40" y1="65" x2="560" y2="65" stroke="%23000000" stroke-width="2"/><circle cx="65" cy="48" r="4.5" fill="%23000000"/><circle cx="80" cy="48" r="4.5" fill="%23000000"/><text x="105" y="52" font-family="monospace" font-weight="bold" font-size="13" fill="%23000000">TOKENS_MANIFEST.sys</text><rect x="70" y="90" width="130" height="40" fill="%23FFFFFF" stroke="%23000000" stroke-width="1.5"/><text x="85" y="115" font-family="monospace" font-size="12" fill="%23000000">--color-bg</text><rect x="220" y="90" width="130" height="40" fill="%23000000"/><text x="235" y="115" font-family="monospace" font-size="12" fill="%23FFFFFF">--color-text</text><rect x="370" y="90" width="150" height="40" fill="%23FFFFFF" stroke="%23000000" stroke-width="1.5"/><text x="385" y="115" font-family="monospace" font-size="12" fill="%23000000">--border-width</text></svg>',
    content: `## Minimalist Design Systems

Heavy component libraries often lock applications into rigid layout assumptions. By building a pure design token system with CSS custom properties and atomic React components, you retain complete visual freedom.

### Token Layers
- **Primitive Tokens**: Base values for colors, font families, and line heights.
- **Semantic Tokens**: Context-specific variables like \`--surface-card\`, \`--border-contrast\`, and \`--action-hover\`.
- **Component Atoms**: Tiny, composable building blocks like \`WindowCard\`, \`Button\`, and \`Badge\` that consume semantic tokens directly.`
  }
];

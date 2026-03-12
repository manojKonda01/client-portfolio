# Development Guide - Harika's Portfolio

## 📋 Project Overview

This is a premium, production-ready personal portfolio website built for Harika Paamu, a Data Scientist specializing in ML, NLP, and Generative AI. The website showcases professional experience, skills, education, and provides multiple ways to get in touch.

## 🏗️ Architecture

### Component Hierarchy

```
App
├── AnimatedBackground (with particles)
├── Header (sticky navigation)
├── Main Content
│   ├── HeroSection
│   ├── SkillsSection
│   ├── ExperienceSection
│   ├── EducationSection & CertificationsSection
│   └── ContactSection
└── Footer
```

### Data Flow

- **Global Data**: Centralized in `/src/utils/data.ts`
- **Animations**: Reusable variants in `/src/utils/animations.ts`
- **Hooks**: Custom hooks in `/src/hooks/index.ts`
- **Components**: Modular UI components in `/src/components/`
- **Sections**: Page sections in `/src/sections/`

## 🎨 Design System

### Color Palette

**Dark Theme (Default)**
- Background: `#0B0F19` (dark)
- Secondary: `#1a1f2e` (dark-secondary)
- Tertiary: `#252d3d` (dark-tertiary)
- Primary: Indigo (`#6b47ff` - primary-500)
- Accent: Cyan (`#00bfff` - accent-500)

**Light Theme**
- Background: White
- Text: Dark gray

### Typography

- **Font Family**: Inter (from Google Fonts)
- **Hero Heading**: Bold, 5xl-8xl responsive
- **Section Headings**: Bold, 4xl-5xl
- **Body Text**: 400-500 weight
- **Labels**: 600 weight, small size

### Components

**UI Components** (`/src/components/UI.tsx`)
- `Section`: Wrapper with scroll animations
- `Container`: Max-width container (7xl)
- `GradientText`: Multi-color gradient text
- `GlassCard`: Glassmorphism card component
- `Button`: Primary, secondary, outline variants
- `Badge`: Colored badge component

### Animation Philosophy

All animations follow these principles:
- **Smooth**: Duration 0.6s-0.8s with easing curves
- **Purposeful**: Support user interaction and information hierarchy
- **Accessible**: Respects `prefers-reduced-motion`
- **Performance**: Uses GPU-accelerated transforms

**Animation Types:**
- Scroll Reveal: Elements appear as they scroll into view
- Hover Effects: Elevation (y: -4px), scale (1.05x), glow
- Page Transitions: Fade and slide effects
- Stagger: Cascading animations on lists

## 📝 Data Structure

### Portfolio Data (`/src/utils/data.ts`)

```typescript
// Personal info
portfolioData: {
  name, title, tagline, description, email, location, resumeUrl
}

// Organized by category
skillsData: {
  'Core ML & AI': [...],
  'Generative AI & NLP': [...],
  'Data & MLOps': [...],
  'Cloud & Tools': [...]
}

// Timeline format
experienceData: [{
  id, role, company, location, duration, highlights: [...]
}]

// Education records
educationData: [{
  id, degree, institution, duration, gpa
}]

// Certifications
certificationsData: [{
  id, title, issuer, date
}]
```

## 🔧 Key Features Implementation

### 1. Scroll-Triggered Animations

Using Framer Motion's `whileInView`:

```tsx
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, amount: 0.3 }}
>
  Content
</motion.div>
```

### 2. Sticky Header with Scroll Detection

```tsx
// Header component uses useScrollPosition hook
const scrollPosition = useScrollPosition();
const isScrolled = scrollPosition > 50;
// Apply styles conditionally based on scroll state
```

### 3. Smooth Scroll Navigation

```tsx
const handleNavClick = (href: string) => {
  const elementId = href.replace('#', '');
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
```

### 4. Dark/Light Theme Toggle

```tsx
// Theme stored in localStorage and document.documentElement class
const updateTheme = (isDark: boolean) => {
  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
};
```

### 5. Animated Background

**Components:**
- Gradient blobs (animated with x, y transforms)
- Floating particles (opacity + position animations)
- Grid overlay (subtle background pattern)

All run at 20-25s duration for smooth, continuous motion.

### 6. Glass Card Hover Effects

```tsx
<GlassCard hoverable className="...">
  {/* Hover animation: y: -4px, scale: 1.02 */}
  {/* Border glows on hover */}
</GlassCard>
```

## 🎯 Responsive Design Strategy

### Breakpoints (Tailwind)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

### Mobile-First Approach

1. **Hero Section**
   - Text: 5xl (mobile) → 8xl (desktop)
   - CTA buttons stack vertically on mobile

2. **Skills Section**
   - Grid: 1 column → 3 columns

3. **Experience Timeline**
   - Cards full width on mobile
   - Alternating layout on desktop

4. **Header Navigation**
   - Hidden menu on mobile (hamburger)
   - Full nav on desktop

## 🚀 Performance Optimizations

### Build Optimizations
- **Code Splitting**: Automatic via Vite
- **Tree Shaking**: Unused exports removed
- **CSS Purging**: Only used Tailwind classes included
- **Minification**: Automated in build process

### Runtime Optimizations
- **Lazy Animations**: Start only when in viewport
- **GPU Acceleration**: Using `transform` and `opacity`
- **Reduced Repaints**: Using Framer Motion for efficient updates
- **Responsive Images**: SVG icons (scalable, minimal size)

### Bundle Analysis
Run: `npm run build` - Check dist folder size

Target: < 100KB gzipped (excluding node_modules)

## ♿ Accessibility Implementation

### Semantic HTML
- `<header>`, `<main>`, `<section>`, `<footer>`
- Proper heading hierarchy (h1 → h2 → h3)

### ARIA Labels
```tsx
<motion.button aria-label="Toggle theme">
  {isDarkMode ? <Sun /> : <Moon />}
</motion.button>
```

### Keyboard Navigation
- Tab navigation through all interactive elements
- Enter/Space to activate buttons
- Smooth scroll on button clicks

### Contrast
- Text on background: 7:1+ contrast ratio
- Focus indicators: 2px ring with 50%+ opacity

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🔌 Custom Hooks

### `useScrollReveal(options)`
Detects when element enters viewport

```tsx
const { ref, isVisible } = useScrollReveal();
// Use ref on element, isVisible for conditional rendering/styling
```

### `useTheme()`
Manages dark/light theme state

```tsx
const { isDark, toggleTheme } = useTheme();
```

### `useScrollPosition()`
Tracks vertical scroll position

```tsx
const scrollPosition = useScrollPosition();
// Use for sticky header, fade effects, etc.
```

## 📱 Mobile Considerations

### Viewport Meta Tag
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Touch Interactions
- Larger tap targets (44px minimum)
- No hover on mobile (using CSS media queries)
- Smooth animations (60fps on mobile devices)

### Performance on Mobile
- Reduced particle count in background
- Simplified animations on lower-end devices
- CSS media queries for device-specific styles

## 🔐 Security

### XSS Prevention
- React auto-escapes JSX content
- No dangerouslySetInnerHTML used
- User input validated in contact form

### CSP (Content Security Policy)
Add to deployment:
```
Content-Security-Policy: 
  default-src 'self';
  script-src 'self' 'wasm-unsafe-eval';
  style-src 'self' 'unsafe-inline';
  font-src 'self' fonts.googleapis.com;
```

## 🧪 Testing Strategy

### Manual Testing
1. **Cross-browser**: Chrome, Firefox, Safari, Edge
2. **Responsive**: 320px, 768px, 1024px, 1920px widths
3. **Interactions**: Hover, click, scroll, keyboard nav
4. **Theme**: Toggle dark/light mode persistence

### Automated Testing (Future)
```bash
# Add vitest and testing-library
npm install -D vitest @testing-library/react
```

## 📊 SEO Optimization

### Meta Tags (in index.html)
- Title: Unique, keyword-rich
- Description: 155-160 characters
- OG tags: Social media sharing
- Theme color: Dark theme branding

### Semantic HTML
- Proper heading hierarchy
- Alt text for images
- Structured data (JSON-LD ready)

### Performance Metrics
- **LCP**: < 2.5s (Largest Contentful Paint)
- **FID**: < 100ms (First Input Delay)
- **CLS**: < 0.1 (Cumulative Layout Shift)

## 🚢 Deployment Checklist

- [ ] Update `portfolioData` with real information
- [ ] Replace social links (LinkedIn, GitHub, email)
- [ ] Update resume URL
- [ ] Test all links and forms
- [ ] Verify dark/light mode works
- [ ] Test on mobile devices
- [ ] Check for console errors
- [ ] Optimize images if any
- [ ] Set up analytics (if needed)
- [ ] Configure domain and SSL
- [ ] Test on target browsers
- [ ] Monitor Core Web Vitals

## 📚 External Resources

### Tailwind CSS
- Docs: https://tailwindcss.com
- Config: Detailed in `/tailwind.config.js`

### Framer Motion
- Docs: https://www.framer.com/motion/
- Animation recipes: Official examples

### Lucide Icons
- Icons: https://lucide.dev
- Search: Find icons by name

### React Hooks
- Docs: https://react.dev/reference/react

## 🐛 Troubleshooting

### Animations not working
1. Check Framer Motion is installed: `npm list framer-motion`
2. Verify viewport prop in whileInView
3. Check CSS transition conflicts

### Theme not persisting
1. Verify localStorage in browser
2. Check document.documentElement.classList
3. Clear cache and reload

### Build errors
1. Run `npm install` to ensure dependencies
2. Check Node.js version (18+)
3. Clear node_modules and reinstall

### Styling issues
1. Verify Tailwind CSS is properly configured
2. Check PostCSS config exists
3. Ensure @tailwind directives in index.css
4. Rebuild with `npm run build`

## 📞 Support & Contact

For issues or questions:
- GitHub Issues: Project repository
- Email: harika@example.com
- LinkedIn: Direct message

---

Last Updated: March 2026
Version: 1.0.0

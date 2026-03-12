# Quick Start Guide

Get the portfolio up and running in 5 minutes! ⚡

## Prerequisites

- **Node.js** 18+ (Download from https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- A text editor (VS Code recommended)

## Installation (2 minutes)

```bash
# 1. Navigate to project directory
cd portfolio-website

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The site will automatically open at **http://localhost:3000**

## Basic Customization (3 minutes)

### 1. Update Your Information

Edit `/src/utils/data.ts`:

```typescript
export const portfolioData = {
  name: 'Harika Paamu',           // ← Your name
  title: 'Data Scientist · ...',  // ← Your title
  email: 'harika@example.com',    // ← Your email
  // ... update other fields
};
```

### 2. Update Skills

In the same file, modify the `skillsData` object:

```typescript
export const skillsData = {
  'Category Name': [
    'Skill 1',
    'Skill 2',
    'Skill 3',
  ],
};
```

### 3. Update Experience

Modify `experienceData`:

```typescript
{
  id: 1,
  role: 'Your Job Title',
  company: 'Company Name',
  location: 'City, Country',
  duration: 'Month YYYY – Present',
  highlights: [
    'Achievement 1',
    'Achievement 2',
  ],
}
```

### 4. Update Social Links

In `/src/utils/data.ts`, update the social links:

```typescript
export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourprofile',  // ← Your URL
  },
  // ... other links
];
```

## Building for Production

```bash
# Build the optimized production version
npm run build

# Preview the production build locally
npm run serve
```

The optimized files will be in the `dist/` folder.

## Deployment

### Option 1: Vercel (Recommended - Free)

```bash
npm install -g vercel
vercel
# Follow the prompts
```

### Option 2: Netlify (Free)

1. Go to https://netlify.com
2. Click "New site from Git"
3. Connect your repository
4. Netlify auto-deploys on every push!

### Option 3: GitHub Pages

```bash
npm run build
# Push the dist/ folder to gh-pages branch
```

## Common Customizations

### Change Colors

Edit `/tailwind.config.js` in the `colors` section:

```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR', // Change primary color
  },
  accent: {
    500: '#YOUR_COLOR', // Change accent color
  },
}
```

### Change Theme Toggle Position

Edit `/src/App.tsx`:

```tsx
<div className="fixed bottom-8 right-8 z-40">
  {/* Move this div to change position */}
</div>
```

### Disable Dark Mode Background Animations

In `/src/App.tsx`, comment out:

```tsx
{/* <AnimatedBackground /> */}
```

### Change Animation Speed

Edit specific animations in component files. For example, in `/src/sections/HeroSection.tsx`:

```tsx
transition={{
  duration: 0.8,  // ← Change this (lower = faster)
}}
```

## Troubleshooting

### "Port 3000 already in use"

```bash
# Use a different port
npm run dev -- --port 3001
```

### "Module not found" errors

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Styles not appearing

```bash
# Rebuild the CSS
npm run build
```

### Dark mode not working

Check that `index.html` has the `dark` class:

```html
<html lang="en" class="dark">
```

## File Structure Quick Reference

```
src/
├── App.tsx                    ← Main app component
├── main.tsx                   ← Entry point
├── index.css                  ← Global styles
├── components/
│   ├── Header.tsx            ← Navigation bar
│   ├── Footer.tsx            ← Footer
│   ├── Background.tsx        ← Animated background
│   └── UI.tsx                ← Reusable components
├── sections/
│   ├── HeroSection.tsx       ← Landing section
│   ├── SkillsSection.tsx     ← Skills showcase
│   ├── ExperienceSection.tsx ← Work experience
│   ├── EducationSection.tsx  ← Education & certs
│   └── ContactSection.tsx    ← Contact form
└── utils/
    └── data.ts               ← ⭐ UPDATE THIS ⭐
```

## Next Steps

1. ✅ Update `/src/utils/data.ts` with your information
2. ✅ Test locally with `npm run dev`
3. ✅ Build with `npm run build`
4. ✅ Deploy to Vercel or Netlify
5. ✅ Configure your custom domain

## Support

- **Documentation**: See `DEVELOPMENT.md`
- **README**: See `README.md`
- **Tailwind CSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion/

## Tips & Tricks

- 💡 Use Ctrl+K or Cmd+K in VS Code to search files
- 💡 Use Ctrl+H or Cmd+H to replace text across files
- 💡 Use the browser DevTools to inspect elements
- 💡 Test mobile view with Ctrl+Shift+M or Cmd+Shift+M

## Performance Tips

- Keep descriptions concise (improves readability)
- Optimize images if you add any
- Test on slow 3G to check performance
- Use Chrome DevTools > Lighthouse for scoring

---

**Ready to launch?** 🚀 Deploy your portfolio today!

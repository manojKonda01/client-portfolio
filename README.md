# Portfolio Website

A modern, responsive portfolio website built with cutting-edge web technologies to showcase professional work and accomplishments.

> **Client Project**: This website was developed as a professional client project.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works seamlessly across all devices
- **Dark Mode Support**: Theme toggle for enhanced user experience and accessibility
- **Smooth Animations**: Beautiful transitions and animations powered by Framer Motion
- **Modern UI Components**: Pre-built, customizable components using shadcn/ui
- **Fast Performance**: Optimized build process with Vite for lightning-fast load times
- **Type Safe**: Built with TypeScript for robust and maintainable code

## 🛠️ Technology Stack

This portfolio website is developed using modern web development tools and frameworks:

### Core Technologies
- **[Vite](https://vitejs.dev/)** - Next generation frontend build tool for blazing fast development
- **[React 18](https://react.dev/)** - A JavaScript library for building user interfaces with components
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript for enhanced code quality
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework for rapid UI development

### Additional Libraries & Tools
- **[Framer Motion](https://www.framer.com/motion/)** - A production-ready motion library for React
- **[Lucide React](https://lucide.dev/)** - Beautiful, consistent SVG icon library
- **[React Icons](https://react-icons.github.io/react-icons/)** - Popular icon library integration
- **[React Router DOM](https://reactrouter.com/)** - Client-side routing for single-page applications
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable components built on Radix UI and Tailwind CSS
- **[Class Variance Authority](https://cva.style/)** - CSS-in-JS solution for type-safe component variants
- **[PostCSS](https://postcss.org/)** - A tool for transforming CSS with JavaScript plugins
- **[Autoprefixer](https://autoprefixer.github.io/)** - Automatically adds vendor prefixes to CSS

## 📦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

The application will open automatically at `http://localhost:3000`

### Build for Production

To create an optimized production build:

```bash
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run serve
# or
yarn serve
```

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Background.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── UI.tsx
│   │   └── index.ts
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── index.ts
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions and data
│   │   ├── animations.ts
│   │   ├── data.ts
│   │   └── index.ts
│   ├── assets/              # Static assets
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── shadcn.config.ts     # shadcn configuration
├── public/                  # Static files
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── package.json             # Project dependencies
└── README.md                # This file
```

## 🎨 Customization

The portfolio website is highly customizable. Modify the following files to personalize it:

- **Content**: Update `src/utils/data.ts` with your information
- **Styling**: Edit `src/index.css` and `tailwind.config.js` for custom themes
- **Components**: Customize components in `src/components/` and `src/sections/`
- **Colors & Theme**: Adjust theme settings in `tailwind.config.js`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Vercel will automatically build and deploy on every push

### Deploy to GitHub Pages

1. Update the `vite.config.ts` with your repository name:
```typescript
export default defineConfig({
  base: '/portfolio-website/',
  // ... rest of config
})
```

2. Build and deploy:
```bash
npm run build
```

3. Push the `dist` folder to your GitHub Pages branch

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

Special appreciation to **GitHub Copilot** for providing intelligent code suggestions and accelerating the development process. The AI-powered coding assistant was instrumental in implementing features, optimizing code, and ensuring best practices throughout the project.

Additional thanks to:
- The open-source community for the amazing libraries and tools used in this project
- [Vite](https://vitejs.dev/) team for the blazing fast build tool
- [React](https://react.dev/) team for the excellent JavaScript library
- [Tailwind Labs](https://tailwindlabs.com/) for the utility-first CSS framework
- All contributors and maintainers of the libraries used

## 📧 Contact

For inquiries or feedback, please reach out through the contact section on the portfolio website.

---

**Made with ❤️ using Vite, React, TypeScript, and Tailwind CSS**

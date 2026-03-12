import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import { AnimatedBackground } from './components/Background';
import HeroSection from './sections/HeroSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import ContactSection from './sections/ContactSection';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, []);

  return (
    <div className="relative min-h-screen dark:bg-dark dark:text-white light:bg-white light:text-gray-900 overflow-hidden">
      {/* Animated background */}
      <AnimatedBackground />

      {/* Theme toggle (floating) */}
      <div className="fixed bottom-8 right-8 z-40">
        <ThemeToggle />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Header />
        <main className="pt-16 md:pt-20">
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
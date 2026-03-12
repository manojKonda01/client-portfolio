import { motion } from 'framer-motion';
import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/harika',
      label: 'LinkedIn',
    },
    {
      icon: Github,
      href: 'https://github.com/harika',
      label: 'GitHub',
    },
    {
      icon: Mail,
      href: 'mailto:harika@example.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="relative dark:border-t dark:border-white/10 dark:bg-dark-secondary/50 dark:backdrop-blur-xl light:border-t light:border-gray-200 light:bg-white/50 light:backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-16">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Text section */}
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold dark:text-white light:text-gray-900 mb-4">
              Thanks for visiting
            </h3>
            <p className="dark:text-white/60 light:text-gray-600 text-sm md:text-base">
              Feel free to connect with me on social media or send me an email.
              I'm always happy to discuss new ideas and collaborations.
            </p>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-6">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border dark:border-white/20 light:border-gray-200 dark:bg-white/5 light:bg-gray-100 p-4 dark:text-white light:text-gray-900 transition-all hover:border-accent-400/50 hover:bg-accent-400/10 backdrop-blur-sm"
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={link.label}
                >
                  <Icon className="h-6 w-6" />
                </motion.a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Bottom text */}
          <div className="text-center space-y-2">
            <p className="dark:text-white/60 light:text-gray-600 text-sm flex items-center justify-center gap-2">
              Made with <Heart className="h-4 w-4 text-accent-400" /> by Harika
              Paamu
            </p>
            <p className="dark:text-white/40 light:text-gray-500 text-xs">
              © {currentYear} All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Gradient border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-500/20 to-transparent" />
    </footer>
  );
};

export default Footer;
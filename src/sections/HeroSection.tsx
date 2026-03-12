import { motion } from 'framer-motion';
import { Download, Mail, Linkedin, Github } from 'lucide-react';
import React from 'react';
import { portfolioData } from '../utils/data';
import { Button, Container, GradientText } from '../components/UI';
import { ScrollIndicator, ParticleField } from '../components/Background';

const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.34, 1.56, 0.64, 1],
      },
    },
  };

  const nameVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.34, 1.56, 0.64, 1],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20"
    >
      <ParticleField count={30} />

      <Container className="relative z-10">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Animated greeting */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block rounded-full border border-accent-400/30 bg-accent-400/10 px-4 py-2 text-sm text-accent-300 backdrop-blur-sm">
              Welcome to my portfolio
            </span>
          </motion.div>

          {/* Name with gradient */}
          <motion.h1
            variants={nameVariants}
            className="mb-4 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            <GradientText>{portfolioData.name}</GradientText>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="mb-6 text-xl md:text-2xl text-white/80"
          >
            {portfolioData.title}
          </motion.h2>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-8 max-w-2xl text-base md:text-lg text-white/60 leading-relaxed"
          >
            {portfolioData.tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-12 max-w-3xl text-white/50 text-sm md:text-base leading-relaxed"
          >
            {portfolioData.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              variant="primary"
              size="lg"
              className="group"
              href={portfolioData.resumeUrl}
              as="a"
            >
              <Download className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
              Download Resume
            </Button>
            <Button variant="secondary" size="lg">
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-12 flex justify-center gap-6"
          >
            <motion.a
              href="https://linkedin.com/in/harika"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 bg-white/5 p-3 text-white transition-all hover:border-accent-400/50 hover:bg-accent-400/10 backdrop-blur-sm"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="https://github.com/harika"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 bg-white/5 p-3 text-white transition-all hover:border-accent-400/50 hover:bg-accent-400/10 backdrop-blur-sm"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="mailto:harika@example.com"
              className="rounded-full border border-white/20 bg-white/5 p-3 text-white transition-all hover:border-accent-400/50 hover:bg-accent-400/10 backdrop-blur-sm"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="h-5 w-5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
};

export default HeroSection;

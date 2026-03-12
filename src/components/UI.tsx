import { motion } from 'framer-motion';
import React, { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  animateOnScroll?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  id,
  className = '',
  children,
  animateOnScroll = true,
}) => {
  return (
    <motion.section
      id={id}
      className={`relative w-full px-4 py-20 md:py-32 ${className}`}
      initial={animateOnScroll ? { opacity: 0, y: 40 } : {}}
      whileInView={animateOnScroll ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.section>
  );
};

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export const Container: React.FC<ContainerProps> = ({
  className = '',
  children,
}) => {
  return (
    <div className={`mx-auto max-w-7xl ${className}`}>{children}</div>
  );
};

interface GradientTextProps {
  children: ReactNode;
  className?: string;
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  className = '',
}) => {
  return (
    <span
      className={`bg-gradient-to-r from-primary-400 via-accent-400 to-primary-600 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
};

interface GlassCardProps {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  hoverable?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  className = '',
  children,
  onClick,
  hoverable = true,
}) => {
  return (
    <motion.div
      className={`rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 ${
        hoverable ? 'hover:bg-white/10 hover:border-accent-400/30' : ''
      } ${className}`}
      whileHover={hoverable ? { y: -4, scale: 1.02 } : {}}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  href?: string;
  as?: 'button' | 'a';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  href,
  as = 'button',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary:
      'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:from-primary-600 hover:to-accent-600 focus:ring-primary-500',
    secondary:
      'bg-white/10 text-white hover:bg-white/20 border border-white/20 focus:ring-white/20',
    outline:
      'border-2 border-primary-500 text-primary-400 hover:bg-primary-500/10 focus:ring-primary-500',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (as === 'a' && href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
    >
      {children}
    </motion.button>
  );
};

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className = '',
  variant = 'default',
}) => {
  const variants = {
    default: 'bg-primary-500/20 text-primary-300',
    success: 'bg-green-500/20 text-green-300',
    warning: 'bg-yellow-500/20 text-yellow-300',
    danger: 'bg-red-500/20 text-red-300',
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

import { motion } from 'framer-motion';
import React from 'react';
import { experienceData } from '../utils/data';
import { Container, GradientText, GlassCard } from '../components/UI';
import { CheckCircle2, MapPin, Calendar } from 'lucide-react';

interface ExperienceCardProps {
  experience: (typeof experienceData)[number];
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <GlassCard className="relative overflow-hidden group">
        {/* Gradient border effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-accent-500/0 to-primary-500/0 group-hover:from-primary-500/10 group-hover:via-accent-500/10 group-hover:to-primary-500/10 transition-all duration-300" />

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-accent-300 transition-colors">
                {experience.role}
              </h3>
              <p className="text-accent-400 font-semibold">{experience.company}</p>
            </div>
          </div>

          {/* Meta info */}
          <div className="mb-6 flex flex-wrap gap-4 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent-400" />
              {experience.duration}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent-400" />
              {experience.location}
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-3">
            {experience.highlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                className="flex gap-3 text-white/80"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                }}
                viewport={{ once: true }}
              >
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-accent-400 mt-0.5" />
                <span className="text-sm leading-relaxed">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative w-full px-4 py-20 md:py-32"
    >
      <Container>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <GradientText>Professional Experience</GradientText>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl">
            Building impactful ML and data solutions across leading financial institutions
            and technology companies.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;

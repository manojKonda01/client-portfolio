import { motion } from 'framer-motion';
import React from 'react';
import { educationData, certificationsData } from '../utils/data';
import { Container, GradientText, GlassCard, Badge } from '../components/UI';
import { Award, BookOpen, Star } from 'lucide-react';

interface EducationCardProps {
  education: (typeof educationData)[number];
  index: number;
}

const EducationCard: React.FC<EducationCardProps> = ({ education, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <GlassCard className="group">
        <div className="flex items-start gap-4 md:gap-6">
          <div className="rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 p-4 text-white group-hover:scale-110 transition-transform">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-accent-300 transition-colors">
              {education.degree}
            </h3>
            <p className="text-accent-400 font-semibold mb-2">
              {education.institution}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-white/60">
              <span>{education.duration}</span>
              <span className="text-accent-400">GPA: {education.gpa}</span>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

interface CertificationCardProps {
  certification: (typeof certificationsData)[number];
  index: number;
}

const CertificationCard: React.FC<CertificationCardProps> = ({
  certification,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -8, scale: 1.05 }}
    >
      <GlassCard className="flex flex-col h-full">
        <div className="mb-4 flex items-center justify-between">
          <div className="rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 p-3 text-white">
            <Award className="h-6 w-6" />
          </div>
          <Badge variant="success">{certification.date}</Badge>
        </div>
        <h3 className="text-lg font-bold text-white mb-2">
          {certification.title}
        </h3>
        <p className="text-accent-400 font-semibold text-sm">
          {certification.issuer}
        </p>
      </GlassCard>
    </motion.div>
  );
};

const EducationSection: React.FC = () => {
  return (
    <>
      {/* Education */}
      <section id="education" className="relative w-full px-4 py-20 md:py-32">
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
              <GradientText>Education</GradientText>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl">
              Academic foundation in computer science and information technology
              with specialized focus on data science and AI.
            </p>
          </motion.div>

          {/* Education cards */}
          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <EducationCard key={edu.id} education={edu} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="relative w-full px-4 py-20 md:py-32">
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
              <GradientText>Certifications</GradientText>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl">
              Industry-recognized certifications validating expertise in modern
              data platforms and analytics tools.
            </p>
          </motion.div>

          {/* Certification cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificationsData.map((cert, index) => (
              <CertificationCard
                key={cert.id}
                certification={cert}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default EducationSection;

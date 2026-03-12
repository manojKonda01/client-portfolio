import { motion } from 'framer-motion';
import React from 'react';
import { skillsData } from '../utils/data';
import { Container, GradientText, GlassCard } from '../components/UI';
import { Sparkles } from 'lucide-react';

interface SkillCardProps {
  skill: string;
  index: number;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: 'easeOut',
      }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ scale: 1.05, y: -4 }}
      className="group"
    >
      <GlassCard hoverable className="h-full">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-gradient-to-br from-primary-400 to-accent-400 p-2 text-white group-hover:scale-110 transition-transform">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-white font-medium group-hover:text-accent-300 transition-colors">
            {skill}
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
};

interface SkillCategoryProps {
  category: string;
  skills: string[];
  index: number;
}

const SkillCategory: React.FC<SkillCategoryProps> = ({
  category,
  skills,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <h3 className="mb-6 text-xl md:text-2xl font-bold text-white">
        {category}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill, skillIndex) => (
          <SkillCard
            key={skill}
            skill={skill}
            index={skillIndex}
          />
        ))}
      </div>
    </motion.div>
  );
};

const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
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
            <GradientText>Skills & Expertise</GradientText>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl">
            A comprehensive toolkit spanning machine learning, data engineering,
            and cloud platforms to deliver end-to-end AI solutions.
          </p>
        </motion.div>

        {/* Skills by category */}
        <div className="space-y-16">
          {Object.entries(skillsData).map(([category, skills], index) => (
            <SkillCategory
              key={category}
              category={category}
              skills={skills}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SkillsSection;

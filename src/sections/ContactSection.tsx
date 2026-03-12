import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Container, GradientText, GlassCard, Button } from '../components/UI';
import { Mail, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="contact" className="relative w-full px-4 py-20 md:py-32">
      <Container>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <GradientText>Let's Connect</GradientText>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out if you'd like to collaborate!
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Email Contact */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full flex flex-col items-center text-center group">
              <div className="rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 p-4 text-white mb-4 group-hover:scale-110 transition-transform">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-white/60 text-sm mb-4">
                Send me a message directly
              </p>
              <a
                href="mailto:harika@example.com"
                className="text-accent-400 hover:text-accent-300 transition-colors font-semibold text-sm"
              >
                harika@example.com
              </a>
            </GlassCard>
          </motion.div>

          {/* LinkedIn */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full flex flex-col items-center text-center group">
              <div className="rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 p-4 text-white mb-4 group-hover:scale-110 transition-transform">
                <Linkedin className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">LinkedIn</h3>
              <p className="text-white/60 text-sm mb-4">
                Connect with me professionally
              </p>
              <a
                href="https://linkedin.com/in/harika"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300 transition-colors font-semibold text-sm"
              >
                View Profile
              </a>
            </GlassCard>
          </motion.div>

          {/* GitHub */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full flex flex-col items-center text-center group">
              <div className="rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 p-4 text-white mb-4 group-hover:scale-110 transition-transform">
                <Github className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">GitHub</h3>
              <p className="text-white/60 text-sm mb-4">
                Check out my projects
              </p>
              <a
                href="https://github.com/harika"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300 transition-colors font-semibold text-sm"
              >
                View Repos
              </a>
            </GlassCard>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <GlassCard className="p-8 md:p-10">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  className="rounded-full bg-green-500/20 p-4 mb-4"
                >
                  <CheckCircle2 className="h-8 w-8 text-green-400" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-white/60">
                  Thank you for reaching out. I'll get back to you soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-all duration-300 focus:border-accent-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent-400/20"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-all duration-300 focus:border-accent-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent-400/20"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 transition-all duration-300 focus:border-accent-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent-400/20 resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full group"
                  onClick={() => {}}
                >
                  <Send className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
                  Send Message
                </Button>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactSection;

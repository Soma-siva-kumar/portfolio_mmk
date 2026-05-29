import { motion } from 'motion/react';
import { Icon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-purple-500/5 rounded-full filter blur-[120px] -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-1/10 w-72 h-72 bg-indigo-500/5 rounded-full filter blur-[100px] -z-10 animate-float-slow" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest font-bold text-[var(--accent-color)] mb-2"
          >
            My Experience
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)]"
          >
            Employment & Internships
          </motion.h3>
        </div>

        {/* Slide-style cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experience.map((exp, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass p-6 rounded-3xl border border-[var(--border-color)] hover:shadow-xl hover:border-[var(--accent-color)]/20 transition-all duration-300 h-full"
            >
              <div className="mb-4">
                <h4 className="text-xl font-bold text-[var(--text-primary)] mb-1">{exp.role}</h4>
                <h5 className="text-sm font-semibold text-[var(--text-secondary)] flex items-center">
                  <Icon name="FaBriefcase" className="mr-2 text-[var(--text-secondary)]" size={12} />
                  {exp.company}
                </h5>
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">{exp.description}</p>

              <ul className="space-y-2 border-t border-[var(--border-color)] pt-4">
                {exp.achievements.map((ach, aIdx) => (
                  <li key={aIdx} className="flex items-start text-xs text-[var(--text-secondary)]">
                    <span className="text-[var(--accent-color)] mr-2 font-bold">•</span>
                    <span className="leading-relaxed">{ach}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { motion } from 'motion/react';
import { Icon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const { skills } = portfolioData;

  const categories = [
    { key: 'frontend', title: 'Frontend Development' },
    { key: 'backend', title: 'Backend Development' },
    { key: 'database', title: 'Databases & Storage' },
    { key: 'mobileAndAi', title: 'AI/ML' },
    { key: 'tools', title: 'Tools & Version Control' }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background radial overlay */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-purple-500/5 rounded-full filter blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-[100px] -z-10 animate-float-slow" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest font-bold text-[var(--accent-color)] mb-2"
          >
            My Skills
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)]"
          >
            Technical Core Competencies
          </motion.h3>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass p-6.5 rounded-3xl border border-[var(--border-color)] flex flex-col h-full hover:shadow-lg transition-all duration-300"
            >
              <h4 className="text-lg font-bold text-[var(--text-primary)] mb-6 pb-2.5 border-b border-[var(--border-color)]">
                {category.title}
              </h4>
              
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4 flex-1"
              >
                {skills[category.key]?.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={cardVariants}
                    whileHover={{ scale: 1.02 }}
                    className="group flex items-center justify-between p-3.5 rounded-2xl bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] hover:border-indigo-500/20 transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Glowing highlight border on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 10% 50%, ${skill.color}0c 0%, transparent 70%)`
                      }}
                    />

                    <div className="flex items-center space-x-3.5 relative z-10">
                      <div 
                        className="p-2.5 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300"
                        style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
                      >
                        <Icon name={skill.icon} size={20} />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-[var(--text-primary)]">
                          {skill.name}
                        </h5>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                          {skill.level}
                        </span>
                      </div>
                    </div>

                    {/* Circular Level Bar or Badge indicator */}
                    <div className="relative z-10 flex items-center">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--border-color)] text-[var(--text-secondary)] group-hover:bg-gradient-accent group-hover:text-white transition-all duration-300">
                        {skill.level}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

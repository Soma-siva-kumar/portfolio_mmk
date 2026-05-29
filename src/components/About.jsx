import { motion } from 'motion/react';
import { Icon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const { bio, careerGoal } = portfolioData.personalInfo;
  const { stats, education, certifications } = portfolioData;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="about" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Light glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest font-bold text-[var(--accent-color)] mb-2"
          >
            About Me
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)]"
          >
            My Journey & Background
          </motion.h3>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio & Career Goal - 7 cols */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-3xl border border-[var(--border-color)]"
            >
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center">
                <span className="h-6 w-1 bg-gradient-accent rounded-full mr-3" />
                Who I Am
              </h4>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                {bio}
              </p>
              
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center">
                <span className="h-6 w-1 bg-gradient-accent rounded-full mr-3" />
                Career Goal
              </h4>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {careerGoal}
              </p>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-8 rounded-3xl border border-[var(--border-color)]"
            >
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-6 flex items-center">
                <span className="h-6 w-1 bg-gradient-accent rounded-full mr-3" />
                Education
              </h4>
              <div className="relative pl-6 border-l-2 border-[var(--border-color)] space-y-6">
                {education.map((edu, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle Bullet */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--accent-color)] flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--border-color)] text-[var(--text-secondary)]">
                        {edu.duration}
                      </span>
                      <h5 className="text-lg font-bold text-[var(--text-primary)] mt-2">
                        {edu.degree}
                      </h5>
                      <p className="text-sm font-medium text-[var(--accent-color)] mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-emerald-500 font-bold mt-1">
                        {edu.score}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats & Certifications - 5 cols */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Stats Grid */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass p-6 rounded-2xl border border-[var(--border-color)] text-center"
                >
                  <span className="text-3xl md:text-4xl font-extrabold text-gradient block mb-1">
                    {stat.value}
                  </span>
                  <span className="text-xs md:text-sm font-medium text-[var(--text-secondary)]">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Certifications Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-3xl border border-[var(--border-color)]"
            >
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-6 flex items-center">
                <span className="h-6 w-1 bg-gradient-accent rounded-full mr-3" />
                Certifications
              </h4>
              <div className="space-y-4">
                {certifications.map((cert, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start space-x-3.5 p-3 rounded-2xl bg-[var(--bg-primary)]/40 border border-[var(--border-color)] hover:border-[var(--accent-color)]/30 transition-all duration-300"
                  >
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-[var(--accent-color)] mt-0.5">
                      <Icon name="FaAward" size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {cert.title}
                      </h5>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-[var(--text-secondary)] font-medium">
                          {cert.issuer}
                        </span>
                        <span className="text-xs text-[var(--text-secondary)] font-semibold flex items-center">
                          <Icon name="FaCalendarAlt" className="mr-1 text-[var(--text-secondary)]" size={10} />
                          {cert.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

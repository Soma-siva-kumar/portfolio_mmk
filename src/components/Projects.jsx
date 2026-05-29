import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export const Projects = () => {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');

  // Extract unique categories dynamically and prepend 'All'
  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-purple-500/5 rounded-full filter blur-[100px] -z-10 animate-float-slow" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest font-bold text-[var(--accent-color)] mb-2"
          >
            My Projects
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)]"
          >
            Selected Software Works
          </motion.h3>
        </div>

        {/* Filters bar */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide cursor-pointer transition-all ${
                activeFilter === category
                  ? 'text-white shadow-md'
                  : 'glass border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {category}
              {activeFilter === category && (
                <motion.span
                  layoutId="activeFilterIndicator"
                  className="absolute inset-0 bg-gradient-accent rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-3xl overflow-hidden border border-[var(--border-color)] flex flex-col h-full hover:shadow-xl hover:border-[var(--accent-color)]/20 transition-all duration-300 group"
              >
                {/* Project Image Card */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full glass border border-white/10 text-white shadow-md">
                    {project.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2.5 group-hover:text-[var(--accent-color)] transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-[var(--bg-primary)]/80 text-[var(--text-secondary)] border border-[var(--border-color)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

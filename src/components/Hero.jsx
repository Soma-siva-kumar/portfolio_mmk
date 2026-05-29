import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icons';
import { portfolioData } from '../data/portfolioData';

// Typing animation titles - defined outside component to avoid re-creation
const TYPING_TITLES = [
  "Full Stack Web Developer",
  "AI/ML Enthusiast",
  "Problem Solver"
];

export const Hero = () => {
  const { name, bio, resumeUrl, githubUrl, linkedinUrl } = portfolioData.personalInfo;
  
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = TYPING_TITLES[currentTitleIdx];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);
        
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);
        
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentTitleIdx((prevIdx) => (prevIdx + 1) % TYPING_TITLES.length);
          return;
        }
      }
      
      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIdx, typingSpeed]);

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-indigo-500/10 rounded-full filter blur-[100px] animate-float-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/10 rounded-full filter blur-[120px] animate-float -z-10" />
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Intro Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass border border-[var(--border-color)] text-sm font-semibold tracking-wide text-[var(--accent-color)] mb-6 shadow-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>Open for Opportunities</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-[var(--text-primary)]"
        >
          Hi, I'm <span className="text-gradient">{name}</span>
        </motion.h1>

        {/* Dynamic Typing Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)] mb-6 h-10 flex items-center justify-center"
        >
          <span>I'm a </span>
          <span className="text-gradient ml-2 font-bold border-r-2 border-[var(--accent-color)] pr-1 animate-pulse">
            {currentText}
          </span>
        </motion.h2>

        {/* Short Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl mb-8 leading-relaxed"
        >
          {bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10 w-full sm:w-auto"
        >
          <button
            onClick={() => handleScrollToSection('projects')}
            className="px-8 py-3.5 rounded-2xl bg-gradient-accent text-white font-medium shadow-lg hover:shadow-indigo-500/20 active:scale-98 transition-all cursor-pointer text-center"
          >
            View Projects
          </button>
          
          <button
            onClick={() => handleScrollToSection('contact')}
            className="px-8 py-3.5 rounded-2xl glass border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--border-color)] font-medium active:scale-98 transition-all cursor-pointer text-center"
          >
            Let's Talk
          </button>
        </motion.div>

        {/* Social Icons & Resume Download */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center space-x-6"
        >
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-2xl border border-[var(--border-color)] bg-white/90 shadow-sm hover:border-[var(--accent-color)] hover:shadow-md transition-all"
            aria-label="GitHub Profile"
          >
            <Icon name="FaGithub" size={20} color="#171515" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-2xl border border-[var(--border-color)] bg-white/90 shadow-sm hover:border-[var(--accent-color)] hover:shadow-md transition-all"
            aria-label="LinkedIn Profile"
          >
            <Icon name="FaLinkedin" size={20} color="#0A66C2" />
          </a>

          <div className="h-8 w-px bg-[var(--border-color)]" />

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-gradient-accent text-white font-semibold shadow-lg hover:shadow-indigo-500/20 active:scale-98 transition-all"
          >
            Resume
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

import { Icon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export const Footer = () => {
  const { name, githubUrl, linkedinUrl, instagramUrl } = portfolioData.personalInfo;

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-12 border-t border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start">
          <span className="text-lg font-bold text-gradient tracking-wider font-sans">
            {name}
          </span>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            © {new Date().getFullYear()} Soma Portfolio. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

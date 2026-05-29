import { 
  FaReact, 
  FaHtml5, 
  FaNodeJs, 
  FaJava, 
  FaPython, 
  FaGithub, 
  FaLinkedin, 
  FaInstagram, 
  FaEnvelope,
  FaDownload,
  FaCalendarAlt,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaExternalLinkAlt,
  FaChevronDown,
  FaPhone,
  FaCss3Alt,
  FaGlobe,
  FaShieldAlt,
  FaBrain,
  FaCode,
  FaRocket,
  FaRobot,
  FaMagic,
  FaComments,
  FaBolt,
  FaDatabase
} from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { 
  SiTailwindcss, 
  SiExpress, 
  SiSpringboot, 
  SiFlutter, 
  SiTensorflow, 
  SiIntellijidea,
  SiMysql,
  SiDart,
  SiEclipseide 
} from 'react-icons/si';
import { IoLogoJavascript } from 'react-icons/io';
import { DiMongodb, DiVisualstudio } from 'react-icons/di';
import { BiLogoPostgresql } from 'react-icons/bi';
import { HiMenuAlt3, HiX, HiMoon, HiSun } from 'react-icons/hi';

const iconMap = {
  // Brand / Dev Icons
  FaReact,
  FaHtml5,
  FaNodeJs,
  FaJava,
  FaPython,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaCss3Alt,
  FaGlobe,
  FaShieldAlt,
  FaBrain,
  FaCode,
  FaRocket,
  FaRobot,
  FaMagic,
  FaComments,
  FaBolt,
  FaDatabase,
  SiTailwindcss,
  SiExpress,
  SiSpringboot,
  SiFlutter,
  SiTensorflow,
  SiIntellijidea,
  SiMysql,
  SiDart,
  SiEclipseide,
  IoLogoJavascript,
  DiMongodb,
  DiVisualstudio,
  BiLogoPostgresql,
  
  // UI Icons
  FaEnvelope,
  FaDownload,
  FaCalendarAlt,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaExternalLinkAlt,
  FaChevronDown,
  FaPhone,
  FaLocationDot,
  HiMenuAlt3,
  HiX,
  HiMoon,
  HiSun
};

export const Icon = ({ name, className = "", color, size }) => {
  const IconComponent = iconMap[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} style={{ color }} size={size} />;
};

export default Icon;

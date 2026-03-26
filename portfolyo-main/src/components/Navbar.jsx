import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Rocket, Mail, Github, Code, Download, BookOpen, Award, FileBadge, Linkedin } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      layout
      initial={{ y: -100, x: "-50%", opacity: 0 }}
      animate={{ 
        y: 0, 
        x: isScrolled ? "0%" : "-50%",
        opacity: 1 
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div layout className="nav-logo">
        <a href="#home">MCK</a>
      </motion.div>

      <AnimatePresence>
        {!isScrolled && (
          <motion.div 
            className="nav-content-wrapper"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'flex', overflow: 'hidden', alignItems: 'center', gap: '3rem' }}
          >
            <div className="nav-links">
              <a href="#skills" className="nav-link">
                <Cpu className="nav-icon" /> SKILLS
              </a>
              <a href="#projects" className="nav-link">
                <Rocket className="nav-icon" /> PROJECTS
              </a>
              <a href="#training" className="nav-link">
                <Code className="nav-icon" /> TRAIN
              </a>
              <a href="#certificates" className="nav-link">
                <FileBadge className="nav-icon" /> CERT
              </a>
              <a href="#education" className="nav-link">
                <BookOpen className="nav-icon" /> EDU
              </a>
              <a href="#achievements" className="nav-link">
                <Award className="nav-icon" /> ACHV
              </a>
              <a href="#social" className="nav-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg> SOCIAL
              </a>
              <a href="#contact" className="nav-link">
                <Mail className="nav-icon" /> CONTACT
              </a>
            </div>

            <div className="nav-socials">
              <a href="https://github.com/charankumarmuppala" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github className="social-icon" />
              </a>
              <a href="https://www.linkedin.com/in/muppalacharankumar/" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin className="social-icon" />
              </a>
              <a href="https://drive.google.com/file/d/15i-meLDPfFOOhAesW-lrwl_hR3Y37_4q/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="social-link" title="Resume">
                <Download className="social-icon" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

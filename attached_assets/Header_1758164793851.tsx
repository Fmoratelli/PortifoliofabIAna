import React, { useState, useEffect } from 'react';
import { navLinks } from '../constants';
import { MenuIcon, CloseIcon } from './Icons';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'py-4 bg-background/80 backdrop-blur-lg border-b border-white/10 shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-xl font-display font-bold text-foreground hover:text-white transition-colors">
          fab<span className="text-secondary">[IA]</span>na
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-semibold text-muted hover:text-foreground transition-colors duration-300"
            >
              {link.title}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden md:inline-block bg-gradient-to-r from-primary to-accent text-white font-bold py-2 px-5 rounded-lg hover:opacity-90 transition-opacity shadow-md hover:shadow-accent/50">
          Let's Connect
        </a>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" className="text-foreground">
            {isMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 px-6 pb-4 border-t border-white/10">
          <nav className="flex flex-col items-center space-y-4 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-md font-semibold text-muted hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.title}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="w-full text-center bg-primary text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity">
              Let's Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

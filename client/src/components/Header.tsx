import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavItem {
  id: string;
  title: string;
}

const navItems: NavItem[] = [
  { id: 'home', title: 'Home' },
  { id: 'projects', title: 'Projects' },
  { id: 'process', title: 'Process' },
  { id: 'about', title: 'About' },
  { id: 'contact', title: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled || isMenuOpen 
        ? 'py-4 bg-background/80 backdrop-blur-lg border-b border-border shadow-lg' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <button
          onClick={() => scrollToSection('home')}
          className="text-xl font-display font-bold text-foreground hover:text-primary transition-colors"
          data-testid="link-logo"
        >
          fab<span className="text-primary">[IA]</span>na
        </button>
        
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-300"
              data-testid={`link-${item.id}`}
            >
              {item.title}
            </button>
          ))}
        </nav>
        
        <Button
          onClick={() => scrollToSection('contact')}
          className="hidden md:inline-flex bg-gradient-to-r from-primary to-chart-2 text-primary-foreground font-bold hover:opacity-90 transition-opacity shadow-md"
          data-testid="button-connect"
        >
          Let's Connect
        </Button>
        
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 px-6 pb-4 border-t border-border">
          <nav className="flex flex-col items-center space-y-4 pt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-md font-semibold text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`mobile-link-${item.id}`}
              >
                {item.title}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              data-testid="mobile-button-connect"
            >
              Let's Connect
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
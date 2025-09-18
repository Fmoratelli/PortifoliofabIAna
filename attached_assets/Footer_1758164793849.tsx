import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-10 border-t border-white/10">
      <div className="container mx-auto px-6 text-center">
        <p className="text-muted text-sm">
          &copy; {new Date().getFullYear() + 1} fab[IA]na. Crafted with creativity & AI.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

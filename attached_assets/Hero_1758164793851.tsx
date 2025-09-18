import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden text-center">
      {/* Background Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent opacity-10 blur-3xl" />
      </div>
      
      <div className="container relative z-10 mx-auto px-6 py-32">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-muted">
            Welcome to fab<span className="text-secondary">[IA]</span>na’s creative universe
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted max-w-2xl mx-auto">
            I create complete digital systems that combine photography, design, video, and artificial intelligence — helping creators and entrepreneurs shine online.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#projects"
              className="inline-block bg-gradient-to-r from-primary to-accent text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_theme(colors.primary)]"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="inline-block bg-white/5 border border-white/20 text-foreground font-bold py-3 px-8 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              Let’s Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

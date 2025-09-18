import React from 'react';
import { projects } from '../constants';
import type { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="relative group rounded-2xl overflow-hidden bg-card border border-white/10 backdrop-blur-lg shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20">
    <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
    <div className="relative z-10 flex flex-col h-full">
      <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-display font-bold mb-2 text-foreground">{project.title}</h3>
        <p className="text-muted text-sm leading-relaxed flex-grow">{project.subtitle}</p>
        <a href="#" className="mt-4 inline-block text-sm font-semibold text-secondary hover:text-white transition-colors self-start">
          View Case Study &rarr;
        </a>
      </div>
    </div>
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-muted mb-4">
            Selected Projects
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

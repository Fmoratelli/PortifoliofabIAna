import React from 'react';
import { howItWorksSteps } from '../constants';

const WorkProcess: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">How I Work</h2>
          <p className="text-lg text-muted">A transparent and collaborative process to ensure the best results.</p>
        </div>
        <div className="relative">
             <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-white/10"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {howItWorksSteps.map((step, index) => (
                <div key={index} className="text-center">
                    <div className="relative inline-block bg-background p-2">
                        <div className="flex items-center justify-center w-12 h-12 mx-auto bg-primary/20 text-secondary rounded-lg border-2 border-primary/50 shadow-lg">
                            <step.icon className="w-6 h-6" />
                        </div>
                    </div>
                    <h3 className="text-xl font-display font-bold mt-6 mb-2">{step.title}</h3>
                    <p className="text-muted text-sm">{step.description}</p>
                </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;

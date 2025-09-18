import React from 'react';
import { CheckIcon } from './Icons';

const CaseStudy: React.FC = () => {
  return (
    <section id="cases" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Real Cases: Creativity and AI in Action</h2>
          <p className="text-lg text-muted">See how an integrated solution transformed an artist's digital presence.</p>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-12 bg-background p-8 md:p-12 rounded-lg shadow-2xl border border-white/10">
          <div className="lg:w-1/2">
            <img
              src="https://picsum.photos/seed/singer/800/600"
              alt="Case study of a singer"
              className="rounded-lg object-cover shadow-lg"
            />
          </div>
          <div className="lg:w-1/2">
            <span className="font-semibold text-secondary uppercase tracking-wider text-sm">Case Study: Singer & Creator</span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-2 mb-4">Single Launch with a Professional Identity</h3>
            <p className="text-muted mb-6">A talented singer needed to organize her online image for her new single release, unifying her visual identity and optimizing communication with fans.</p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Complete Solution</h4>
                  <p className="text-muted text-sm">We conducted a photoshoot, created the visual identity, produced social media content, and developed a landing page for the launch.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Results</h4>
                  <p className="text-muted text-sm">A <span className="font-bold text-white">200% increase in engagement</span>, a unified professional image, and a more connected fanbase ready for the launch.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
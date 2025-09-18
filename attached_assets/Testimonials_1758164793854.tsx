import React from 'react';
import { InstagramIcon, LinkedInIcon, YoutubeIcon, FigmaIcon, GptIcon, NotionIcon, TailwindIcon } from './Icons';

const InfoCard: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-card border border-white/10 rounded-xl p-6 h-full">
        <h3 className="font-display text-lg font-bold text-foreground mb-4">{title}</h3>
        {children}
    </div>
);

const BeyondPortfolio: React.FC = () => {
  return (
    <section id="beyond" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <InfoCard title="Currently Reading">
                    <div className="flex items-center gap-4">
                        <img src="https://picsum.photos/seed/book/100/150" alt="Book cover" className="w-20 h-auto rounded-md shadow-lg" />
                        <div>
                            <p className="font-semibold text-foreground">"The Creative Act"</p>
                            <p className="text-sm text-muted">by Rick Rubin</p>
                        </div>
                    </div>
                </InfoCard>
            </div>
            <div className="lg:col-span-1">
                <InfoCard title="My Tech Stack">
                   <div className="flex flex-wrap gap-4">
                        <FigmaIcon className="w-8 h-8 text-muted hover:text-white transition-colors" />
                        <TailwindIcon className="w-8 h-8 text-muted hover:text-white transition-colors" />
                        <GptIcon className="w-8 h-8 text-muted hover:text-white transition-colors" />
                        <NotionIcon className="w-8 h-8 text-muted hover:text-white transition-colors" />
                   </div>
                </InfoCard>
            </div>
            <div className="lg:col-span-1">
                 <InfoCard title="In Persona">
                    <p className="text-muted mb-4">Find me online:</p>
                    <div className="flex gap-5">
                        <a href="#" aria-label="Instagram" className="text-muted hover:text-primary transition-colors"><InstagramIcon className="w-7 h-7" /></a>
                        <a href="#" aria-label="LinkedIn" className="text-muted hover:text-primary transition-colors"><LinkedInIcon className="w-7 h-7" /></a>
                        <a href="#" aria-label="YouTube" className="text-muted hover:text-primary transition-colors"><YoutubeIcon className="w-7 h-7" /></a>
                    </div>
                </InfoCard>
            </div>
        </div>
      </div>
    </section>
  );
};

export default BeyondPortfolio;

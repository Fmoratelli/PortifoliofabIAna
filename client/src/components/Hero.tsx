import { Button } from '@/components/ui/button';
import { Camera, Palette, PenTool, Bot, Settings, Globe } from 'lucide-react';

interface ServiceCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  animationClass: string;
}

const serviceCards: ServiceCard[] = [
  { icon: Camera, title: "Photography & Video", animationClass: "animate-float" },
  { icon: Palette, title: "Branding & Design", animationClass: "animate-float-delayed" },
  { icon: PenTool, title: "Content Creation", animationClass: "animate-float-slow" },
  { icon: Bot, title: "Custom GPTs", animationClass: "animate-float" },
  { icon: Settings, title: "Automations", animationClass: "animate-float-delayed" },
  { icon: Globe, title: "Landing Pages", animationClass: "animate-float-slow" }
];

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden text-center">
      {/* Background Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-chart-2 via-chart-3 to-primary opacity-10 blur-3xl" />
      </div>
      
      <div className="container relative z-10 mx-auto px-6 py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground mb-6">
            Creative Systems, made simple.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Hi, I'm fab[IA]na.<br />
            I believe creativity and technology are not opposites, they're partners.<br />
            My work blends photography, video, design, automation and artificial intelligence to build solutions that are practical, human, and future-ready.
          </p>
          
          {/* Floating Service Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            {serviceCards.map((service, index) => (
              <div
                key={index}
                className={`group relative p-4 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-primary/20 rounded-xl hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300 cursor-pointer ${service.animationClass}`}
                data-testid={`service-card-${service.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {/* Glowing border effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 via-chart-3/10 to-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                
                <div className="text-center">
                  <div className="flex justify-center mb-3">
                    {<service.icon className="w-8 h-8 text-primary group-hover:text-chart-2 transition-colors" />}
                  </div>
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-primary to-chart-2 text-primary-foreground font-bold py-3 px-8 text-base shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
              data-testid="button-explore-work"
            >
              Explore My Work
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="bg-background/5 border-border text-foreground font-bold py-3 px-8 text-base backdrop-blur-sm hover:bg-background/10 transition-colors"
              data-testid="button-connect-hero"
            >
              Let's Connect
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
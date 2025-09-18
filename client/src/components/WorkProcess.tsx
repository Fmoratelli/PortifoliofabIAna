import { Search, Target, Sparkles, Rocket } from 'lucide-react';

interface ProcessStep {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    icon: Search,
    title: "Discovery",
    description: "We dive deep into your vision, audience, and goals to understand what makes you unique."
  },
  {
    icon: Target,
    title: "Strategy",
    description: "Creating a comprehensive plan that aligns your creative vision with business objectives."
  },
  {
    icon: Sparkles,
    title: "Creation",
    description: "Bringing your brand to life with stunning visuals, engaging content, and smart automation."
  },
  {
    icon: Rocket,
    title: "Launch & Learn",
    description: "Going live with continuous optimization based on real-world performance and feedback."
  }
];

export default function WorkProcess() {
  return (
    <section id="process" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            How I Work
          </h2>
          <p className="text-lg text-muted-foreground">
            A transparent and collaborative process to ensure the best results.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-primary via-chart-2 to-chart-3 opacity-30" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative inline-block bg-background p-2 mb-6">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-primary/20 to-chart-2/20 text-primary rounded-xl border-2 border-primary/30 shadow-lg group-hover:border-primary/50 group-hover:shadow-primary/20 transition-all duration-300">
                    <step.icon className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
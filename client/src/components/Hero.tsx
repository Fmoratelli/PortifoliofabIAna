import { Button } from '@/components/ui/button';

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
        <div className="absolute w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-primary via-chart-2 to-chart-3 opacity-10 blur-3xl" />
      </div>
      
      <div className="container relative z-10 mx-auto px-6 py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground mb-6">
            Creative systems, made simple.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Hi, I'm fab[IA]na.<br />
            I believe creativity and technology are not opposites — they're partners.<br />
            My work blends photography, video, design, automation and artificial intelligence to build solutions that are practical, human, and future-ready.
          </p>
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
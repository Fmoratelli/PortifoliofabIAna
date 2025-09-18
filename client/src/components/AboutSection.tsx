import { Card, CardContent } from '@/components/ui/card';
import { Camera, Palette, Code, Sparkles, Lightbulb, Users } from 'lucide-react';

const skills = [
  { icon: Camera, title: "Photography", description: "Professional shoots & visual storytelling" },
  { icon: Palette, title: "Design", description: "Brand identity & visual systems" },
  { icon: Code, title: "Development", description: "Modern web solutions & automation" },
  { icon: Sparkles, title: "AI Integration", description: "Smart assistants & workflow optimization" },
  { icon: Lightbulb, title: "Strategy", description: "Creative direction & digital planning" },
  { icon: Users, title: "Collaboration", description: "Working closely with creators & teams" }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              The story of fab<span className="text-primary">[IA]</span>na
            </h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a creative strategist who blends artistry and AI. From cameras to code, I build complete ecosystems that simplify routines and amplify digital presence.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My approach is practical, human, and future-ready — helping creators and entrepreneurs shine in an increasingly digital world.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <Card key={index} className="group hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border hover:border-primary/30">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary/20 to-chart-2/20 text-primary rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                    <skill.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {skill.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
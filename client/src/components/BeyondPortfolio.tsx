import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Instagram, Linkedin, Youtube, Figma, Palette, Code, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const techStack = [
  { icon: Figma, name: "Figma", color: "text-purple-400" },
  { icon: Palette, name: "Adobe CC", color: "text-blue-400" },
  { icon: Code, name: "React", color: "text-cyan-400" },
  { icon: Sparkles, name: "AI Tools", color: "text-green-400" }
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#", color: "hover:text-pink-400" },
  { icon: Linkedin, label: "LinkedIn", href: "#", color: "hover:text-blue-400" },
  { icon: Youtube, label: "YouTube", href: "#", color: "hover:text-red-400" }
];

export default function BeyondPortfolio() {
  return (
    <section id="beyond" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Currently Reading */}
          <Card className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border">
            <CardHeader>
              <CardTitle className="font-display text-lg font-bold text-foreground">
                Currently Reading
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="w-16 h-20 bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-md flex items-center justify-center border border-primary/30">
                  <span className="text-xs text-primary font-bold">Book</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">"The Creative Act"</p>
                  <p className="text-sm text-muted-foreground">by Rick Rubin</p>
                  <p className="text-xs text-muted-foreground mt-1">On creativity and the creative process</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border">
            <CardHeader>
              <CardTitle className="font-display text-lg font-bold text-foreground">
                My Tech Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {techStack.map((tech, index) => (
                  <div 
                    key={index}
                    className="group flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-primary/5 transition-colors"
                  >
                    <tech.icon className={`w-8 h-8 ${tech.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border">
            <CardHeader>
              <CardTitle className="font-display text-lg font-bold text-foreground">
                In Persona
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Find me online:</p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="icon"
                    asChild
                    className={`text-muted-foreground ${social.color} transition-colors hover:bg-primary/10`}
                    data-testid={`social-${social.label.toLowerCase()}`}
                  >
                    <a href={social.href} aria-label={social.label}>
                      <social.icon className="w-6 h-6" />
                    </a>
                  </Button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Always exploring new ways to blend creativity with technology
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
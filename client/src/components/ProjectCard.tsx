import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Project {
  title: string;
  subtitle: string;
  image: string;
  tags?: string[];
}

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <Card className="group cursor-pointer hover-elevate active-elevate-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 overflow-hidden border-card-border bg-card/50 backdrop-blur-sm">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-2 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        <div className="relative z-10">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-48 object-cover"
          />
          <CardContent className="p-6">
            <h3 className="text-lg font-display font-bold mb-2 text-card-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {project.subtitle}
            </p>
            {project.tags && (
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <Button
              variant="ghost"
              onClick={onClick}
              className="p-0 h-auto text-sm font-semibold text-chart-2 hover:text-primary transition-colors group-hover:translate-x-1"
              data-testid={`button-view-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              View Case Study →
            </Button>
          </CardContent>
        </div>
      </div>
    </Card>
  );
}
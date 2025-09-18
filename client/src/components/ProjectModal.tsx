import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { X, ExternalLink, Clock, User, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { type Project } from '@shared/schema';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-md border-card-border">
        <DialogHeader className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute -top-2 -right-2 h-8 w-8"
            data-testid="button-close-modal"
          >
            <X className="h-4 w-4" />
          </Button>
          <DialogTitle className="text-2xl md:text-3xl font-display font-bold text-foreground pr-10">
            {project.title}
          </DialogTitle>
          <p className="text-lg text-muted-foreground mt-2">{project.subtitle}</p>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* Hero Image */}
          <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 md:h-80 object-cover"
              data-testid="img-project-hero"
            />
          </div>

          {/* Project Meta Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.client && (
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Client</p>
                  <p className="font-semibold text-foreground" data-testid="text-client">
                    {project.client}
                  </p>
                </div>
              </div>
            )}
            
            {project.duration && (
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-chart-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold text-foreground" data-testid="text-duration">
                    {project.duration}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-3">
              <Target className="w-5 h-5 text-chart-3" />
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant="secondary" className="bg-green-500/20 text-green-600 border-green-500/30">
                  Completed
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Project Description */}
          {project.description && (
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Lightbulb className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Project Overview</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                {project.description}
              </p>
            </div>
          )}

          {/* Technologies Used */}
          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-foreground mb-3">Technologies & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="bg-primary/10 text-primary border-primary/30"
                    data-testid={`badge-tech-${index}`}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Results & Impact */}
          {project.results && (
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <h3 className="text-lg font-bold text-foreground">Results & Impact</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-results">
                {project.results}
              </p>
            </div>
          )}

          {/* Testimonial */}
          {project.testimonial && (
            <div className="bg-gradient-to-r from-primary/5 to-chart-2/5 rounded-lg p-6 border border-primary/20">
              <blockquote className="text-foreground italic text-lg leading-relaxed mb-4" data-testid="text-testimonial">
                "{project.testimonial}"
              </blockquote>
              {project.testimonialAuthor && (
                <cite className="text-muted-foreground font-semibold" data-testid="text-testimonial-author">
                  — {project.testimonialAuthor}
                </cite>
              )}
            </div>
          )}

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Project Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="text-xs"
                    data-testid={`badge-tag-${index}`}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* CTA Footer */}
          <div className="pt-6 border-t border-card-border">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Interested in a similar project? Let's discuss your vision.
              </p>
              <Button
                onClick={() => {
                  onClose();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                size="lg"
                className="bg-gradient-to-r from-primary to-chart-2 text-primary-foreground"
                data-testid="button-contact-cta"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Start Your Project
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
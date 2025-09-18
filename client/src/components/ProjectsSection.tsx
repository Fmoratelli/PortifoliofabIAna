import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { useQuery } from '@tanstack/react-query';
import { type Project } from '@shared/schema';
import { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import musicPortfolioImage from '@assets/generated_images/Music_artist_portfolio_website_9f84f6bb.png';
import businessWebsiteImage from '@assets/generated_images/Business_website_mockup_09ebbb71.png';
import creativeAgencyImage from '@assets/generated_images/Creative_agency_portfolio_e55ac73c.png';

// Fallback projects in case database is empty
const fallbackProjects = [
  {
    id: 1,
    title: "Ana L. – Independent Artist",
    subtitle: "Full creative setup: photos, video, branding, GPT assistant & landing page",
    image: musicPortfolioImage,
    tags: ["Photography", "Branding", "Web Design", "AI Integration"],
    description: "A complete creative transformation for an independent music artist, including professional photography sessions, video content creation, brand identity development, and a custom GPT assistant for fan engagement.",
    client: "Ana L. Music",
    duration: "6 weeks",
    technologies: ["React", "TypeScript", "OpenAI API", "Adobe Creative Suite"],
    results: "300% increase in social media engagement, 150% boost in streaming numbers, and successful album launch with enhanced digital presence.",
    testimonial: "fab[IA]na transformed my entire creative presence. The combination of stunning visuals and smart technology made my music reach audiences I never imagined possible.",
    testimonialAuthor: "Ana L., Independent Artist",
    published: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    title: "TechCorp – Business Platform",
    subtitle: "Complete digital transformation with modern UI/UX and automated workflows",
    image: businessWebsiteImage,
    tags: ["UI/UX Design", "Development", "Automation", "Analytics"],
    description: "End-to-end digital transformation for a growing tech company, featuring modern user interface design, automated workflow integration, and comprehensive analytics dashboard.",
    client: "TechCorp Solutions",
    duration: "12 weeks",
    technologies: ["React", "Node.js", "PostgreSQL", "Docker", "AWS"],
    results: "40% reduction in operational costs, 60% improvement in user satisfaction scores, and streamlined workflows that saved 20 hours per week.",
    testimonial: "The platform fab[IA]na created revolutionized how we operate. Our team efficiency skyrocketed and our clients love the new interface.",
    testimonialAuthor: "Marcus Chen, CTO at TechCorp",
    published: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 3,
    title: "Creative Studio – Agency Portfolio",
    subtitle: "Showcase platform with dynamic portfolio grid and client management system",
    image: creativeAgencyImage,
    tags: ["Portfolio Design", "CMS", "Client Portal", "Creative Direction"],
    description: "A sophisticated portfolio platform for a creative agency, featuring dynamic project showcases, integrated client management system, and automated proposal generation.",
    client: "Pixel Perfect Agency",
    duration: "8 weeks",
    technologies: ["Next.js", "Prisma", "Stripe API", "Framer Motion"],
    results: "250% increase in project inquiries, 80% faster client onboarding process, and improved project management efficiency.",
    testimonial: "Our new portfolio doesn't just show our work—it sells it. Client conversion rates have never been higher.",
    testimonialAuthor: "Sarah Williams, Creative Director",
    published: true,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
].map(project => ({
  ...project,
  // Convert undefined to null for database compatibility
  tags: project.tags || null,
  description: project.description || null,
  client: project.client || null,
  duration: project.duration || null,
  technologies: project.technologies || null,
  results: project.results || null,
  testimonial: project.testimonial || null,
  testimonialAuthor: project.testimonialAuthor || null,
})) as Project[];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: projects, isLoading, error } = useQuery({
    queryKey: ['/api/projects'],
    queryFn: async () => {
      const response = await fetch('/api/projects');
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }
      return response.json() as Promise<Project[]>;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  // Use fallback projects if database is empty or if there's an error
  const displayProjects = projects?.length ? projects : fallbackProjects;

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display leading-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground mb-4">
            Selected Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            Real transformations for creators and entrepreneurs
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="space-y-4">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center text-muted-foreground">
            <p>Unable to load projects. Please try again later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProjects.map((project) => (
              <ProjectCard 
                key={project.id}
                project={project} 
                onClick={() => handleProjectClick(project)}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
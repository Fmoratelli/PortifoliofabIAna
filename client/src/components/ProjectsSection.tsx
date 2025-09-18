import ProjectCard from './ProjectCard';
import musicPortfolioImage from '@assets/generated_images/Music_artist_portfolio_website_9f84f6bb.png';
import businessWebsiteImage from '@assets/generated_images/Business_website_mockup_09ebbb71.png';
import creativeAgencyImage from '@assets/generated_images/Creative_agency_portfolio_e55ac73c.png';

interface Project {
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    title: "Ana L. – Independent Artist",
    subtitle: "Full creative setup: photos, video, branding, GPT assistant & landing page",
    image: musicPortfolioImage,
    tags: ["Photography", "Branding", "Web Design", "AI Integration"]
  },
  {
    title: "TechCorp – Business Platform",
    subtitle: "Complete digital transformation with modern UI/UX and automated workflows",
    image: businessWebsiteImage,
    tags: ["UI/UX Design", "Development", "Automation", "Analytics"]
  },
  {
    title: "Creative Studio – Agency Portfolio",
    subtitle: "Showcase platform with dynamic portfolio grid and client management system",
    image: creativeAgencyImage,
    tags: ["Portfolio Design", "CMS", "Client Portal", "Creative Direction"]
  }
];

export default function ProjectsSection() {
  const handleProjectClick = (project: Project) => {
    console.log('Project clicked:', project.title);
    // todo: remove mock functionality - implement project modal or detail page
  };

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              project={project} 
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
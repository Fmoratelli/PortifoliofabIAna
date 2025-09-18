import ProjectCard from '../ProjectCard';
import musicPortfolioImage from '@assets/generated_images/Music_artist_portfolio_website_9f84f6bb.png';

export default function ProjectCardExample() {
  const sampleProject = {
    title: "Ana L. – Independent Artist",
    subtitle: "Full creative setup: photos, video, branding, GPT assistant & landing page",
    image: musicPortfolioImage,
    tags: ["Photography", "Branding", "Web Design", "AI Integration"]
  };

  return (
    <div className="p-8 bg-background">
      <div className="max-w-sm">
        <ProjectCard 
          project={sampleProject} 
          onClick={() => console.log('Project card clicked')}
        />
      </div>
    </div>
  );
}
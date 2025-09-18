import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProjectsSection from '@/components/ProjectsSection';
import AboutSection from '@/components/AboutSection';
import WorkProcess from '@/components/WorkProcess';
import BeyondPortfolio from '@/components/BeyondPortfolio';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <WorkProcess />
        <BeyondPortfolio />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
import { AboutSection } from './components/AboutSection';
import { CapabilityBand } from './components/CapabilityBand';
import { ContactFooter } from './components/ContactFooter';
import { HeroMobileSection } from './components/HeroMobileSection';
import { LaravelBrowserSection } from './components/LaravelBrowserSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TimelineSection } from './components/TimelineSection';
import { ToolkitSection } from './components/ToolkitSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Navbar />
      <main>
        <HeroMobileSection />
        <CapabilityBand />
        <LaravelBrowserSection />
        <ProjectsSection />
        <AboutSection />
        <ToolkitSection />
        <TimelineSection />
      </main>
      <ContactFooter />
    </div>
  );
}

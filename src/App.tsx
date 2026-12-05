import { HeroSection } from './components/HeroSection';
import { StatsAndAbout } from './components/StatsAndAbout';
import { ServicesSection } from './components/ServicesSection';
import { ExpertsSection } from './components/ExpertsSection';
import { TestimonialsAndCta } from './components/TestimonialsAndCta';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <main>
        <HeroSection />
        <StatsAndAbout />
        <ServicesSection />
        <ExpertsSection />
        <TestimonialsAndCta />
      </main>
      <Footer />
    </div>
  );
}

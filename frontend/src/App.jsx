import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import FeatureGrid from './components/FeatureGrid';
import AboutSection from './components/AboutSection';
import PracticeAreas from './components/PracticeAreas';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { slides, features } from './data/content';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroCarousel slides={slides} />
        <AboutSection />
        <FeatureGrid features={features} />
        <PracticeAreas />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}


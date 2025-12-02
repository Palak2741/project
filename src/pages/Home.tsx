import Navigation from '../components/Navigation';
import HeroFluid from '../components/HeroFluid';
import AboutFluid from '../components/AboutFluid';
import FeaturedProjectFluid from '../components/FeaturedProjectFluid';
import CapabilitiesFluid from '../components/CapabilitiesFluid';
import ContactFluid from '../components/ContactFluid';
import FooterFluid from '../components/FooterFluid';

function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <HeroFluid />
      <AboutFluid />
      <FeaturedProjectFluid />
      <CapabilitiesFluid />
      <ContactFluid />
      <FooterFluid />
    </div>
  );
}

export default Home;

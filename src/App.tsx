import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import JournalismSection from './components/JournalismSection';
import AdvertisingSection from './components/AdvertisingSection';
import WhyAdvertiseSection from './components/WhyAdvertiseSection';
import SocialProofSection from './components/SocialProofSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <AboutSection />
      <JournalismSection />
      <AdvertisingSection />
      <WhyAdvertiseSection />
      <SocialProofSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;

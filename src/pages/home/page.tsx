import BlackHoleBackground from './components/BlackHoleBackground';
import NeuralNetworkBackground from './components/NeuralNetworkBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ApproachSection from './components/ApproachSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ThemeTransition from '@/components/ThemeTransition';
import { useTheme } from '@/components/ThemeProvider';

export default function Home() {
  const { isDark } = useTheme();

  return (
    <div className={`relative min-h-screen text-gray-300 overflow-x-hidden ${isDark ? '' : 'light-mode'}`} style={{ transition: 'background-color .8s cubic-bezier(.4,0,.2,1), color .8s cubic-bezier(.4,0,.2,1), border-color .8s cubic-bezier(.4,0,.2,1), box-shadow .8s cubic-bezier(.4,0,.2,1)' }}>
      <CustomCursor />
      <ThemeTransition />
      {isDark ? <BlackHoleBackground /> : <NeuralNetworkBackground />}
      <Navbar />
      <main>
        <HeroSection />
        <ApproachSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
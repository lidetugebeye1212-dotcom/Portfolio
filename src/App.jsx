import { MotionConfig } from 'framer-motion';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './sections/About';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Skills from './sections/Skills';

export default function App() {
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Lidetu%20Gebeye%20Resume.pdf';
    link.download = 'Lidetu-Gebeye-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#061018] text-slate-50 flex flex-col">
        <Navbar onDownloadCV={handleDownloadCV} />

        <main className="flex-1">
          <Hero onDownloadCV={handleDownloadCV} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Services />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

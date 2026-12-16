import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Impact from './components/Impact';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CommitToProduction from './components/CommitToProduction';
import Principles from './components/Principles';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink text-primary">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink-surface focus:px-4 focus:py-2 focus:text-primary"
      >
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <Impact />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <CommitToProduction />
        <Principles />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

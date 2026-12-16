import { useEffect, useState } from 'react';
import { Menu, X, Download, Github, Linkedin } from 'lucide-react';
import { downloadCV, GITHUB_URL, LINKEDIN_URL } from '../data/profile';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const go = (href: string) => {
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-line bg-ink/90 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          onClick={() => go('#home')}
          className="font-mono text-sm font-medium tracking-widest text-primary hover:text-cloud transition-colors"
          aria-label="Back to top — Saif Eddine Keraa"
        >
          SEK
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => go(item.href)}
                aria-current={active === item.href ? 'true' : undefined}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  active === item.href ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-1">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 text-secondary hover:text-primary transition-colors"
          >
            <Github size={17} />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 text-secondary hover:text-primary transition-colors"
          >
            <Linkedin size={17} />
          </a>
          <button
            onClick={downloadCV}
            className="ml-2 flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm text-primary hover:border-cloud/50 hover:text-cloud transition-colors"
          >
            <Download size={15} />
            CV
          </button>
        </div>

        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-line bg-ink/95 backdrop-blur-md">
          <ul className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => go(item.href)}
                  className="block w-full py-2 text-left text-secondary hover:text-primary transition-colors"
                >
                  {item.name}
                </button>
              </li>
            ))}
            <li className="flex items-center gap-4 pt-3">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-secondary hover:text-primary">
                <Github size={18} />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-secondary hover:text-primary">
                <Linkedin size={18} />
              </a>
              <button
                onClick={downloadCV}
                className="ml-auto flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm text-primary"
              >
                <Download size={15} />
                Download CV
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

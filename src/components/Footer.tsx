import { GITHUB_URL, LINKEDIN_URL, EMAIL } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
        <p className="font-mono text-xs text-secondary">
          SEK · Saif Eddine Keraa — Engineering the invisible infrastructure
        </p>
        <div className="flex gap-5 font-mono text-xs text-secondary">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cloud transition-colors">
            GitHub
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cloud transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-cloud transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

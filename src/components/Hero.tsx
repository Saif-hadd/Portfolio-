import { ArrowDown, Download, MapPin } from 'lucide-react';
import { downloadCV, LOCATION } from '../data/profile';
import ArchitectureDiagram from './ArchitectureDiagram';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(38,48,61,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(38,48,61,0.35) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-mono text-sm text-cloud">Saif Eddine Keraa — DevOps &amp; Cloud Engineer</p>

          <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-primary">
            I engineer{' '}
            <span className="text-cloud">reliable</span>{' '}
            infrastructure.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-secondary leading-relaxed">
            DevOps &amp; Cloud Engineer focused on building secure, scalable and automated
            cloud-native platforms.
          </p>

          <p className="mt-4 max-w-xl text-secondary leading-relaxed">
            I design, automate and operate production-grade cloud infrastructure using AWS,
            Kubernetes, Terraform and GitOps, with a strong focus on reliability, security and
            developer experience.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-cloud px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-[#5FCBFA]"
            >
              Explore my work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <button
              onClick={downloadCV}
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium text-primary transition-colors hover:border-cloud/50 hover:text-cloud"
            >
              <Download size={16} />
              Download résumé
            </button>
          </div>

          <p className="mt-10 flex items-center gap-2 font-mono text-xs text-secondary">
            <MapPin size={13} className="text-op" />
            {LOCATION} · open to international opportunities
          </p>
        </div>

        <div className="rounded-lg border border-line bg-ink-surface/60 p-4 md:p-6">
          <ArchitectureDiagram />
        </div>
      </div>
    </section>
  );
}

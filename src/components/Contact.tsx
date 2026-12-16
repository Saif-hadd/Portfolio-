import { ArrowUpRight, Github, Linkedin, Mail, Download, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';
import { downloadCV, EMAIL, GITHUB_URL, LINKEDIN_URL, LOCATION } from '../data/profile';

export default function Contact() {
  const ref = useReveal<HTMLElement>();

  const channels = [
    {
      label: 'Email',
      value: EMAIL,
      href: `mailto:${EMAIL}?subject=Portfolio%20Contact`,
      icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: 'Connect with me',
      href: LINKEDIN_URL,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: '@Saif-hadd',
      href: GITHUB_URL,
      icon: Github,
      external: true,
    },
    {
      label: 'Résumé',
      value: 'Download PDF',
      href: undefined,
      icon: Download,
      action: downloadCV,
    },
  ];

  return (
    <section id="contact" ref={ref} className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          index="07"
          label="Contact"
          title="Let's build something reliable."
          description="I'm open to international opportunities where infrastructure is taken seriously — platform engineering, cloud architecture and SRE roles. The fastest way to reach me is email."
        />

        <ul className="reveal grid gap-3 sm:grid-cols-2">
          {channels.map((c) => {
            const Icon = c.icon;
            const content = (
              <>
                <Icon size={18} className="text-cloud" />
                <span className="ml-3 flex-1">
                  <span className="block text-sm font-medium text-primary">{c.label}</span>
                  <span className="block font-mono text-xs text-secondary mt-0.5">{c.value}</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </>
            );
            const cls =
              'group flex items-center rounded-lg border border-line bg-ink-surface/60 px-5 py-4 transition-colors hover:border-cloud/50';
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={cls}
                  >
                    {content}
                  </a>
                ) : (
                  <button onClick={c.action} className={`${cls} w-full text-left`}>
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <p className="reveal mt-10 flex items-center gap-2 font-mono text-xs text-secondary">
          <MapPin size={13} className="text-op" />
          Based in {LOCATION} · working with teams worldwide
        </p>
      </div>
    </section>
  );
}

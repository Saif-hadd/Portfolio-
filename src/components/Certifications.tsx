import { Award } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';

const certifications = [
  { title: 'Red Hat Certified System Administrator (RHCSA)', issuer: 'KodeKloud', year: '2025' },
  { title: 'CompTIA Security+', issuer: 'KodeKloud', year: '2025' },
  { title: 'AWS Certified: Amazon ECS Specialty', issuer: 'KodeKloud', year: '2025' },
  { title: 'Ansible Automation', issuer: 'KodeKloud', year: '2025' },
  { title: 'Grafana Loki', issuer: 'KodeKloud', year: '2025' },
  { title: 'Network', issuer: 'Certiport', year: '2025' },
  { title: 'Ethical Hacking & IoT Cybersecurity', issuer: 'IT-CyberSec Expert', year: '2025' },
];

export default function Certifications() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="certifications" ref={ref} className="border-t border-line bg-ink-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          index="08"
          label="Certifications"
          title="Verified foundations."
        />

        <ul className="reveal divide-y divide-line border-t border-line">
          {certifications.map((cert) => (
            <li
              key={cert.title}
              className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 transition-colors hover:bg-ink-raised/40"
            >
              <span className="flex items-baseline gap-3">
                <Award size={14} className="shrink-0 text-cloud/60" aria-hidden="true" />
                <span className="text-sm text-primary">{cert.title}</span>
              </span>
              <span className="font-mono text-xs text-secondary">
                {cert.issuer} · {cert.year}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

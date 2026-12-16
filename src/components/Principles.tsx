import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';

const principles = [
  { number: '01', title: 'Automate everything that can be automated.', detail: 'Manual steps are where consistency dies. If a task happens twice, it becomes a script; if it happens weekly, it becomes a pipeline.' },
  { number: '02', title: 'Security by design.', detail: 'Least privilege, scanned images, secrets in managers, policies at admission time. Security added later is a project; security designed in is a property.' },
  { number: '03', title: 'Infrastructure as code.', detail: 'Clicks are not reproducible. Every environment should be describable in a repository, reviewable in a pull request and rebuildable from zero.' },
  { number: '04', title: 'Reliability over complexity.', detail: 'The best architecture is the one that fails predictably and recovers quickly. Every moving part must justify the failure modes it adds.' },
  { number: '05', title: 'Observe before optimizing.', detail: 'No tuning without metrics. Dashboards and alerts come first — otherwise optimization is guesswork with a changelog.' },
  { number: '06', title: 'Build platforms that empower developers.', detail: 'Infrastructure exists so engineers ship faster and safer. A platform nobody can use is just expensive servers.' },
];

export default function Principles() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="border-t border-line bg-ink-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          index="06"
          label="Principles"
          title="How I make decisions."
        />

        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.number} className="reveal flex gap-5">
              <dt className="font-mono text-sm text-cloud/70 pt-1">{p.number}</dt>
              <dd>
                <p className="font-medium text-primary leading-snug">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{p.detail}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

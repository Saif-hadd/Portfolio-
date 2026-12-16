import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';
import maPhoto from '../assets/ma-photo.jpg';

const facts = [
  { label: 'Focus', value: 'Platform Engineering · Cloud Native Infrastructure' },
  { label: 'Approach', value: 'Automate it once, make it reliable forever' },
  { label: 'Belief', value: 'Security is designed in, not bolted on' },
  { label: 'Currently', value: 'Sole platform owner — Lotel Partners, Morocco' },
];

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeader
        index="01"
        label="About"
        title="Platforms are products. Developers are their users."
      />

      <div className="grid gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="reveal space-y-6 text-secondary leading-relaxed">
          <p className="text-lg text-primary leading-relaxed">
            I'm a DevOps &amp; Cloud Engineer who fell for the moment a distributed system fails
            — and the discipline of designing one that doesn't.
          </p>
          <p>
            My path started in full-stack development, where I kept running into the same wall:
            software that worked locally but had nowhere reliable to live. That pulled me toward
            infrastructure — first Docker and pipelines, then Terraform, Kubernetes, and
            production platforms on AWS. Today I own cloud infrastructure end to end: designing
            it as code, shipping it through GitOps, securing it by default, and observing it in
            production.
          </p>
          <p>
            I see Platform Engineering as building a product whose users are engineers. A good
            platform makes the safe path the easy path: a developer pushes a commit and gets a
            scanned, versioned, progressively delivered deployment — without writing a line of
            YAML for it. That's the standard I hold my infrastructure to.
          </p>
          <p>
            What drives me is operational reality over theory: multi-environment AWS estates,
            EKS clusters that survive node failures, incident response with honest root-cause
            analysis, and automation that removes toil instead of moving it somewhere else.
          </p>
        </div>

        <aside className="reveal">
          <figure>
            <img
              src={maPhoto}
              alt="Portrait of Saif Eddine Keraa"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-lg border border-line object-cover grayscale"
            />
            <figcaption className="mt-3 font-mono text-xs text-secondary">
              Saif Eddine Keraa · DevOps &amp; Cloud Engineer
            </figcaption>
          </figure>

          <dl className="mt-8 space-y-5 border-t border-line pt-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-cloud">
                  {f.label}
                </dt>
                <dd className="mt-1 text-sm text-secondary leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

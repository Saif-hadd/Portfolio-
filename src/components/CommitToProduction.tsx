import { useState, useRef, useEffect } from 'react';
import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';

interface Step {
  id: string;
  label: string;
  role: string;
  detail: string;
}

const steps: Step[] = [
  {
    id: 'commit',
    label: 'Developer Commit',
    role: 'The single source of truth',
    detail:
      'Everything starts in Git. Application code, Terraform, Helm values and pipeline definitions all live as code — reviewed, versioned and revertable.',
  },
  {
    id: 'actions',
    label: 'GitHub Actions',
    role: 'The build gate',
    detail:
      'On every push, the pipeline runs tests, builds artifacts and validates infrastructure changes before anything can move forward.',
  },
  {
    id: 'scan',
    label: 'Security Scanning',
    role: 'The trust gate',
    detail:
      'SAST, dependency analysis, secret detection and image scanning run in-line. A vulnerability blocks promotion instead of becoming a ticket.',
  },
  {
    id: 'registry',
    label: 'Container Registry',
    role: 'The immutable artifact',
    detail:
      'Scanned images are versioned and stored. What gets deployed is always a digest-pinned artifact, never a moving tag.',
  },
  {
    id: 'gitops',
    label: 'GitOps Repo',
    role: 'The desired state',
    detail:
      'The deployment repository declares what each environment should run. Nobody deploys by hand — they open a pull request.',
  },
  {
    id: 'argocd',
    label: 'Argo CD',
    role: 'The reconciliation engine',
    detail:
      'Argo CD continuously syncs the cluster to the declared state and drifts an alarm when reality diverges from Git.',
  },
  {
    id: 'k8s',
    label: 'Kubernetes',
    role: 'The runtime',
    detail:
      'Amazon EKS runs the workloads with Karpenter scaling nodes to fit demand, policies enforced by Kyverno at admission time.',
  },
  {
    id: 'rollout',
    label: 'Progressive Delivery',
    role: 'The safety net',
    detail:
      'Argo Rollouts shifts traffic gradually — canary first, automated analysis between steps, instant rollback if metrics regress.',
  },
  {
    id: 'obs',
    label: 'Observability',
    role: 'The feedback loop',
    detail:
      'Prometheus and Grafana watch the rollout in real time. What they see feeds back into the next commit — the loop closes.',
  },
];

export default function CommitToProduction() {
  const ref = useReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const stepperRef = useRef<HTMLDivElement>(null);

  const select = (i: number) => setActive(i);

  useEffect(() => {
    const el = stepperRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.contains(document.activeElement)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActive((a) => (a + 1) % steps.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActive((a) => (a - 1 + steps.length) % steps.length);
      }
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, []);

  const current = steps[active];

  return (
    <section id="pipeline" ref={ref} className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeader
        index="05"
        label="How I ship"
        title="From commit to production."
        description="A modern delivery cycle, step by step. Hover or focus a stage to see what it does and why it exists. This is the flow I build and operate — not a diagram from a whitepaper."
      />

      <div className="reveal" ref={stepperRef} tabIndex={-1}>
        <ol className="relative flex items-stretch gap-0 overflow-x-auto pb-2" aria-label="Delivery pipeline stages">
          {steps.map((step, i) => (
            <li key={step.id} className="flex items-center shrink-0 last:flex-1">
              <button
                onClick={() => select(i)}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                aria-pressed={active === i}
                className={`group relative rounded-md px-3 py-2 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cloud ${
                  active === i ? 'text-cloud' : 'text-secondary hover:text-primary'
                }`}
              >
                <span className="block whitespace-nowrap">{step.label}</span>
                <span
                  className={`mt-1 block h-px w-full transition-colors ${
                    active === i ? 'bg-cloud' : 'bg-line group-hover:bg-secondary/50'
                  }`}
                  aria-hidden="true"
                />
              </button>
              {i < steps.length - 1 && (
                <span className="mx-1 h-px w-6 bg-line" aria-hidden="true">
                  <svg width="24" height="1" className="block">
                    <line x1="0" y1="0.5" x2="24" y2="0.5" stroke="#38BDF8" strokeWidth="1" className="flow-dash" opacity={i < active ? 1 : 0.3} />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ol>

        <div
          className="mt-8 grid gap-8 rounded-lg border border-line bg-ink-surface/60 p-6 md:p-10 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.2fr)] md:items-center"
          aria-live="polite"
        >
          <div className="hidden md:flex flex-col items-center gap-3" aria-hidden="true">
            <span className="font-mono text-5xl text-line">
              {String(active + 1).padStart(2, '0')}
            </span>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cloud">
              Stage {active + 1} of {steps.length}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-primary">{current.label}</h3>
            <p className="mt-1 font-mono text-sm text-op">{current.role}</p>
          </div>
          <p className="text-secondary leading-relaxed">{current.detail}</p>
        </div>
      </div>
    </section>
  );
}

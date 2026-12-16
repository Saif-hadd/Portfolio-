import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';

const layers = [
  {
    name: 'Programming & Automation',
    role: 'The tooling layer — everything above is built and operated from here.',
    items: ['Python', 'Bash', 'TypeScript', 'React', 'Node.js'],
  },
  {
    name: 'Networking & Databases',
    role: 'The connectivity and state layer — VPC design, load balancing, data stores.',
    items: ['Amazon VPC', 'Load Balancing', 'PostgreSQL', 'Redis', 'RabbitMQ', 'MongoDB'],
  },
  {
    name: 'Observability & SRE',
    role: 'The feedback layer — metrics, alerting, incident response, FinOps.',
    items: ['Prometheus', 'Grafana', 'Alerting', 'RCA', 'FinOps'],
  },
  {
    name: 'Security & Compliance',
    role: 'The trust layer — scanning, policy, least privilege, secrets management.',
    items: ['Kyverno', 'Trivy', 'Checkov', 'Gitleaks', 'Snyk', 'SonarQube', 'OWASP ZAP', 'IRSA', 'AWS Secrets Manager'],
  },
  {
    name: 'CI/CD & GitOps',
    role: 'The delivery layer — from commit to progressive rollout, entirely declarative.',
    items: ['GitHub Actions', 'Argo CD', 'Argo Rollouts', 'Helm', 'Kustomize', 'Ansible'],
  },
  {
    name: 'Infrastructure as Code',
    role: 'The provisioning layer — reproducible environments, reviewed like application code.',
    items: ['Terraform', 'Terraform Modules', 'Remote State', 'GitHub Actions Validation'],
  },
  {
    name: 'Container Orchestration',
    role: 'The runtime layer — production Kubernetes with elastic, cost-aware capacity.',
    items: ['Kubernetes', 'Amazon EKS', 'Karpenter', 'Docker', 'Helm'],
  },
  {
    name: 'Cloud & Infrastructure',
    role: 'The foundation — multi-environment AWS estates, secured by design.',
    items: ['AWS', 'IAM', 'EKS', 'VPC', 'Secrets Manager', 'S3', 'KMS'],
  },
];

export default function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="expertise" ref={ref} className="border-t border-line bg-ink-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          index="04"
          label="Expertise"
          title="One platform, eight layers deep."
          description="Real platforms are stacks of responsibility. Read this bottom-up: each layer exists to make the one above it simpler, safer and more automated."
        />

        <div className="space-y-3">
          {layers.map((layer, i) => (
            <div
              key={layer.name}
              className="reveal group grid gap-4 rounded-lg border border-line bg-ink-surface/60 px-6 py-5 transition-colors hover:border-cloud/40 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.6fr)] md:items-baseline"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-secondary/60">
                  L{String(layers.length - i).padStart(2, '0')}
                </span>
                <h3 className="font-medium text-primary">{layer.name}</h3>
              </div>
              <p className="text-sm text-secondary">{layer.role}</p>
              <ul className="flex flex-wrap gap-1.5">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Github, ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';
import { GITHUB_URL } from '../data/profile';

interface Project {
  title: string;
  domain: string;
  problem: string;
  architecture: string[];
  decisions: string[];
  results: string[];
  technologies: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: 'Production-Grade AWS EKS Platform',
    domain: 'Cloud Infrastructure · Platform Engineering',
    problem:
      'A reference platform to prove a full enterprise pattern: how a multi-environment AWS estate should be provisioned, segmented and handed to GitOps — ready for real-world deployment, not a demo.',
    architecture: [
      'Terraform provisions the foundation: Amazon VPC with public, private and intra subnets, IAM with IRSA, and EKS with Karpenter for node provisioning.',
      'Remote state locked in S3 with DynamoDB and encrypted via AWS KMS.',
      'Argo CD bootstraps on top, turning the cluster into a GitOps endpoint from the first minute of its life.',
    ],
    decisions: [
      'Module-first Terraform: 10+ reusable modules instead of copy-pasted HCL, so environments differ by configuration, not by code.',
      'Strict environment isolation — dev, staging and production share nothing but the module interface.',
      'Karpenter over fixed node groups: capacity follows actual workload shape.',
      'Every Terraform change validated in GitHub Actions before it can reach a plan.',
    ],
    results: [
      'A complete, documented platform: architecture diagrams, deployment guides, reproducible from zero.',
    ],
    technologies: ['AWS', 'Amazon EKS', 'Terraform', 'Karpenter', 'IRSA', 'Argo CD', 'GitHub Actions'],
    github: GITHUB_URL,
  },
  {
    title: 'Kubernetes Troubleshooting Lab',
    domain: 'SRE · Reliability Engineering',
    problem:
      'Engineers memorize kubectl commands but freeze in incidents. The missing skill is diagnostic reflexes — recognizing failure signatures the way an on-call engineer does at 3 a.m.',
    architecture: [
      'A knowledge base of 15 production failure scenarios, each with runnable manifests reproducing the exact fault.',
      'Every scenario follows an SRE-style workflow: symptom, hypothesis, targeted diagnosis, root cause, fix, prevention.',
    ],
    decisions: [
      'Scenarios span the real failure surface: CrashLoopBackOff, OOMKilled, CoreDNS failures, RBAC authorization, PVC pending, Karpenter provisioning, etcd and admission webhook faults.',
      'Compatible with Minikube, Kind and Amazon EKS — the same lab runs on a laptop or a managed cluster.',
      'Open source and community-driven; the analysis methodology matters more than the commands.',
    ],
    results: [
      'A public training ground for troubleshooting reflexes, built from the failure patterns that actually page engineers.',
    ],
    technologies: ['Kubernetes', 'EKS', 'Docker', 'CoreDNS', 'RBAC', 'HPA', 'Karpenter'],
    github: 'https://github.com/Saif-hadd/Kubernetes-Troubleshooting-Lab',
  },
  {
    title: 'DevSecOps Microservices Automation',
    domain: 'DevSecOps · Infrastructure as Code',
    problem:
      'Full-stack microservices shipped by hand: inconsistent environments, no security gates, no visibility. Deployment depended on whoever ran the commands.',
    architecture: [
      'Terraform provisions Azure infrastructure — networks, VMs, firewall and SSH rules as code.',
      'Ansible deploys Node.js, React and PostgreSQL services in Docker containers across the fleet.',
      'GitHub Actions orchestrates the pipeline: tests, static analysis, vulnerability scanning, deployment.',
      'Prometheus and Grafana dashboards expose the runtime the pipeline ships to.',
    ],
    decisions: [
      'Security gates as blocking stages, not reports: OWASP ZAP, SonarQube, Snyk and Trivy run in-line on every change.',
      'Containerization and configuration management kept strictly separated — Docker builds, Ansible places.',
      'Everything reproducible: a new environment is a pipeline run, not a checklist.',
    ],
    results: [
      'A secure, observable release path for a multi-service stack, repeatable across environments.',
    ],
    technologies: ['Azure', 'Terraform', 'Ansible', 'Docker', 'GitHub Actions', 'OWASP ZAP', 'SonarQube', 'Snyk', 'Trivy', 'Prometheus', 'Grafana'],
    github: 'https://github.com/Saif-hadd/infra-as-code-automation',
  },
  {
    title: 'SecretHawk',
    domain: 'Security · Supply Chain',
    problem:
      'Exposed API keys in code are one of the most common and most preventable breach vectors. Teams need detection where secrets leak — commits, repos, pushes — with privacy for the code being scanned.',
    architecture: [
      'Python CLI scanner combining regex rules with Gitleaks, exporting findings as JSON or CSV.',
      'FastAPI backend with JWT authentication; React dashboard for findings and scan history with severity indicators.',
      'Repository monitoring on a 30-minute cycle, plus webhooks for instant scans on push events.',
      'Real-time Discord alerts carrying remediation guidance, not just alerts.',
    ],
    decisions: [
      'Privacy-first by design: secrets are automatically masked and no scan data is retained.',
      'Both a CLI for local pre-commit use and a hosted monitor — the same engine everywhere.',
      'Fully Dockerized so it runs identically on a laptop or in the cloud.',
    ],
    results: [
      'A production-ready secret scanner that treats exposed credentials as an operational problem, with detection and remediation in one loop.',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'Gitleaks', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/Saif-hadd/SecretHawk',
  },
  {
    title: 'Auto Secure CI/CD Generator',
    domain: 'Developer Experience · Supply Chain Security',
    problem:
      'Most teams know their pipelines should scan code, dependencies and secrets — but hardening GitHub Actions from scratch for every stack is slow, and skipped hardening is how vulnerable pipelines ship.',
    architecture: [
      'GitHub OAuth integration detects the repository\'s technology stack automatically.',
      'A generation service applies DevSecOps best practices for that stack and emits a hardened pipeline in one click.',
      'A scoring and analysis layer grades existing pipelines on SAST, DAST, dependency and secrets scanning coverage.',
    ],
    decisions: [
      'Security as a default artifact, not documentation: the generator\'s output is already hardened.',
      'Built as a full product — React frontend, Node.js services, PostgreSQL, Dockerized deployment — to prove the workflow end to end.',
    ],
    results: [
      'A one-click path from "no pipeline" to "scanned, hardened pipeline" for common stacks.',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'GitHub Actions', 'DevSecOps'],
  },
  {
    title: 'react-smart-effect',
    domain: 'Open Source · Developer Tooling',
    problem:
      'useEffect misuse is the leading source of unnecessary re-renders and subtle bugs in React codebases, and the built-in tooling gives engineers little visibility into why an effect re-ran.',
    architecture: [
      'A TypeScript library exposing useSmartEffect, useDeepEffect, useDebugEffect and useSmartLayoutEffect.',
      'Deep dependency comparison plus a debugging mode that visualizes exactly which dependency changed.',
    ],
    decisions: [
      'Published to npm with build-time dependency analysis via Babel and Vite plugins.',
      'Full type safety — the library is written the way it asks application code to be written.',
    ],
    results: [
      'An open-source library adopted by other developers, with a companion hydration-status library for SSR applications.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Babel', 'npm'],
    github: 'https://github.com/Saif-hadd/react-smart-effect',
    demo: 'https://www.npmjs.com/package/react-smart-effect',
  },
];

function CaseStudy({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <article className="reveal grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <div className={reversed ? 'lg:order-2' : ''}>
        <p className="font-mono text-xs text-cloud">
          {String(index + 1).padStart(2, '0')} · {project.domain}
        </p>
        <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-primary leading-snug">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-secondary">{project.problem}</p>

        <div className="mt-6 h-px bg-line" aria-hidden="true" />
        <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
          Architecture
        </h4>
        <ul className="mt-3 space-y-2">
          {project.architecture.map((line, i) => (
            <li key={i} className="text-sm leading-relaxed text-primary/90 flex gap-2">
              <span className="font-mono text-cloud">›</span>
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded border border-line px-2 py-1 font-mono text-[11px] text-secondary">
              {tech}
            </span>
          ))}
        </div>

        {(project.github || project.demo) && (
          <div className="mt-6 flex gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-cloud"
              >
                <Github size={15} />
                Source
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-cloud"
              >
                <ExternalLink size={15} />
                Package
              </a>
            )}
          </div>
        )}
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="rounded-lg border border-line bg-ink-surface/60 p-6 md:p-8">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
            Technical decisions
          </h4>
          <ul className="mt-4 space-y-3">
            {project.decisions.map((d, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-secondary">
                <span className="font-mono text-[11px] text-cloud mt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-line pt-5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-op">Outcome</h4>
            <ul className="mt-3 space-y-2">
              {project.results.map((r, i) => (
                <li key={i} className="text-sm leading-relaxed text-primary/90">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeader
        index="03"
        label="Projects"
        title="Case studies in building it right."
        description="Each project is a real system with real constraints — the problems they solve, the decisions behind them, and what they achieved."
      />

      <div className="space-y-24">
        {projects.map((project, i) => (
          <CaseStudy key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

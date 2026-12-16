import SectionHeader from './SectionHeader';
import { useReveal } from '../hooks/useReveal';

interface Experience {
  company: string;
  position: string;
  duration: string;
  location: string;
  context: string;
  points: string[];
  technologies: string[];
  featured?: boolean;
}

const experiences: Experience[] = [
  {
    company: 'Lotel Partners',
    position: 'DevOps & Cloud Engineer',
    duration: 'May 2026 — Present',
    location: 'Morocco',
    context:
      'Sole DevOps & Cloud Engineer, responsible for designing, building and operating the company\'s cloud platform from scratch — AWS, Kubernetes, CI/CD, DevSecOps, observability and platform engineering.',
    points: [
      'Designed and managed AWS infrastructure with Terraform, provisioning 50+ cloud resources across development, staging and production environments.',
      'Architected and operated the production Kubernetes platform on Amazon EKS, using Karpenter for dynamic node provisioning and autoscaling with high availability.',
      'Developed 20+ reusable Terraform modules and implemented GitOps with Argo CD and Helm to standardize and automate infrastructure and application deployments.',
      'Optimized CI/CD pipelines, reducing deployment time by 40% through automation, caching and workflow optimization.',
      'Strengthened DevSecOps by integrating Checkov, Trivy, Gitleaks, Snyk, SonarQube and OWASP ZAP into pipelines; enforced IAM least privilege and managed secrets with AWS Secrets Manager and IRSA.',
      'Automated operational workflows with Python and Bash; implemented observability and alerting with Prometheus, Grafana and Slack.',
      'Led production incident response and root-cause analysis, plus FinOps initiatives improving platform reliability and cost efficiency.',
    ],
    technologies: ['AWS', 'Terraform', 'Kubernetes', 'EKS', 'Karpenter', 'Argo CD', 'Helm', 'GitOps', 'Checkov', 'Trivy', 'Gitleaks', 'Snyk', 'SonarQube', 'IRSA', 'Python', 'Bash', 'Prometheus', 'Grafana'],
    featured: true,
  },
  {
    company: 'IOVISION',
    position: 'DevOps & Full Stack Engineer',
    duration: 'Feb 2025 — Jun 2025',
    location: 'Sfax, Tunisia',
    context:
      'DevOps and full-stack role spanning application development, containerization and multicloud infrastructure delivery.',
    points: [
      'Provisioned and orchestrated multicloud infrastructure with Terraform across Azure, AWS and Google Cloud — networks, load balancers and compute — with IaC best practices.',
      'Automated microservices deployment with Docker and Docker Compose; used Ansible for configuration management and Terraform for reproducible environments.',
      'Implemented CI/CD with GitHub Actions, integrating automated testing and security scanning (OWASP ZAP, Trivy, Snyk, SonarQube) for secure delivery.',
      'Monitored system health with Prometheus and Grafana, improving uptime and reducing mean time to recovery.',
      'Built and deployed full-stack applications with React, Node.js and PostgreSQL; delivered real-time build and security status to teams via Discord webhooks.',
    ],
    technologies: ['Azure', 'AWS', 'GCP', 'Terraform', 'Docker', 'Ansible', 'GitHub Actions', 'Prometheus', 'Grafana', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    company: 'ASM',
    position: 'Full Stack Developer',
    duration: 'Jul 2024 — Aug 2024',
    location: 'Sfax, Tunisia',
    context: 'Summer engineering engagement on a real-time communication product.',
    points: [
      'Built a secure real-time chat application with Flutter and Spring Boot, hardening API communications, sessions and authentication.',
      'Improved data security metrics by hardening authentication flows and API practices.',
      'Optimized backend performance for smoother real-time interactions; managed the MongoDB schema for authentication and chat storage.',
    ],
    technologies: ['Flutter', 'Spring Boot', 'MongoDB', 'JWT', 'REST API'],
  },
  {
    company: 'TEKABDEV',
    position: 'Full Stack Developer',
    duration: 'Jul 2023 — Aug 2023',
    location: 'Sfax, Tunisia',
    context: 'Enterprise web application development in containerized environments.',
    points: [
      'Developed scalable web applications with Vue.js and NestJS, deployed in Docker containerized environments.',
      'Implemented complex business CRUD features for enterprise clients, improving process management.',
      'Designed reusable, responsive UI components that reduced development time and improved visual consistency.',
    ],
    technologies: ['Vue.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Docker', 'TypeScript'],
  },
  {
    company: 'Integration Technology',
    position: 'Full Stack Developer',
    duration: 'Feb 2022 — Jun 2022',
    location: 'Medenine, Tunisia',
    context: 'Web and mobile development for a public-health response application during the Covid-19 pandemic.',
    points: [
      'Led full-stack development of a Covid-19 response application improving access to critical health resources.',
      'Designed a real-time geolocation service tracking available oxygen devices for timely patient support.',
      'Built an administrative dashboard for monitoring and managing healthcare resources efficiently.',
    ],
    technologies: ['Flutter', 'Firebase', 'PHP', 'MySQL', 'Google Maps API'],
  },
];

export default function Experience() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="experience" ref={ref} className="border-t border-line bg-ink-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          index="02"
          label="Experience"
          title="Production experience, not lab experiments."
          description="From full-stack beginnings to owning cloud infrastructure end to end. The work below reflects platforms I designed, operated and defended in real production conditions."
        />

        <ol className="relative space-y-20 border-l border-line pl-8 md:pl-12">
          {experiences.map((exp) => (
            <li key={`${exp.company}-${exp.duration}`} className="reveal relative">
              <span
                className={`absolute -left-8 md:-left-12 top-1.5 h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 ${
                  exp.featured ? 'border-op bg-ink' : 'border-line bg-ink'
                }`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl md:text-2xl font-semibold text-primary">
                  {exp.position}
                  {exp.featured && (
                    <span className="ml-3 align-middle font-mono text-[10px] uppercase tracking-[0.15em] text-op">
                      Current role
                    </span>
                  )}
                </h3>
                <p className="font-mono text-xs text-secondary">{exp.duration}</p>
              </div>
              <p className="mt-1 text-sm text-cloud">
                {exp.company} <span className="text-secondary">· {exp.location}</span>
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-primary/90">{exp.context}</p>

              <ul className="mt-5 max-w-3xl space-y-2.5">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-secondary">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-line px-2 py-1 font-mono text-[11px] text-secondary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

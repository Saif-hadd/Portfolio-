const metrics = [
  { value: '50+', label: 'AWS resources provisioned and managed with Terraform' },
  { value: '20+', label: 'Reusable infrastructure modules in production' },
  { value: '40%', label: 'Faster deployments through pipeline optimization' },
  { value: '3', label: 'Isolated environments — dev, staging, production' },
];

export default function Impact() {
  return (
    <section className="border-y border-line bg-ink-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <div key={m.label} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="font-mono text-4xl md:text-5xl text-primary tracking-tight">
                {m.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-secondary max-w-[24ch]">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

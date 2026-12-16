interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="reveal mb-14 md:mb-20">
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-cloud">
        <span>{index}</span>
        <span className="h-px w-10 bg-cloud/40" aria-hidden="true" />
        <span className="text-secondary">{label}</span>
      </div>
      <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] text-primary max-w-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-secondary leading-relaxed">{description}</p>
      )}
    </div>
  );
}

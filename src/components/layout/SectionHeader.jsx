export function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-2 text-xs uppercase tracking-[0.35em] text-gold/80">{eyebrow}</p>}
        <h2 className="font-display text-4xl leading-none text-parchment md:text-5xl">{title}</h2>
        {description && <p className="mt-3 text-sm leading-6 text-parchment/[0.68] md:text-base">{description}</p>}
      </div>
      {action}
    </div>
  );
}

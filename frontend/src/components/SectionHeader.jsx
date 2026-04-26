function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-3xl space-y-3">
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-neonBlue">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {description ? <p className="text-base text-slate-300 sm:text-lg">{description}</p> : null}
    </div>
  );
}

export default SectionHeader;

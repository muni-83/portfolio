export default function SectionHeading({ index, label, title, highlight, subtitle }) {
  return (
    <div className="reveal mb-12 max-w-2xl md:mb-14">
      <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.16em] text-indigo-300">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
        <span>
          {index} / {label}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
        {title}{' '}
        {highlight && <span className="text-gradient-purple">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-slate-400 sm:text-[1.03rem]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

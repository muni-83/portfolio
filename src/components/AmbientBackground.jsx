export default function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Deep navy-to-obsidian radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 15% 0%, rgba(30, 58, 138, 0.28), transparent 65%), radial-gradient(ellipse 70% 50% at 88% 12%, rgba(109, 40, 217, 0.22), transparent 62%), radial-gradient(ellipse 65% 45% at 50% 100%, rgba(37, 99, 235, 0.14), transparent 65%), #04070f',
        }}
      />

      {/* Architectural faint grid masked near edges */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 35%, #000 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 35%, #000 30%, transparent 100%)',
        }}
      />

      {/* Drifting ambient glows */}
      <div
        className="animate-drift absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, rgba(79, 70, 229, 0.08) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-drift-reverse absolute -right-44 top-1/4 h-[540px] w-[540px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(147, 51, 234, 0.18) 0%, rgba(79, 70, 229, 0.07) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-drift absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 64, 175, 0.14) 0%, rgba(124, 58, 237, 0.06) 60%, transparent 80%)',
        }}
      />
    </div>
  );
}

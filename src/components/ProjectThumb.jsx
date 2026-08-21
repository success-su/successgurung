/**
 * Placeholder case-study thumbnail — an abstract monochrome pattern so the
 * grid has visual weight without real screenshots. Swap for a real image by
 * replacing this component's usage with:
 *   <img src="/projects/your-shot.jpg" alt="Screenshot of ..." className="w-full h-full object-cover" />
 */
export default function ProjectThumb({ seed = 0 }) {
  const patterns = [
    // bars
    <g key="bars">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={20 + i * 45} y={160 - (i % 4) * 28 - 20} width="24" height={(i % 4) * 28 + 40} rx="3" />
      ))}
    </g>,
    // grid of dots
    <g key="dots">
      {Array.from({ length: 6 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={30 + c * 33} cy={30 + r * 26} r={(r + c) % 5 === 0 ? 5 : 2.5} />
        ))
      )}
    </g>,
    // concentric arcs
    <g key="arcs" fill="none" strokeWidth="2">
      <circle cx="150" cy="90" r="30" />
      <circle cx="150" cy="90" r="55" />
      <circle cx="150" cy="90" r="80" />
      <line x1="150" y1="0" x2="150" y2="180" strokeDasharray="4 6" />
    </g>,
  ];

  return (
    <svg
      viewBox="0 0 300 180"
      className="w-full h-full text-(--ink)"
      fill="currentColor"
      stroke="currentColor"
      aria-hidden="true"
    >
      <rect width="300" height="180" fill="var(--surface-2)" stroke="none" />
      <g opacity="0.55">{patterns[seed % patterns.length]}</g>
    </svg>
  );
}

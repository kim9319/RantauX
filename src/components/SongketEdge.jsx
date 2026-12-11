export default function SongketEdge({ dark = false }) {
  const stroke = dark ? 'rgba(238, 251, 245, 0.16)' : 'rgba(10, 61, 49, 0.14)';
  const accent = '#F5C400';

  return (
    <div
      className={`w-full overflow-hidden select-none ${dark ? 'bg-navy' : 'bg-paper'}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 16"
        preserveAspectRatio="none"
        className="w-full h-4 block"
        fill="none"
      >
        <line x1="0" y1="8" x2="1200" y2="8" stroke={stroke} strokeWidth="1" />
        {Array.from({ length: 24 }).map((_, i) => {
          const x = i * 50 + 25;
          return (
            <g key={x}>
              <path
                d={`M${x - 8} 8 L${x} 2 L${x + 8} 8 L${x} 14 Z`}
                stroke={stroke}
                strokeWidth="1"
              />
              {i % 4 === 1 && (
                <circle cx={x} cy="8" r="1.6" fill={accent} />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

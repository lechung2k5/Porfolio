import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(34, 211, 238, 0.14)',
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  // Keep grid span / height classes on the outer grid item, padding/flex classes on the inner surface
  const tokens = className.split(/\s+/).filter(Boolean);
  const outerClasses = tokens
    .filter((t) => /(?:^|:)(?:col-span-|row-span-|h-full)/.test(t))
    .join(' ');
  const innerClasses = tokens
    .filter((t) => !/(?:^|:)(?:col-span-|row-span-)/.test(t))
    .join(' ');

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`group/beam relative rounded-2xl sm:rounded-3xl p-[1.5px] overflow-hidden bg-slate-200/80 dark:bg-white/[0.08] shadow-sm dark:shadow-none transition-colors duration-300 ${outerClasses}`}
    >
      {/* Animated Moving Border Beam */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 w-[200%] aspect-square animate-border-beam opacity-65 group-hover/beam:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg 260deg, rgba(34,211,238,0.9) 300deg, rgba(99,102,241,0.95) 335deg, transparent 360deg)',
        }}
      />

      {/* Inner Card Surface */}
      <div
        className={`relative z-10 h-full w-full rounded-[calc(1rem-1.5px)] sm:rounded-[calc(1.5rem-1.5px)] bg-white/95 dark:bg-[#080c17]/95 backdrop-blur-xl overflow-hidden ${innerClasses}`}
      >
        {/* Cursor-tracking spotlight */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-500"
          style={{
            opacity,
            background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 45%)`,
          }}
        />
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </div>
    </div>
  );
}

import { useState, type PointerEvent } from 'react';
import { Palette, RotateCcw, Shuffle } from 'lucide-react';

type VibePalette = 'cobalt' | 'mint' | 'amber';

const PALETTES: Record<
  VibePalette,
  { name: string; bg: string; primary: string; secondary: string; ink: string }
> = {
  cobalt: {
    name: 'Cobalt Pulse',
    bg: '#141824',
    primary: '#2348D6',
    secondary: '#10B981',
    ink: '#FFFFFF',
  },
  mint: {
    name: 'Emerald Edge',
    bg: '#0F221C',
    primary: '#10B981',
    secondary: '#38BDF8',
    ink: '#FFFFFF',
  },
  amber: {
    name: 'Sunburst Vibe',
    bg: '#1E1914',
    primary: '#F59E0B',
    secondary: '#2348D6',
    ink: '#FFFFFF',
  },
};

const SHAPES = [
  { id: 0, clip: 'polygon(0% 10%, 100% 0%, 82% 100%, 14% 88%)', x: -115, y: -38, r: -14, w: 'w-32 h-32' },
  { id: 1, clip: 'polygon(18% 0%, 100% 22%, 78% 100%, 0% 78%)', x: 112, y: -42, r: 16, w: 'w-28 h-28' },
  { id: 2, clip: 'polygon(0% 0%, 92% 16%, 100% 94%, 12% 100%)', x: -95, y: 52, r: 12, w: 'w-28 h-24' },
  { id: 3, clip: 'polygon(14% 6%, 100% 0%, 86% 100%, 0% 84%)', x: 108, y: 48, r: -18, w: 'w-32 h-24' },
];

interface KineticPalettePlaygroundProps {
  compact?: boolean;
}

export function KineticPalettePlayground({ compact = false }: KineticPalettePlaygroundProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [paletteKey, setPaletteKey] = useState<VibePalette>('cobalt');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const palette = PALETTES[paletteKey];

  return (
    <div
      style={{ backgroundColor: palette.bg }}
      className="flex h-full flex-col justify-between overflow-hidden transition-colors duration-300"
    >
      {/* Interactive Stage */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointer({ x: 0, y: 0 })}
        className={`relative flex flex-1 items-center justify-center overflow-hidden ${
          compact ? 'min-h-[200px] sm:min-h-[220px]' : 'min-h-[250px] sm:min-h-[340px]'
        }`}
      >
        {/* Geometric Stripes Backdrop */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, ${palette.primary}18 0px, ${palette.primary}18 14px, transparent 14px, transparent 28px)`,
            transform: `translate3d(${pointer.x * -12}px, ${pointer.y * -12}px, 0)`,
          }}
          className="pointer-events-none absolute inset-[-24px] transition-transform duration-150 ease-out"
        />

        {/* Kinetic Polygon Layers */}
        {SHAPES.map((shape, idx) => {
          const dir = idx % 2 === 0 ? 1 : -1;
          const color = idx % 2 === 0 ? palette.primary : palette.secondary;
          const tx = shape.x * (compact ? 0.6 : 0.85) + pointer.x * 46 * dir + shuffleSeed * 14 * dir;
          const ty = shape.y * (compact ? 0.6 : 0.85) + pointer.y * 36 * dir;
          const rot = shape.r + pointer.x * 22 * dir + shuffleSeed * 24 * dir;

          return (
            <div
              key={shape.id}
              aria-hidden="true"
              style={{
                backgroundColor: color,
                clipPath: shape.clip,
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`,
              }}
              className={`pointer-events-none absolute opacity-85 ${shape.w} transition-transform duration-200 ease-out`}
            />
          );
        })}

        {/* Crisp Focal Type */}
        <div className="relative z-10 text-center select-none pointer-events-none px-4">
          <p className="font-mono text-[11px] font-semibold tracking-widest uppercase text-white/80">
            {palette.name}
          </p>
          <p
            style={{
              transform: `translate3d(${pointer.x * 16}px, ${pointer.y * 16}px, 0)`,
              color: palette.ink,
            }}
            className={`font-display font-extrabold tracking-tight transition-transform duration-150 ease-out ${
              compact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-6xl'
            }`}
          >
            EDGE &amp; VIBE
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#FAF9F6] px-4 py-3 text-[#141824] sm:gap-4 sm:px-5 sm:py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52586A] mr-1">
              <Palette className="h-3.5 w-3.5 text-[#2348D6]" aria-hidden="true" />
              Palette
            </span>
            {(Object.keys(PALETTES) as VibePalette[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPaletteKey(key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  paletteKey === key
                    ? 'border-[#2348D6] bg-[#2348D6] text-white'
                    : 'border-[#DCDFE9] bg-white text-[#141824] hover:border-[#2348D6]'
                }`}
              >
                {PALETTES[key].name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShuffleSeed((prev) => (prev + 1) % 5)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2348D6] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0] whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Shuffle Shapes
            </button>
            <button
              type="button"
              onClick={() => {
                setPointer({ x: 0, y: 0 });
                setShuffleSeed(0);
                setPaletteKey('cobalt');
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFE9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#52586A] transition-colors hover:border-[#2348D6] hover:text-[#141824] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

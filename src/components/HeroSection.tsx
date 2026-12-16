import { useState, type PointerEvent } from 'react';
import { ArrowRight, Code2, Download, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { HERO_METRICS, PROFILE, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  featuredProject: ProjectItem;
  onOpenResume: () => void;
  onInspectProject: (project: ProjectItem) => void;
}

export function HeroSection({ featuredProject, onOpenResume, onInspectProject }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative overflow-hidden border-b border-[#E6E8F0] bg-[#FAF9F6]"
    >
      <div className="bg-studio-dots pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1200px] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 md:pb-16 lg:pt-14">
        {/* Giant Top Split Typography Flanking the Portrait */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-1 text-center sm:gap-2 lg:flex-row lg:items-end lg:text-left">
          <div className="flex items-baseline gap-2 sm:gap-2.5">
            <span className="font-display text-xl font-bold italic text-[#2B3142] sm:text-2xl md:text-3xl">
              Build the
            </span>
            <span className="font-display text-[clamp(2.35rem,9vw,5rem)] font-extrabold leading-[0.88] tracking-tight text-[#141824] uppercase">
              STACK
            </span>
          </div>

          <div className="flex items-baseline gap-2 sm:gap-2.5 lg:justify-end">
            <span className="font-display text-xl font-bold italic text-[#2B3142] sm:text-2xl md:text-3xl">
              Own the
            </span>
            <span className="font-display text-[clamp(2.35rem,9vw,5rem)] font-extrabold leading-[0.88] tracking-tight text-[#141824] uppercase">
              CRAFT
            </span>
          </div>
        </div>

        {/* Subtle Accent Brush Sweep Behind Portrait Neck */}
        <div
          aria-hidden="true"
          className="mx-auto mt-1 hidden h-3 w-72 rounded-full bg-[#DCE4FF] lg:block"
        />

        {/* Main Rounded Electric Cobalt Hero Container */}
        <div className="relative mt-16 rounded-[24px] bg-[#2348D6] px-5 pt-6 pb-7 text-white shadow-[0_24px_60px_-24px_rgba(35,72,214,0.55)] sm:mt-24 sm:rounded-[28px] sm:px-8 sm:pt-8 sm:pb-8 md:px-10 md:pt-10 md:pb-10 lg:mt-10">
          {/* Subtle Organic Tonal Wave Shapes Inside Card */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] sm:rounded-[28px]">
            <div className="absolute -top-16 left-[34%] h-40 w-80 -rotate-12 rounded-full bg-[#355CE8]/55" />
            <div className="absolute top-28 left-[38%] h-24 w-72 -rotate-6 rounded-full bg-[#355CE8]/45" />
            <div className="absolute -bottom-14 left-[36%] h-36 w-80 -rotate-12 rounded-full bg-[#1C3BB6]/70" />
            {/* Radial Backlight Halo Behind Subject for 3D Separation */}
            <div className="absolute top-0 left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,transparent_66%)] lg:top-auto lg:bottom-0 lg:h-[420px] lg:w-[420px]" />
          </div>

          <div className="relative z-20 grid grid-cols-1 items-end gap-7 lg:grid-cols-12 lg:gap-8">
            {/* Center Cutout Portrait: First on mobile so it pops out of top of card cleanly, center column on desktop */}
            <div className="pointer-events-none relative z-20 order-1 flex justify-center lg:order-2 lg:col-span-4">
              <div
                style={{
                  transform: `perspective(1000px) translate3d(${tilt.x * 16}px, ${tilt.y * 10}px, 0) rotateY(${tilt.x * 6}deg) rotateX(${tilt.y * -4}deg)`,
                }}
                className="relative -mt-20 flex justify-center transition-transform duration-200 ease-out sm:-mt-28 lg:mt-0 lg:-mt-64 lg:-mb-10"
              >
                <img
                  src={PROFILE.portraitCutout}
                  alt="Dhaval Bodar portrait cutout in navy jacket and white shirt"
                  referrerPolicy="no-referrer"
                  className="h-[260px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_30px_rgba(10,18,52,0.52)] sm:h-[340px] lg:h-[620px]"
                />
              </div>
            </div>

            {/* Left Inside Column: Copy, CTA Pill, Proof Card */}
            <div className="relative z-30 order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-4 lg:gap-7 lg:pb-2">
              <div className="text-center lg:text-left">
                <p className="text-[11px] font-semibold tracking-wider text-[#DCE4FF] uppercase sm:text-xs">
                  {PROFILE.name} · {PROFILE.location}
                </p>

                <h1 className="mt-2.5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white text-balance sm:mt-3 md:text-4xl">
                  Where Code Meets Your Vision
                </h1>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#E4EBFF] lg:mx-0">
                  Computer Engineering student shipping full-stack Next.js &amp; Node.js products, crisp UI/UX
                  systems, and interactive visual experiments.
                </p>

                {/* Signature White Pill CTA + Resume Button */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 lg:justify-start">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-2 pl-4 text-xs font-bold text-[#141824] shadow-sm transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0"
                  >
                    Explore Projects
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#2348D6] text-white">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-[#1C3BB6]/60 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#141824] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Resume PDF
                  </button>
                </div>
              </div>

              {/* Compact Bottom-Left Social & Academic Proof Card */}
              <div className="rounded-2xl border border-white/20 bg-[#3258E4]/75 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold text-white">
                  B.Tech 7.56 CGPA · Diploma 8.71 CGPA
                </p>
                <p className="mt-1 text-xs text-[#DCE4FF]">
                  Full-Stack Developer · Next.js, React &amp; Node.js
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-2.5 text-xs font-medium text-white">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    GitHub
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    LinkedIn
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="break-all hover:underline">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Inside Column: 3 Pillar Icons + White Featured Project Card */}
            <div className="relative z-30 order-3 flex flex-col justify-between gap-6 lg:order-3 lg:col-span-4 lg:items-end lg:gap-7">
              {/* Top-Right 3 Craft Highlights */}
              <div className="grid w-full grid-cols-3 gap-2 text-center sm:gap-3">
                <a
                  href="#tech"
                  className="group flex flex-col items-center gap-1.5 rounded-xl p-2 transition-colors hover:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                    <Code2 className="h-4 w-4 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-white">Functional</span>
                </a>
                <a
                  href="#tech"
                  className="group flex flex-col items-center gap-1.5 rounded-xl p-2 transition-colors hover:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                    <Layers className="h-4 w-4 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-white">UI/UX</span>
                </a>
                <a
                  href="#tech"
                  className="group flex flex-col items-center gap-1.5 rounded-xl p-2 transition-colors hover:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                    <Sparkles className="h-4 w-4 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-white">Fun</span>
                </a>
              </div>

              {/* Bottom-Right White Featured Project Card */}
              <div className="w-full max-w-sm self-center rounded-2xl bg-white p-3.5 text-[#141824] shadow-xl lg:max-w-[270px] lg:self-end">
                <div className="flex items-center justify-between px-0.5 pb-2">
                  <span className="text-[11px] font-semibold text-[#52586A]">Featured Project</span>
                  <span className="font-mono text-[11px] font-medium text-[#2348D6] tabular-nums">
                    {featuredProject.year}
                  </span>
                </div>

                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#EEF2FF]">
                  <ResilientImage
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    fallbackTitle={featuredProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-3 text-center">
                  <h2 className="font-display text-lg font-bold tracking-tight text-[#141824] line-clamp-1">
                    {featuredProject.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#52586A] line-clamp-1">
                    {featuredProject.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => onInspectProject(featuredProject)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#2348D6] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0]"
                  >
                    Inspect Project
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#E6E8F0] pt-6 sm:mt-10 sm:gap-6 sm:pt-8 md:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono text-xl font-semibold tracking-tight text-[#141824] tabular-nums sm:text-2xl md:text-3xl">
                {metric.value}
              </span>
              <span className="mt-1 text-xs font-medium text-[#52586A]">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

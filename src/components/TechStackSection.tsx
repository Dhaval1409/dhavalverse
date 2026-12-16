import { useState } from 'react';
import { Code2, Layers, Sparkles } from 'lucide-react';
import { TECH_PILLARS, type CraftCategory } from '../data/portfolioData';

const PILLAR_ICONS: Record<CraftCategory, typeof Code2> = {
  Functional: Code2,
  'UI/UX': Layers,
  Fun: Sparkles,
};

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<CraftCategory>('Functional');

  const activePillar =
    TECH_PILLARS.find((pillar) => pillar.category === selectedCategory) ?? TECH_PILLARS[0];

  return (
    <section id="tech" className="border-b border-[#E6E8F0] bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header + Category Switcher */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">Tech Stack</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141824] text-balance sm:text-4xl md:text-5xl">
              Built Around Functional, UI/UX &amp; Fun
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52586A] md:text-base">
              Organized across three complementary disciplines—from scalable Next.js and MongoDB engineering to visual
              craft and creative sandboxes.
            </p>
          </div>

          <div
            className="grid w-full grid-cols-3 items-center gap-1 rounded-full border border-[#E0E3ED] bg-[#FAF9F6] p-1 sm:inline-flex sm:w-auto sm:self-start md:self-auto"
            role="tablist"
            aria-label="Tech stack categories"
          >
            {TECH_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.category];
              const isActive = selectedCategory === pillar.category;
              return (
                <button
                  key={pillar.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(pillar.category)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold transition-colors duration-150 sm:px-4 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2348D6] text-white'
                      : 'text-[#52586A] hover:bg-white hover:text-[#141824]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {pillar.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pillar Deep Dive */}
        <div className="studio-card mt-8 rounded-2xl p-5 sm:mt-10 sm:rounded-3xl sm:p-6 md:p-8">
          <div className="border-b border-[#ECEEF5] pb-5 sm:pb-6">
            <p className="text-xs font-semibold text-[#2348D6]">
              {activePillar.category} · {activePillar.tagline}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#141824] sm:text-3xl">
              {activePillar.headline}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52586A]">
              {activePillar.description}
            </p>
          </div>

          {/* 3-Column Skill Groups */}
          <div className="mt-6 grid grid-cols-1 gap-7 sm:mt-8 md:grid-cols-3 md:gap-8">
            {activePillar.groups.map((group, index) => (
              <div key={group.label} className="flex flex-col">
                <p className="font-mono text-xs font-medium text-[#2348D6] tabular-nums">
                  0{index + 1}. {group.label}
                </p>
                <ul className="mt-3 divide-y divide-[#EFF1F7] border-t border-[#EFF1F7] sm:mt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-2.5 text-sm font-medium text-[#141824]"
                    >
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* All Three Pillars Quick Index Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 md:grid-cols-3">
          {TECH_PILLARS.map((pillar) => {
            const isSelected = pillar.category === selectedCategory;
            return (
              <button
                key={pillar.category}
                type="button"
                onClick={() => setSelectedCategory(pillar.category)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 ${
                  isSelected
                    ? 'border-[#2348D6] bg-[#EEF2FF]'
                    : 'border-[#E6E8F0] bg-[#FAF9F6] hover:border-[#2348D6]/50'
                }`}
              >
                <div>
                  <span className="text-xs font-semibold text-[#2348D6]">
                    {pillar.category} · {pillar.tagline}
                  </span>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[#141824] sm:text-xl">
                    {pillar.headline}
                  </h4>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#52586A] sm:mt-4">
                  {pillar.groups
                    .flatMap((g) => g.items)
                    .slice(0, 6)
                    .join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

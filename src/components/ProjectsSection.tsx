import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CraftCategory, ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { KineticPalettePlayground } from './KineticPalettePlayground';

type FilterValue = 'All' | CraftCategory;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All Works', value: 'All' },
  { label: 'Functional', value: 'Functional' },
  { label: 'UI/UX', value: 'UI/UX' },
  { label: 'Fun', value: 'Fun' },
];

const CATEGORY_ACCENT: Record<CraftCategory, string> = {
  Functional: 'text-[#2348D6]',
  'UI/UX': 'text-[#059669]',
  Fun: 'text-[#D97706]',
};

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleProjects =
    activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-b border-[#E6E8F0] bg-[#FAF9F6] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header + Category Filter Segmented Control */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">Selected Works</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#141824] text-balance md:text-5xl">
              Projects Across Functional, UI/UX &amp; Fun
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52586A] md:text-base">
              Full-stack Next.js and Node.js applications, crisp design systems, and interactive visual experiments.
              Click any project card to inspect screenshots or launch the live playground.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E0E3ED] bg-white p-1 shadow-xs self-start md:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2348D6] text-white'
                      : 'text-[#52586A] hover:bg-[#F1F3F9] hover:text-[#141824]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const spanClass =
              activeFilter === 'All' && project.featured ? 'lg:col-span-2' : 'lg:col-span-1';
            const totalImages = 1 + project.galleryImages.length;

            return (
              <article
                key={project.id}
                className={`studio-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2348D6]/50 ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex h-full flex-col text-left focus-visible:outline-none"
                >
                  {/* Visual Preview Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#ECEEF5] bg-[#EEF2FF]">
                    {project.interactivePlayground ? (
                      <KineticPalettePlayground compact />
                    ) : (
                      <ResilientImage
                        src={project.image}
                        alt={`${project.title} showcase`}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  {/* Card Body — Zero-Pill Unboxed Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#646B7E]">
                          <span className={`font-semibold ${CATEGORY_ACCENT[project.category]}`}>
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                          {totalImages > 1 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{totalImages} Photos</span>
                            </>
                          )}
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#7C8396] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2348D6]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141824]">
                        {project.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52586A]">
                        {project.summary}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-[#EFF1F7] pt-4 text-xs text-[#646B7E]">
                      {project.stack.slice(0, 4).join(' · ')}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

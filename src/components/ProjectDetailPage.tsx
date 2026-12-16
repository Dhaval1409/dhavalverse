import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Globe,
  Images,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { CraftCategory, ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { KineticPalettePlayground } from './KineticPalettePlayground';

interface ProjectDetailPageProps {
  project: ProjectItem;
  otherProjects: ProjectItem[];
  onBackToPortfolio: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onContactAboutProject: () => void;
}

const CATEGORY_ACCENT: Record<CraftCategory, string> = {
  Functional: 'text-[#2348D6]',
  'UI/UX': 'text-[#059669]',
  Fun: 'text-[#D97706]',
};

const CATEGORY_ICON: Record<CraftCategory, typeof Code2> = {
  Functional: Code2,
  'UI/UX': Layers,
  Fun: Sparkles,
};

export function ProjectDetailPage({
  project,
  otherProjects,
  onBackToPortfolio,
  onSelectProject,
  onContactAboutProject,
}: ProjectDetailPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project.id]);

  const allImages = [project.image, ...project.galleryImages].filter(Boolean);
  const safeIndex = activeIndex < allImages.length ? activeIndex : 0;
  const activeSrc = allImages[safeIndex] ?? project.image;
  const showPlaygroundStage = project.interactivePlayground && safeIndex === 0;
  const CategoryIcon = CATEGORY_ICON[project.category];
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % allImages.length);
  };

  return (
    <article className="min-h-[85vh] bg-[#FAF9F6]">
      {/* Editorial Top Banner */}
      <section className="relative overflow-hidden border-b border-[#E6E8F0] bg-white pt-6 pb-10 sm:pt-8 sm:pb-12">
        <div className="bg-studio-dots pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* Top Breadcrumb & Back Action */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-2 rounded-full border border-[#DCDFE9] bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Projects
            </button>

            <div className="flex items-center gap-2 text-xs text-[#646B7E]">
              <CategoryIcon className={`h-3.5 w-3.5 ${CATEGORY_ACCENT[project.category]}`} aria-hidden="true" />
              <span className={`font-semibold ${CATEGORY_ACCENT[project.category]}`}>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              {allImages.length > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{allImages.length} Visuals</span>
                </>
              )}
            </div>
          </div>

          {/* Hero Title + Primary Links */}
          <div className="mt-7 flex flex-col justify-between gap-6 lg:mt-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">
                {project.subtitle}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141824] text-balance sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#434959] sm:text-base">
                {project.summary}
              </p>
            </div>

            {/* Live Link (if exists) + GitHub Link */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center shrink-0">
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2348D6] px-6 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1B39B0] whitespace-nowrap shrink-0"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {hasGithubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    hasLiveUrl
                      ? 'border border-[#DCDFE9] bg-white text-[#141824] hover:border-[#2348D6] hover:text-[#2348D6]'
                      : 'bg-[#2348D6] text-white shadow-sm hover:bg-[#1B39B0]'
                  }`}
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Showcase Stage */}
      <section className="border-b border-[#E6E8F0] bg-[#FAF9F6] py-8 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-[#DCE0EC] bg-[#101420] shadow-[0_24px_60px_-24px_rgba(20,24,36,0.4)] sm:rounded-3xl">
            <div className="relative flex min-h-[280px] w-full items-center justify-center sm:min-h-[420px]">
              {showPlaygroundStage ? (
                <div className="w-full min-h-[380px] sm:min-h-[460px]">
                  <KineticPalettePlayground />
                </div>
              ) : (
                <div className="relative flex w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(35,72,214,0.22)_0%,rgba(16,20,32,1)_75%)] p-3 sm:p-6">
                  <ResilientImage
                    src={activeSrc}
                    alt={`${project.title} view ${safeIndex + 1}`}
                    fallbackTitle={project.title}
                    className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                  />
                </div>
              )}

              {allImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project image"
                    className="absolute top-1/2 left-3 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/90 text-[#141824] shadow-md transition-colors hover:border-[#2348D6] hover:text-[#2348D6] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project image"
                    className="absolute top-1/2 right-3 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/90 text-[#141824] shadow-md transition-colors hover:border-[#2348D6] hover:text-[#2348D6] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip if project has multiple images */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto border-t border-white/10 bg-[#151A2A] px-4 py-3 sm:px-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 shrink-0 mr-1">
                  <Images className="h-3.5 w-3.5 text-[#7AA2FF]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">
                    {safeIndex + 1}/{allImages.length}
                  </span>
                </span>
                {allImages.map((imgUrl, idx) => {
                  const isSelected = idx === safeIndex;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select image ${idx + 1} of ${allImages.length}`}
                      className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        isSelected
                          ? 'border-[#3B66FF] ring-2 ring-[#3B66FF]/40'
                          : 'border-white/15 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={imgUrl}
                        alt={`${project.title} thumbnail ${idx + 1}`}
                        fallbackTitle={`#${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2-Column Case Study Breakdown & Sticky Action Sidebar */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Details Column */}
            <div className="space-y-8 lg:col-span-8">
              {project.highlights.length > 0 && (
                <section className="studio-card rounded-2xl p-6 sm:rounded-3xl sm:p-8">
                  <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">
                    Architecture &amp; Execution
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#141824] sm:text-3xl">
                    Key Engineering &amp; Design Highlights
                  </h2>

                  <ul className="mt-6 space-y-4 border-t border-[#EFF1F7] pt-6">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#141824] sm:text-base">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#2348D6]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Full Visual Gallery Grid when multiple images exist */}
              {allImages.length > 1 && (
                <section className="studio-card rounded-2xl p-6 sm:rounded-3xl sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">
                        Project Visuals
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#141824]">
                        Gallery &amp; Screenshots
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-[#646B7E] tabular-nums">
                      {allImages.length} Images
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {allImages.map((imgUrl, idx) => {
                      const isCurrent = idx === safeIndex;
                      return (
                        <button
                          key={`grid-${imgUrl}-${idx}`}
                          type="button"
                          onClick={() => {
                            setActiveIndex(idx);
                            window.scrollTo({ top: 180, behavior: 'smooth' });
                          }}
                          className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                            isCurrent
                              ? 'border-[#2348D6] ring-2 ring-[#2348D6]/20'
                              : 'border-[#E0E3ED] hover:border-[#2348D6]/60'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF2FF]">
                            <ResilientImage
                              src={imgUrl}
                              alt={`${project.title} screenshot ${idx + 1}`}
                              fallbackTitle={`Visual ${idx + 1}`}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="flex items-center justify-between bg-white px-4 py-2.5 text-xs">
                            <span className="font-semibold text-[#141824]">
                              {idx === 0 ? 'Main Cover' : `Gallery View ${idx}`}
                            </span>
                            <span className="font-mono text-[#2348D6]">
                              {isCurrent ? 'Viewing' : 'Inspect'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sticky Specs & Links Sidebar */}
            <aside className="lg:col-span-4">
              <div className="studio-card sticky top-24 rounded-2xl p-6 sm:rounded-3xl">
                <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">
                  Project Info
                </p>

                <dl className="mt-4 divide-y divide-[#EFF1F7] border-t border-[#EFF1F7] text-sm">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#646B7E]">Discipline</dt>
                    <dd className={`font-semibold ${CATEGORY_ACCENT[project.category]}`}>{project.category}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#646B7E]">Year</dt>
                    <dd className="font-mono font-semibold text-[#141824] tabular-nums">{project.year}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#646B7E]">Visuals</dt>
                    <dd className="font-mono font-semibold text-[#141824] tabular-nums">
                      {allImages.length} {allImages.length === 1 ? 'Asset' : 'Assets'}
                    </dd>
                  </div>
                  {!hasGithubUrl && (
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-[#646B7E]">Source Code</dt>
                      <dd className="font-semibold text-[#434959]">Private Project</dd>
                    </div>
                  )}
                </dl>

                {/* Tech Stack */}
                <div className="mt-5 border-t border-[#EFF1F7] pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#646B7E] uppercase">
                    Tech Stack &amp; Tools
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#141824] font-medium">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                {/* Links */}
                <div className="mt-6 space-y-2.5 border-t border-[#EFF1F7] pt-6">
                  {hasLiveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2348D6] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0]"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      Open Live Site
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {hasGithubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition-colors ${
                        hasLiveUrl
                          ? 'border border-[#DCDFE9] bg-[#FAF9F6] text-[#141824] hover:border-[#2348D6] hover:text-[#2348D6]'
                          : 'bg-[#2348D6] text-white hover:bg-[#1B39B0]'
                      }`}
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      View GitHub Repository
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={onContactAboutProject}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DCDFE9] bg-white px-5 py-3 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
                  >
                    Discuss This Project
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* More Projects Switcher */}
      {otherProjects.length > 0 && (
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">Keep Exploring</p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#141824] sm:text-3xl">
                  More Portfolio Works
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToPortfolio}
                className="text-xs font-semibold text-[#2348D6] hover:underline"
              >
                View All Projects →
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="studio-card group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2348D6]/50"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#ECEEF5] bg-[#EEF2FF]">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#646B7E]">
                      <span className={`font-semibold ${CATEGORY_ACCENT[item.category]}`}>
                        {item.category} · <span className="font-mono text-[#646B7E]">{item.year}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#7C8396] group-hover:text-[#2348D6]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#141824] line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#52586A] line-clamp-2">{item.summary}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

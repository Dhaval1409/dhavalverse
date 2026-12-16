import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { KineticPalettePlayground } from './KineticPalettePlayground';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const allImages = [project.image, ...project.galleryImages].filter(Boolean);
  const safeIndex = activeIndex < allImages.length ? activeIndex : 0;
  const activeSrc = allImages[safeIndex] ?? project.image;
  const showPlaygroundStage = project.interactivePlayground && safeIndex === 0;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % allImages.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141824]/70 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E0E3ED] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* High-contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCDFE9] bg-white/95 text-[#141824] shadow-sm transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Media Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#ECEEF5] bg-[#141824]">
          {showPlaygroundStage ? (
            <KineticPalettePlayground />
          ) : (
            <ResilientImage
              src={activeSrc}
              alt={`${project.title} view ${safeIndex + 1}`}
              fallbackTitle={project.title}
              className="h-full w-full object-cover"
            />
          )}

          {allImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project image"
                className="absolute top-1/2 left-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCDFE9] bg-white/90 text-[#141824] shadow-sm transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project image"
                className="absolute top-1/2 right-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCDFE9] bg-white/90 text-[#141824] shadow-sm transition-colors hover:border-[#2348D6] hover:text-[#2348D6]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Multi-image Gallery Thumbnail Strip */}
        {allImages.length > 1 && (
          <div className="flex items-center gap-2.5 overflow-x-auto border-b border-[#ECEEF5] bg-[#FAF9F6] px-6 py-3">
            {allImages.map((imgUrl, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${allImages.length}`}
                  className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-[#2348D6] ring-2 ring-[#2348D6]/20'
                      : 'border-[#DCDFE9] opacity-75 hover:opacity-100'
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
            <span className="ml-auto shrink-0 font-mono text-xs text-[#646B7E] tabular-nums">
              {safeIndex + 1} / {allImages.length}
            </span>
          </div>
        )}

        {/* Case Study Content */}
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#646B7E]">
            <span className="font-semibold text-[#2348D6]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.subtitle}</span>
          </div>

          <h3 id="project-modal-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#141824] md:text-4xl">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#434959] md:text-base">{project.summary}</p>

          {/* Engineering / Design Highlights */}
          {project.highlights.length > 0 && (
            <div className="mt-6 border-t border-[#ECEEF5] pt-6">
              <h4 className="text-xs font-semibold tracking-wider text-[#646B7E] uppercase">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141824]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2348D6]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack & Action Links */}
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#ECEEF5] pt-6 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-[#52586A]">
              <span className="font-semibold text-[#141824]">Stack: </span>
              {project.stack.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCDFE9] bg-white px-5 py-2.5 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] whitespace-nowrap shrink-0"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2348D6] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0] whitespace-nowrap shrink-0"
                >
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

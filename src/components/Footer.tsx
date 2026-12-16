import type { MouseEvent } from 'react';
import { Lock } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenAdmin: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export function Footer({ onOpenAdmin, onNavigateSection }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <footer className="border-t border-[#E6E8F0] bg-white py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#646B7E] sm:flex-row sm:items-center sm:px-6">
        <p>
          © <span className="font-mono tabular-nums">{year}</span> {PROFILE.name}. Built in Mehsana, Gujarat.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-6">
          <a
            href="#projects"
            onClick={(e) => handleLinkClick(e, '#projects')}
            className="transition-colors hover:text-[#2348D6]"
          >
            Projects
          </a>
          <a
            href="#tech"
            onClick={(e) => handleLinkClick(e, '#tech')}
            className="transition-colors hover:text-[#2348D6]"
          >
            Tech Stack
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2348D6]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2348D6]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 font-semibold text-[#434959] transition-colors hover:text-[#2348D6]"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}

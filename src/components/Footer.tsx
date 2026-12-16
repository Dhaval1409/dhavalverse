import { Lock } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E6E8F0] bg-white py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#646B7E] sm:flex-row sm:items-center">
        <p>
          © <span className="font-mono tabular-nums">{year}</span> {PROFILE.name}. Built in Mehsana, Gujarat.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#projects" className="transition-colors hover:text-[#2348D6]">
            Projects
          </a>
          <a href="#tech" className="transition-colors hover:text-[#2348D6]">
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

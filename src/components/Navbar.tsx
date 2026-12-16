import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onNavigateSection?: (sectionId: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Tech Stack', href: '#tech' },
    { label: 'Resume', href: '#resume' },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E8F0] bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display text-xl font-extrabold tracking-tight text-[#141824] transition-colors hover:text-[#2348D6] sm:text-2xl whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52586A]" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative py-1 transition-colors duration-150 hover:text-[#141824] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#2348D6] after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#2348D6] px-5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1B39B0] whitespace-nowrap shrink-0"
          >
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCDFE9] bg-white text-[#141824] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#E6E8F0] bg-[#FAF9F6] px-4 py-4 sm:px-6 md:hidden">
          <nav className="flex flex-col gap-1.5 text-sm font-medium text-[#373C4B]" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-xl px-2 transition-colors hover:bg-white hover:text-[#2348D6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#2348D6] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Contact Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

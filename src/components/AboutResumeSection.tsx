import { Download, Eye, GraduationCap, Layers } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

interface AboutResumeSectionProps {
  onOpenResume: () => void;
}

export function AboutResumeSection({ onOpenResume }: AboutResumeSectionProps) {
  return (
    <>
      {/* About & Education */}
      <section id="about" className="border-b border-[#E6E8F0] bg-[#FAF9F6] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: About Narrative */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">About Me</p>
              <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#141824] text-balance md:text-5xl">
                Engineering Precision. Creative Edge.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#434959] md:text-base">
                {PROFILE.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#52586A] md:text-base">
                Whether building multi-tenant AI booking engines, designing expressive editorial layouts, or composing
                visual experiments, I bring curiosity and discipline to every release.
              </p>

              {/* Core Craft Focus */}
              <div className="mt-10 border-t border-[#E6E8F0] pt-8">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#52586A] uppercase">
                  <Layers className="h-4 w-4 text-[#2348D6]" aria-hidden="true" />
                  <span>What I Build</span>
                </div>
                <div className="mt-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#141824]">Functional Full-Stack Systems</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#52586A]">
                      REST APIs, JWT authentication, MongoDB/SQL schemas, and AI workflow automation with Next.js and
                      Node.js.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#141824]">UI/UX &amp; Visual Play</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#52586A]">
                      Responsive Bento grids, crisp typographic hierarchy, and interactive graphic design
                      experiments.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Academic Timeline */}
            <div className="lg:col-span-7">
              <div className="studio-card rounded-3xl p-6 md:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#52586A] uppercase">
                  <GraduationCap className="h-4 w-4 text-[#2348D6]" aria-hidden="true" />
                  <span>Education Record</span>
                </div>

                <div className="mt-6 divide-y divide-[#EFF1F7] border-t border-[#EFF1F7]">
                  {EDUCATION.map((item) => (
                    <div
                      key={`${item.institution}-${item.degree}`}
                      className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-start"
                    >
                      <div className="max-w-md">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#141824]">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#434959]">{item.degree}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#646B7E]">{item.note}</p>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <span className="font-mono text-2xl font-semibold text-[#141824] tabular-nums">
                          {item.scoreValue}
                        </span>
                        <p className="text-xs font-semibold text-[#2348D6]">{item.scoreLabel}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Resume Strip */}
      <section id="resume" className="border-b border-[#E6E8F0] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col justify-between gap-8 rounded-3xl bg-[#2348D6] p-8 text-white shadow-[0_20px_50px_-24px_rgba(35,72,214,0.55)] md:flex-row md:items-center md:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#DCE4FF] uppercase">Curriculum Vitae</p>
              <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                Ready to Review My Full Resume?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E4EBFF]">
                Preview the single-page PDF directly in the browser or download a copy covering Aria AI Employee,
                Portfolio CMS, education, and full-stack skills.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#1C3BB6] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#141824] whitespace-nowrap shrink-0"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview PDF
              </button>

              <a
                href={PROFILE.resumePdf}
                download="Dhaval_Bodar_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#141824] transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#2348D6]" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

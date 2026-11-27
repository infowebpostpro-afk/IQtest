import React from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, CheckCircle2, ClipboardList, Compass } from 'lucide-react';

/**
 * Premium educational SaaS hero for the /how-to-test-your-iq guide,
 * featuring subtle motion-safe animations and a custom WebP illustration.
 */
export const HowToTestHero: React.FC = () => {
  return (
    <section className="relative pt-4 pb-8 sm:pt-8 sm:pb-12 no-print">
      {/* Subtle animated geometric rings (respects prefers-reduced-motion via Tailwind motion-safe) */}
      <svg
        viewBox="0 0 600 400"
        className="hidden lg:block absolute -top-8 right-0 w-[520px] h-[360px] pointer-events-none -z-10 opacity-70"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="360" cy="190" r="175" stroke="#2453FF" strokeOpacity="0.08" strokeWidth="1.2" />
        <circle
          cx="360"
          cy="190"
          r="125"
          stroke="#2453FF"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Core Hero Copy & Actions */}
        <div className="lg:col-span-6 flex flex-col items-start text-left motion-safe:animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold tracking-wider uppercase bg-[#EEF2FF] text-[#2453FF] border border-[#E0E7FF] mb-4 shadow-2xs">
            <ClipboardList className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>IQ TESTING GUIDE</span>
          </div>

          <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] font-black tracking-tight text-[#07152F] leading-[1.1] mb-4">
            How to Test Your IQ
          </h1>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mb-6">
            You can test your IQ by taking an online reasoning practice test or arranging a standardized intelligence assessment with a qualified professional. The right option depends on whether you want to explore cognitive puzzles, practise for an assessment, or obtain a formally interpreted IQ result.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
            <Link
              href="/"
              className="cta-glow inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#2453FF] to-[#3B66FF] hover:from-[#1B40DF] hover:to-[#2B54E6] transition-all shadow-lg shadow-blue-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] focus-visible:ring-offset-2"
            >
              <span>Try Free IQ Test</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </Link>

            <Link
              href="/iq-score-chart"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-[#07152F] bg-white border border-[#E2EAF7] hover:bg-[#F2F7FF] hover:border-[#D0DEF2] transition-all shadow-[0_2px_8px_rgba(7,21,47,0.03)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] focus-visible:ring-offset-2"
            >
              <BarChart3 className="w-4 h-4 stroke-[2.5] text-[#2453FF]" aria-hidden="true" />
              <span>Explore IQ Scores</span>
            </Link>
          </div>
        </div>

        {/* Right Column: WebP Topic Illustration + Guide Quick-Jump */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-3xl border border-[#E2EAF7] p-4 sm:p-5 shadow-[0_14px_36px_-8px_rgba(7,21,47,0.07)] space-y-4">
            {/* WebP Hero Illustration */}
            <div className="relative rounded-2xl overflow-hidden bg-[#F7FAFF] border border-[#E6EEF9]">
              <img
                src="/images/how-to-test-iq-hero.webp"
                alt="Stylized illustration of cognitive assessment tools including pattern matrices, reasoning puzzles, and standardized testing elements"
                width={1280}
                height={720}
                className="w-full h-auto max-h-[220px] object-cover motion-safe:transition-transform motion-safe:duration-500 hover:scale-[1.02]"
              />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-xs border border-[#DCE7FA] text-[11px] font-bold text-[#07152F] shadow-2xs">
                3 Testing Methods
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-0.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                  <ClipboardList className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2453FF]">
                    Complete Guide
                  </p>
                  <p className="text-sm font-bold text-[#07152F]">
                    Online, Home &amp; Official Testing
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FBFF] border border-[#E2EAF7] font-bold text-[#07152F]">
                  13 Sections
                </span>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-[#F8FBFF] border border-[#E2EAF7] font-bold text-[#07152F]">
                  12 FAQs
                </span>
              </div>
            </div>

            <nav aria-label="Guide Quick Jump" className="pt-1 border-t border-[#EDF2FA]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2 mt-2 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#2453FF]" aria-hidden="true" />
                <span>Inside This Guide</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Testing Methods', href: '#three-ways-to-test-your-iq' },
                  { label: 'Online Guide', href: '#how-to-test-your-iq-online-step-by-step' },
                  { label: 'Official Tests', href: '#how-to-get-an-official-iq-test' },
                  { label: 'Credibility', href: '#how-to-know-whether-an-iq-test-is-credible' },
                  { label: 'Results', href: '#how-to-understand-your-iq-test-results' },
                  { label: '12 FAQs', href: '#frequently-asked-questions-about-iq-testing' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F2F7FF] hover:bg-[#E4EEFF] text-xs font-semibold text-[#1E3A8A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#2453FF]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};


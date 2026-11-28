import React from 'react';

export const Introduction: React.FC = () => {
  return (
    <section
      id="introduction"
      className="relative py-28 sm:py-36 border-b border-white/[0.07] bg-[#06070a] overflow-hidden"
    >
      <div className="absolute inset-0 bg-film-grain pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-violet-500/[0.06] blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Asymmetrical Left Column: Framed Editorial Marker & Abstract Geometry */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-blue-400">
                  01 / Philosophy
                </span>
              </div>

              <div className="p-6 border-l border-white/15 bg-gradient-to-r from-white/[0.02] to-transparent">
                <p className="font-editorial italic text-xl sm:text-2xl text-[#d4d8e2] leading-snug">
                  "Art meets intelligent technology."
                </p>
              </div>
            </div>

            {/* Delicate Generative SVG Linework */}
            <div className="hidden lg:block mt-14 w-48 h-28 opacity-55">
              <svg viewBox="0 0 200 110" fill="none" className="w-full h-full">
                <circle cx="55" cy="55" r="42" stroke="rgba(244, 240, 232, 0.2)" strokeWidth="1" />
                <circle cx="105" cy="55" r="42" stroke="rgba(96, 165, 250, 0.35)" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="155" cy="55" r="18" stroke="rgba(167, 139, 250, 0.45)" strokeWidth="1" />
                <line x1="5" y1="55" x2="195" y2="55" stroke="rgba(244, 240, 232, 0.12)" strokeWidth="0.8" />
              </svg>
            </div>
          </div>

          {/* Right Column: Expressive Typographic Composition */}
          <div className="lg:col-span-8">
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#f4f0e8] leading-[1.08] tracking-tight mb-10">
              Where creative{' '}
              <span className="font-editorial italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-[#f4f0e8] to-violet-300">
                imagination
              </span>{' '}
              meets intelligent execution.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 pt-8 border-t border-white/[0.09]">
              <div className="sm:col-span-8">
                <p className="text-base sm:text-xl text-[#b8bec9] font-light leading-relaxed">
                  CerebroSwift brings together creative production and business automation to help ambitious businesses grow and operate more effectively.
                </p>
              </div>
              <div className="sm:col-span-4 flex sm:justify-end items-start">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7c8391] leading-relaxed">
                  Creative Studio
                  <br />+ Automation Studio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

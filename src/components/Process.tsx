import React, { useState } from 'react';

export const Process: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      num: '01',
      title: 'Understand',
      desc: 'Understand the business, audience and objectives.',
    },
    {
      num: '02',
      title: 'Create',
      desc: 'Design and develop the appropriate creative or technical solution.',
    },
    {
      num: '03',
      title: 'Launch',
      desc: 'Launch, refine and support the result.',
    },
  ];

  return (
    <section id="process" className="relative py-28 sm:py-36 border-b border-white/[0.07] bg-[#040507] overflow-hidden">
      <div className="absolute inset-0 bg-film-grain pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-6 h-[1px] bg-blue-400/70" />
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#9ca3af]">
                How We Work
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#f4f0e8] tracking-tight leading-[1.06]">
              Understand <span className="text-blue-400 font-light">→</span> Create{' '}
              <span className="text-violet-400 font-light">→</span> Launch
            </h2>
          </div>

          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#7c8391]">
            Three deliberate stages
          </p>
        </div>

        {/* Minimal Interactive Progression */}
        <div className="relative">
          {/* Desktop Progression Hairline */}
          <div className="hidden md:block absolute top-[21px] left-0 right-0 h-[1px] bg-white/[0.09]">
            <div
              className="h-full bg-gradient-to-r from-blue-400 via-violet-400 to-[#f4f0e8] transition-all duration-500 ease-out"
              style={{ width: `${((activeStage + 1) / stages.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              const isPassed = idx <= activeStage;

              return (
                <div
                  key={stage.num}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className="group relative cursor-pointer"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div
                      className={`relative z-10 w-11 h-11 rounded-full border flex items-center justify-center font-mono text-xs transition-all duration-300 ${
                        isActive
                          ? 'bg-[#f4f0e8] text-[#040507] border-[#f4f0e8] shadow-[0_0_24px_rgba(244,240,232,0.2)]'
                          : isPassed
                          ? 'bg-[#0b0d12] text-blue-300 border-blue-400/60'
                          : 'bg-[#040507] text-[#7c8391] border-white/15 group-hover:border-white/40'
                      }`}
                    >
                      {stage.num}
                    </div>
                    <div className="md:hidden flex-1 h-[1px] bg-white/[0.09]" />
                  </div>

                  <h3
                    className={`font-heading text-2xl sm:text-3xl font-bold mb-3 transition-colors duration-300 ${
                      isActive ? 'text-[#f4f0e8]' : 'text-[#b8bec9] group-hover:text-[#f4f0e8]'
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p className="text-[#9ca3af] text-sm sm:text-base font-light leading-relaxed max-w-xs">
                    {stage.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

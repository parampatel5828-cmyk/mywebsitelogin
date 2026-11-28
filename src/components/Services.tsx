import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceType: 'Creative Studio' | 'Automation Studio') => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const creativeServices = [
    {
      num: '01',
      title: '3D CGI Advertising',
      desc: 'Visually striking CGI campaigns that help brands capture attention.',
    },
    {
      num: '02',
      title: 'AI-Powered Commercials',
      desc: 'Creative video advertisements combining storytelling and AI-assisted production.',
    },
    {
      num: '03',
      title: 'Product Visualization',
      desc: 'High-quality digital visualizations that present products with impact.',
    },
    {
      num: '04',
      title: 'Creative Content Production',
      desc: 'Original visual content designed for modern digital platforms.',
    },
  ];

  const automationServices = [
    {
      num: '01',
      title: 'Lead Generation Automation',
      desc: 'Systems that discover, organize and qualify potential customers.',
    },
    {
      num: '02',
      title: 'AI Voice Agents',
      desc: 'Intelligent voice assistants for handling inbound enquiries, qualifying prospects and booking appointments.',
    },
    {
      num: '03',
      title: 'CRM Setup & Workflows',
      desc: 'Organized CRM systems and automated workflows for better business operations.',
    },
    {
      num: '04',
      title: 'Cold Outreach Systems',
      desc: 'Structured outbound systems for prospecting, communication and follow-ups.',
    },
    {
      num: '05',
      title: 'Content Automation',
      desc: 'Streamlined systems for planning and producing business content.',
    },
    {
      num: '06',
      title: 'Website Design & Development',
      desc: 'Beautiful, responsive websites designed around business goals and customer enquiries.',
    },
  ];

  return (
    <section id="services" className="relative border-b border-white/[0.07] overflow-hidden">
      <div className="absolute inset-0 bg-film-grain pointer-events-none" />

      {/* ================================================================ */}
      {/* STUDIO 01 — CREATIVE STUDIO (Fluid, Expressive, Cinematic)       */}
      {/* ================================================================ */}
      <div
        id="creative-studio"
        className="relative py-28 sm:py-36 border-b border-white/[0.07] bg-gradient-to-b from-[#040507] via-[#090910] to-[#040507] overflow-hidden"
      >
        {/* Soft Lavender & Warm Ivory Atmospheric Lighting */}
        <div className="absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full bg-violet-500/[0.08] blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-[5%] w-[380px] h-[380px] rounded-full bg-[#f4f0e8]/[0.03] blur-[130px] pointer-events-none" />

        {/* Expressive Flowing Ribbon SVG Artwork */}
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 440 C 260 220, 520 520, 880 260 S 1160 120, 1320 200"
            stroke="url(#creative-ribbon)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="creative-ribbon" x1="0" y1="0" x2="1200" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0" />
              <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f4f0e8" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left Expressive Editorial Header */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="w-6 h-[1px] bg-violet-400/70" />
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-violet-300">
                  Division 01
                </span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#f4f0e8] leading-[1.02] tracking-tight mb-6">
                CREATIVE{' '}
                <span className="font-editorial italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#f4f0e8] via-violet-300 to-blue-300">
                  Studio
                </span>
              </h2>

              <p className="text-[#b8bec9] text-base sm:text-lg font-light leading-relaxed mb-10 max-w-md">
                We transform ideas, products and brands into visually compelling creative experiences.
              </p>

              <button
                onClick={() => onSelectService('Creative Studio')}
                className="group inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#f4f0e8] hover:text-violet-300 transition-colors cursor-pointer pb-1.5 border-b border-white/20 hover:border-violet-400"
              >
                <span>Enquire About Creative Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Right Asymmetrical Editorial Service Rows */}
            <div className="lg:col-span-7 border-t border-white/[0.1]">
              {creativeServices.map((service) => (
                <div
                  key={service.num}
                  className="group py-9 sm:py-11 border-b border-white/[0.1] hover:border-violet-400/45 transition-colors duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-12">
                    <span className="text-xs font-mono text-[#7c8391] group-hover:text-violet-300 transition-colors shrink-0">
                      {service.num}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#f4f0e8] group-hover:translate-x-2 transition-transform duration-300 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-[#9ca3af] text-sm sm:text-base font-light leading-relaxed max-w-xl">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* STUDIO 02 — AUTOMATION STUDIO (Precise, Interconnected, Arch.)   */}
      {/* ================================================================ */}
      <div
        id="automation-studio"
        className="relative py-28 sm:py-36 bg-[#05070b] overflow-hidden"
      >
        <div className="absolute inset-0 bg-fine-grid opacity-55 pointer-events-none" />
        {/* Electric Blue & Cool-White Architectural Glow */}
        <div className="absolute top-0 left-[15%] w-[520px] h-[520px] rounded-full bg-blue-500/[0.08] blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          {/* Top Asymmetrical Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="w-6 h-[1px] bg-blue-400/70" />
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-blue-400">
                  Division 02
                </span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#f4f0e8] leading-[1.02] tracking-tight">
                AUTOMATION{' '}
                <span className="font-editorial italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-[#f4f0e8] to-[#9ca3af]">
                  Studio
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
              <p className="text-[#b8bec9] text-base sm:text-lg font-light leading-relaxed lg:text-right max-w-md">
                We build intelligent systems that simplify operations, improve workflows and create new growth opportunities.
              </p>

              <button
                onClick={() => onSelectService('Automation Studio')}
                className="group inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#f4f0e8] hover:text-blue-300 transition-colors cursor-pointer pb-1.5 border-b border-white/20 hover:border-blue-400"
              >
                <span>Enquire About Automation Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Staggered Two-Column Architectural Matrix (Not Generic Rounded Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/[0.1]">
            {automationServices.map((service) => (
              <div
                key={service.num}
                className="group relative py-9 sm:py-11 px-2 sm:px-8 border-b border-white/[0.1] md:odd:border-r md:odd:border-white/[0.1] hover:bg-blue-500/[0.03] transition-colors duration-300"
              >
                {/* Fine animated top highlight */}
                <span className="absolute top-0 left-0 w-0 h-[1px] bg-gradient-to-r from-blue-400 to-transparent transition-all duration-500 group-hover:w-full" />

                <div className="flex items-start justify-between gap-6 mb-5">
                  <span className="text-xs font-mono tracking-[0.2em] text-blue-400">
                    {service.num}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-blue-400 transition-colors mt-1.5" />
                </div>

                <h3 className="font-heading text-2xl sm:text-[1.7rem] font-bold text-[#f4f0e8] group-hover:text-blue-200 transition-colors mb-3">
                  {service.title}
                </h3>

                <p className="text-[#9ca3af] text-sm sm:text-base font-light leading-relaxed max-w-md">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

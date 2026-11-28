import React, { Suspense, lazy } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

const ArtisticUniverse = lazy(() =>
  import('./ArtisticUniverse').then((mod) => ({ default: mod.ArtisticUniverse }))
);

interface HeroProps {
  onExploreServices: () => void;
  onStartConversation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onStartConversation }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end pb-16 sm:pb-24 pt-36 overflow-hidden border-b border-white/[0.07]"
    >
      {/* Layered Visual Universe: Architectural Grid + Film Grain + WebGL Sculptural Form + Translucent SVG Ribbons */}
      <div className="absolute inset-0 bg-fine-grid opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-film-grain pointer-events-none z-[2]" />
      <Suspense fallback={null}>
        <ArtisticUniverse />
      </Suspense>

      {/* Layered Translucent SVG Ribbons */}
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-35 z-[1]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ribbon-1" x1="0" y1="200" x2="1440" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="45%" stopColor="#60a5fa" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#a78bfa" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#040507" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-100 540 C 280 340, 560 660, 980 410 S 1340 240, 1540 320"
          stroke="url(#ribbon-1)"
          strokeWidth="1.2"
          className="animate-ribbon"
        />
        <path
          d="M-60 620 C 320 440, 620 710, 1020 480 S 1380 330, 1540 390"
          stroke="rgba(244, 240, 232, 0.12)"
          strokeWidth="0.8"
        />
      </svg>

      {/* Editorial Foreground */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="max-w-4xl">
          {/* Positioning Label */}
          <div className="animate-fade-up inline-flex items-center gap-3 mb-7">
            <span className="w-8 h-[1px] bg-gradient-to-r from-blue-400 to-violet-400" />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.24em] text-[#b8bec9]">
              Creative intelligence. Smarter business.
            </span>
          </div>

          {/* Dominant Expressive Headline */}
          <h1 className="animate-fade-up-1 font-heading text-4xl sm:text-6xl md:text-7xl xl:text-[5.5rem] font-extrabold text-[#f4f0e8] leading-[1.01] tracking-tight mb-8">
            CREATIVITY THAT
            <br />
            <span className="text-chrome">MOVES BUSINESS</span>
            <br />
            FORWARD.
          </h1>

          {/* Asymmetrical Supporting Copy & Actions */}
          <div className="animate-fade-up-2 grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-4">
            <p className="md:col-span-7 text-base sm:text-lg text-[#b8bec9] font-light leading-relaxed max-w-xl">
              We help ambitious businesses stand out through exceptional creative production and operate smarter with intelligent automation.
            </p>

            <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3.5">
              <button
                onClick={onExploreServices}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#f4f0e8] text-[#040507] text-xs font-mono font-semibold uppercase tracking-[0.14em] hover:bg-blue-400 transition-all duration-300 cursor-pointer shadow-[0_0_30px_rgba(244,240,232,0.14)]"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onStartConversation}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/20 bg-[#0b0d12]/60 text-[#f4f0e8] text-xs font-mono uppercase tracking-[0.14em] hover:border-violet-400/60 hover:bg-violet-500/10 transition-all duration-300 backdrop-blur-md cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 text-blue-400 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

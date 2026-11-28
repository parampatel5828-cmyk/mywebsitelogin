import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'emblem' | 'monochrome';
  theme?: 'dark' | 'light';
  animated?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'primary',
  theme = 'dark',
  animated = false,
}) => {
  const iconDim = size === 'sm' ? 28 : size === 'lg' ? 42 : 34;
  const wordSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl';

  const primaryTextColor = theme === 'light' ? 'text-[#050608]' : 'text-[#f4f0e8]';
  const secondaryTextColor =
    variant === 'monochrome'
      ? theme === 'light'
        ? 'text-[#050608]/70'
        : 'text-[#f4f0e8]/75'
      : 'text-transparent bg-clip-text bg-gradient-to-r from-[#d4d8e2] via-[#60a5fa] to-[#a78bfa]';

  const strokePrimary =
    variant === 'monochrome'
      ? theme === 'light'
        ? '#050608'
        : '#f4f0e8'
      : 'url(#cs-emblem-arc-1)';

  const strokeSecondary =
    variant === 'monochrome'
      ? theme === 'light'
        ? '#050608'
        : '#f4f0e8'
      : 'url(#cs-emblem-arc-2)';

  const strokeInner =
    variant === 'monochrome'
      ? theme === 'light'
        ? 'rgba(5,6,8,0.65)'
        : 'rgba(244,240,232,0.75)'
      : '#f4f0e8';

  const nodeFill = theme === 'light' ? '#050608' : '#f4f0e8';

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Custom Abstract Sculptural Emblem: Fluid Motion + Geometric Precision */}
      <div
        className="relative flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-105"
        style={{ width: iconDim, height: iconDim }}
      >
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="cs-emblem-arc-1" x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#f4f0e8" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="cs-emblem-arc-2" x1="38" y1="38" x2="6" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#f4f0e8" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Outer Precision Arc (Upper Right Sweep) */}
          <path
            d="M22 5.5C31.1 5.5 38.5 12.9 38.5 22C38.5 27.6 35.7 32.6 31.3 35.6"
            stroke={strokePrimary}
            strokeWidth="1.7"
            strokeLinecap="round"
            className={animated ? 'animate-emblem-draw' : ''}
          />

          {/* Outer Precision Arc (Lower Left Sweep) */}
          <path
            d="M22 38.5C12.9 38.5 5.5 31.1 5.5 22C5.5 16.4 8.3 11.4 12.7 8.4"
            stroke={strokeSecondary}
            strokeWidth="1.7"
            strokeLinecap="round"
            className={animated ? 'animate-emblem-draw' : ''}
          />

          {/* Organic Inner Fluid Ribbon (Interconnected Motion) */}
          <path
            d="M14.5 22C14.5 16.8 18.7 13 23.8 13C27.5 13 30.2 15.6 30.2 19.2C30.2 24.4 25.4 31 20.2 31C16.6 31 14.5 28.4 14.5 24.8"
            stroke={strokeInner}
            strokeWidth="1.45"
            strokeLinecap="round"
            className={animated ? 'animate-emblem-draw-delay' : ''}
          />

          {/* Optical Focal Node */}
          <circle cx="22" cy="22" r="2.3" fill={nodeFill} />
        </svg>
      </div>

      {/* Custom Wordmark */}
      {variant !== 'emblem' && (
        <span
          className={`font-heading tracking-[-0.03em] font-bold leading-none flex items-baseline ${wordSize} ${
            animated ? 'animate-wordmark' : ''
          }`}
        >
          <span className={primaryTextColor}>Cerebro</span>
          <span className={`font-editorial italic font-semibold tracking-normal ml-[1px] text-[1.12em] ${secondaryTextColor}`}>
            Swift
          </span>
        </span>
      )}
    </div>
  );
};

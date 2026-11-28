import React, { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: (serviceType?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Introduction', hash: '#introduction' },
    { label: 'Creative Studio', hash: '#creative-studio' },
    { label: 'Automation Studio', hash: '#automation-studio' },
    { label: 'Process', hash: '#process' },
    { label: 'Contact', hash: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3.5 bg-[#040507]/82 backdrop-blur-xl border-b border-white/[0.07]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="group cursor-pointer"
              aria-label="CerebroSwift Home"
            >
              <BrandLogo size="md" animated />
            </a>

            <div className="hidden lg:flex items-center gap-8">
              <nav className="flex items-center gap-7" aria-label="Primary Navigation">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleLinkClick(link.hash)}
                    className="relative text-[11px] font-mono uppercase tracking-[0.16em] text-[#9ca3af] hover:text-[#f4f0e8] transition-colors py-1 cursor-pointer group"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-blue-400 to-violet-400 transition-all duration-300 group-hover:w-full" />
                  </button>
                ))}
              </nav>

              <button
                onClick={() => {
                  if (onOpenContact) onOpenContact('Both');
                  handleLinkClick('#contact');
                }}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#f4f0e8]/20 bg-[#f4f0e8]/[0.04] text-[#f4f0e8] text-[11px] font-mono uppercase tracking-[0.15em] hover:bg-[#f4f0e8] hover:text-[#040507] transition-all duration-300 cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#f4f0e8] hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#040507]/95 backdrop-blur-2xl"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`relative z-10 h-full flex flex-col justify-between p-7 pt-28 transition-transform duration-300 ${
            mobileMenuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="flex flex-col gap-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6b7280]">
              Navigation
            </span>
            {navLinks.map((link, idx) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.hash)}
                className="text-left font-heading text-2xl sm:text-3xl font-bold text-[#f4f0e8] hover:text-blue-400 transition-colors flex items-baseline justify-between border-b border-white/[0.07] pb-3.5 cursor-pointer"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-[#6b7280]">0{idx + 1}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact('Both');
                handleLinkClick('#contact');
              }}
              className="w-full py-4 rounded-full bg-[#f4f0e8] text-[#040507] font-mono font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-between text-xs font-mono text-[#9ca3af] pt-2">
              <a href="mailto:aureon002@gmail.com">aureon002@gmail.com</a>
              <a href="tel:+918849072388">+91 8849072388</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

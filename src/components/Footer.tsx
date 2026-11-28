import React from 'react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (hash: string) => {
    if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#040507] text-[#9ca3af] py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/[0.08]">
          {/* Brand Emblem, Wordmark & Statement */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-block mb-5 group cursor-pointer"
            >
              <BrandLogo size="md" />
            </a>
            <p className="text-sm text-[#b8bec9] font-light max-w-sm leading-relaxed">
              Creative intelligence. Smarter business. Art meets intelligent technology.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#f4f0e8] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs font-mono">
              {[
                { label: 'Introduction', hash: '#introduction' },
                { label: 'Creative Studio', hash: '#creative-studio' },
                { label: 'Automation Studio', hash: '#automation-studio' },
                { label: 'How We Work', hash: '#process' },
                { label: 'Contact', hash: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.hash)}
                    className="hover:text-[#f4f0e8] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#f4f0e8] mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-xs font-mono">
              <li>
                <a href="mailto:aureon002@gmail.com" className="hover:text-[#f4f0e8] transition-colors">
                  aureon002@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+918849072388" className="hover:text-[#f4f0e8] transition-colors">
                  +91 8849072388
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918849072388"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#6b7280]">
          <span>© {currentYear} CerebroSwift. All rights reserved.</span>
          <button
            onClick={() => scrollToSection('#home')}
            className="hover:text-[#f4f0e8] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

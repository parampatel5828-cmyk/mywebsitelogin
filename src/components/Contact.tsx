import React, { useState, useEffect } from 'react';
import { Mail, Phone, MessageSquare, ArrowUpRight, AlertCircle, Info, Copy, Check } from 'lucide-react';

interface ContactProps {
  initialService?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialService = 'Both' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    interestedIn: initialService,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [actionHint, setActionHint] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, interestedIn: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please tell us briefly about your enquiry.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildFormattedEnquiry = () => {
    return [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Business name: ${formData.businessName || 'Not provided'}`,
      `Interested in: ${formData.interestedIn}`,
      '',
      'Message:',
      formData.message,
    ].join('\n');
  };

  const handleOpenEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = `CerebroSwift Enquiry — ${formData.interestedIn}${formData.businessName ? ` (${formData.businessName})` : ''}`;
    const mailtoUrl = `mailto:aureon002@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildFormattedEnquiry())}`;
    setActionHint('Opening your email client addressed to aureon002@gmail.com.');
    window.location.href = mailtoUrl;
  };

  const handleOpenWhatsApp = () => {
    if (!validate()) return;
    const waUrl = `https://wa.me/918849072388?text=${encodeURIComponent(buildFormattedEnquiry())}`;
    setActionHint('Opening WhatsApp with your formatted enquiry.');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = () => {
    if (!validate()) return;
    navigator.clipboard.writeText(buildFormattedEnquiry());
    setCopied(true);
    setActionHint('Enquiry text copied to clipboard for sending via email or WhatsApp.');
    setTimeout(() => setCopied(false), 2000);
  };

  const serviceOptions = ['Creative Studio', 'Automation Studio', 'Both', 'Other'];

  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 border-b border-white/[0.07] bg-[#06070a] overflow-hidden"
    >
      <div className="absolute inset-0 bg-film-grain pointer-events-none" />
      <div className="absolute bottom-0 right-[15%] w-[460px] h-[460px] rounded-full bg-blue-500/[0.07] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Heading, Supporting Text & Direct Methods */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-blue-400/70" />
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#9ca3af]">
                Contact
              </span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#f4f0e8] leading-[1.05] tracking-tight mb-6">
              Have something{' '}
              <span className="font-editorial italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#f4f0e8] via-blue-300 to-violet-300">
                ambitious
              </span>{' '}
              in mind?
            </h2>

            <p className="text-[#b8bec9] text-base sm:text-lg font-light leading-relaxed mb-12">
              Let's create something meaningful and build something that moves your business forward.
            </p>

            {/* Clear Functional Contact Methods */}
            <div className="border-t border-white/[0.09]">
              <a
                href="mailto:aureon002@gmail.com"
                className="group flex items-center justify-between py-5 border-b border-white/[0.09] hover:border-blue-400/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7c8391]">
                      Email
                    </div>
                    <div className="text-sm sm:text-base font-mono text-[#f4f0e8] group-hover:text-blue-300 transition-colors">
                      aureon002@gmail.com
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7c8391] group-hover:text-blue-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="tel:+918849072388"
                className="group flex items-center justify-between py-5 border-b border-white/[0.09] hover:border-blue-400/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7c8391]">
                      Phone
                    </div>
                    <div className="text-sm sm:text-base font-mono text-[#f4f0e8] group-hover:text-blue-300 transition-colors">
                      +91 8849072388
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7c8391] group-hover:text-blue-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://wa.me/918849072388"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-white/[0.09] hover:border-blue-400/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7c8391]">
                      WhatsApp
                    </div>
                    <div className="text-sm sm:text-base font-mono text-[#f4f0e8] group-hover:text-blue-300 transition-colors">
                      https://wa.me/918849072388
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7c8391] group-hover:text-blue-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Honest Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleOpenEmail}
              noValidate
              className="p-7 sm:p-10 border border-white/[0.1] bg-[#090b10]/90 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="enquiry-name" className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#9ca3af] mb-2">
                    Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="Your name"
                    className={`w-full px-4 py-3.5 bg-[#040507] border text-[#f4f0e8] text-sm placeholder:text-[#4b5260] focus:outline-none transition-colors ${
                      errors.name ? 'border-red-500/70' : 'border-white/12 focus:border-blue-400/70'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-mono text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-email" className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#9ca3af] mb-2">
                    Email <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="you@company.com"
                    className={`w-full px-4 py-3.5 bg-[#040507] border text-[#f4f0e8] text-sm placeholder:text-[#4b5260] focus:outline-none transition-colors ${
                      errors.email ? 'border-red-500/70' : 'border-white/12 focus:border-blue-400/70'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-mono text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-business" className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#9ca3af] mb-2">
                  Business name
                </label>
                <input
                  id="enquiry-business"
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="Your company or brand"
                  className="w-full px-4 py-3.5 bg-[#040507] border border-white/12 focus:border-blue-400/70 text-[#f4f0e8] text-sm placeholder:text-[#4b5260] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#9ca3af] mb-3">
                  Interested in
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {serviceOptions.map((option) => {
                    const active = formData.interestedIn === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFormData({ ...formData, interestedIn: option })}
                        className={`py-2.5 px-3 text-xs font-mono transition-all cursor-pointer border text-center ${
                          active
                            ? 'bg-blue-500/15 border-blue-400/70 text-[#f4f0e8]'
                            : 'bg-[#040507] border-white/12 text-[#9ca3af] hover:border-white/30 hover:text-[#f4f0e8]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#9ca3af] mb-2">
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Tell us about what you're looking to create or automate..."
                  className={`w-full px-4 py-3.5 bg-[#040507] border text-[#f4f0e8] text-sm placeholder:text-[#4b5260] focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-red-500/70' : 'border-white/12 focus:border-blue-400/70'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-mono text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest Notice: Direct Email / WhatsApp Dispatch (No Fake Backend Submission) */}
              <div className="p-3.5 bg-white/[0.02] border border-white/[0.08] flex items-start gap-2.5 text-xs font-mono text-[#9ca3af]">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Automated server submission is not connected yet. Use the options below to send your formatted enquiry directly via Email or WhatsApp.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#f4f0e8] text-[#040507] font-mono font-semibold text-xs uppercase tracking-[0.14em] hover:bg-blue-400 transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border border-white/20 bg-white/[0.03] text-[#f4f0e8] font-mono font-semibold text-xs uppercase tracking-[0.14em] hover:border-blue-400/60 hover:bg-blue-500/10 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-white/12 bg-[#040507] text-[#9ca3af] hover:text-[#f4f0e8] hover:border-white/30 font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  title="Copy formatted enquiry"
                >
                  {copied ? <Check className="w-4 h-4 text-blue-400" /> : <Copy className="w-4 h-4" />}
                  <span className="sm:hidden">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {actionHint && (
                <p className="text-xs font-mono text-blue-300 pt-1">
                  {actionHint}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

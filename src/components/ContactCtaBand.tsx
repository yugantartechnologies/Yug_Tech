import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppLink } from '../lib/api';
import { Reveal } from './Reveal';

export const ContactCtaBand: React.FC = () => {
  const { data } = useSite();
  const cta = data?.settings?.cta;
  const contact = data?.settings?.contact;
  const waLink = buildWhatsAppLink(contact?.whatsappNumber || '919054372690', contact?.whatsappMessage);

  return (
    <section className="relative bg-gradient-to-br from-[#032249] via-[#042A5B] to-[#0679CE] text-white py-16 sm:py-24 md:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 w-[460px] h-[460px] rounded-full bg-[#F29619]/20 blur-[120px]"
      />
      <div className="site-container relative z-10 text-center">
        <Reveal>
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white mb-6 sm:mb-7 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F29619]" />
              Start the conversation
            </span>
            <h2 className="font-display text-[clamp(1.9rem,5.6vw,4.6rem)] font-semibold tracking-[-0.04em] leading-[1.06] sm:leading-[1.02] text-white">
              {cta?.headline || 'Ready to Take Your Business Forward?'}
            </h2>
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-white/80 max-w-xl leading-relaxed">
              {cta?.subtitle || "Let's discuss your next digital, creative or technology project."}
            </p>
            <div className="mt-8 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <Link
                to={cta?.primaryLink || '/contact'}
                className="yt-btn-shine group inline-flex w-full sm:w-auto sm:min-w-[185px] items-center justify-center gap-2 rounded-full bg-[#F29619] text-[#02162E] px-7 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 hover:bg-white hover:text-[#032249] hover:-translate-y-0.5 shadow-lg"
              >
                {cta?.primaryLabel || 'Contact Us'}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              </Link>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full sm:w-auto sm:min-w-[185px] items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 text-white px-7 py-3.5 text-sm font-semibold tracking-wide backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#032249] hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                {cta?.secondaryLabel || 'WhatsApp Us'}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

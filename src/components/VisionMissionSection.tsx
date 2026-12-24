import React from 'react';
import { Compass, Target, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Reveal } from './Reveal';

const VISION_PILLARS = [
  'Long-term digital and technology partner for growing organizations',
  'Setting a reliable standard across marketing, design, and software',
  'Shaping confident, industry-ready technical and creative talent',
];

const MISSION_PILLARS = [
  'Purposeful digital marketing grounded in real audience intent',
  'Clean, scalable websites, apps, CRM, and ERP software built to last',
  'Practical mentorship connecting academic learning with live workflows',
];

interface VisionMissionSectionProps {
  showHeader?: boolean;
  className?: string;
}

export const VisionMissionSection: React.FC<VisionMissionSectionProps> = ({
  showHeader = true,
  className = '',
}) => {
  const { data } = useSite();
  const about = data?.settings?.about;

  const visionTitle = about?.visionTitle || 'Our Vision';
  const missionTitle = about?.missionTitle || 'Our Mission';
  const visionText =
    about?.visionText ||
    'To be a trusted long-term digital and technology partner for ambitious businesses, institutions, and startups—combining creative clarity, dependable software engineering, and meaningful talent development to build lasting digital growth.';
  const missionText =
    about?.missionText ||
    'To help organizations grow smarter through purposeful digital marketing, clean software engineering, and responsive web and mobile platforms—while mentoring students and fresh graduates to thrive in real-world technology and marketing careers.';

  return (
    <div className={className}>
      {showHeader && (
        <Reveal>
          <div className="max-w-3xl mb-14">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-4">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              Purpose &amp; Direction
            </span>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[52px] font-semibold text-[#032249] tracking-[-0.04em] leading-[1.04]">
              Our Vision &amp; Mission.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A6280] leading-relaxed max-w-2xl">
              The principles guiding every brand campaign, software platform, and training cohort at Yugantar Technologies.
            </p>
          </div>
        </Reveal>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
        {/* 01 — OUR VISION (Crisp Light Executive Card) */}
        <Reveal>
          <article className="group relative h-full lg:min-h-[420px] rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white via-[#F9FCFF] to-[#EDF6FD] border border-[#032249]/12 p-7 sm:p-12 md:p-14 flex flex-col justify-between overflow-hidden yt-card-hover">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-2 sm:-top-4 right-5 sm:right-7 font-display text-[80px] sm:text-[110px] md:text-[130px] font-bold leading-none text-[#032249]/[0.045] transition-colors duration-500 group-hover:text-[#0679CE]/[0.09]"
            >
              01
            </span>
            <span className="absolute top-0 left-0 h-[4px] w-full bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#0679CE]/40" />

            <div className="relative z-10">
              <span className="w-16 h-16 rounded-2xl inline-flex items-center justify-center bg-[#EDF6FD] border border-[#B8DCF8] text-[#0679CE] mb-8 transition-all duration-300 group-hover:bg-[#0679CE] group-hover:text-white group-hover:scale-105 shadow-sm">
                <Compass className="w-8 h-8" />
              </span>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0679CE] mb-3">
                Looking Ahead
              </span>
              <h3 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#032249] tracking-[-0.035em] leading-[1.08] mb-6">
                {visionTitle}
              </h3>
              <p className="text-[#2F4663] text-base sm:text-[18px] leading-[1.82]">
                {visionText}
              </p>
            </div>

            <ul className="relative z-10 mt-9 pt-7 border-t border-[#032249]/10 space-y-3.5">
              {VISION_PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14.5px] font-medium text-[#1C314C]">
                  <span className="w-5 h-5 rounded-full bg-[#0679CE]/12 text-[#0679CE] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        {/* 02 — OUR MISSION (Deep Royal Navy Executive Card) */}
        <Reveal delay={0.08}>
          <article className="group relative h-full lg:min-h-[420px] rounded-2xl sm:rounded-3xl bg-navy-grid text-white border border-[#032249] p-7 sm:p-12 md:p-14 flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_-24px_rgba(3,34,73,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-24px_rgba(3,34,73,0.55)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 w-[300px] h-[300px] rounded-full bg-[#F29619]/15 blur-[90px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-2 sm:-top-4 right-5 sm:right-7 font-display text-[80px] sm:text-[110px] md:text-[130px] font-bold leading-none text-white/[0.05] transition-colors duration-500 group-hover:text-[#F29619]/[0.14]"
            >
              02
            </span>
            <span className="absolute top-0 left-0 h-[4px] w-full bg-gradient-to-r from-[#F29619] via-[#FBA93B] to-[#0679CE]" />

            <div className="relative z-10">
              <span className="w-16 h-16 rounded-2xl inline-flex items-center justify-center bg-[#F29619]/15 border border-[#F29619]/45 text-[#F29619] mb-8 transition-all duration-300 group-hover:bg-[#F29619] group-hover:text-[#02162E] group-hover:scale-105">
                <Target className="w-8 h-8" />
              </span>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FBA93B] mb-3">
                What Drives Us Daily
              </span>
              <h3 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white tracking-[-0.035em] leading-[1.08] mb-6">
                {missionTitle}
              </h3>
              <p className="text-white/85 text-base sm:text-[18px] leading-[1.82]">
                {missionText}
              </p>
            </div>

            <ul className="relative z-10 mt-9 pt-7 border-t border-white/15 space-y-3.5">
              {MISSION_PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14.5px] font-medium text-white/90">
                  <span className="w-5 h-5 rounded-full bg-[#F29619]/20 text-[#FBA93B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </div>
  );
};

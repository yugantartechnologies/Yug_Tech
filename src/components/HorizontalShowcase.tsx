import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem, ProjectItem } from '../types';

interface HorizontalShowcaseProps {
  services: ServiceItem[];
  projects: ProjectItem[];
}

export const HorizontalShowcase: React.FC<HorizontalShowcaseProps> = ({
  services,
  projects,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const hasProjects = projects.length > 0;
  const items = hasProjects
    ? projects.map((p, idx) => ({
        id: `proj-${p.id}`,
        index: String(idx + 1).padStart(2, '0'),
        eyebrow: p.category,
        title: p.title,
        subtitle: p.client_name || p.summary,
        image: p.image_url || '/images/service-software.jpg',
        href: p.project_url || '/contact',
        external: Boolean(p.project_url),
        cta: p.project_url ? 'VISIT PROJECT' : 'DISCUSS SIMILAR',
      }))
    : services.slice(0, 8).map((s, idx) => ({
        id: `svc-${s.slug}`,
        index: String(idx + 1).padStart(2, '0'),
        eyebrow: s.category,
        title: s.title,
        subtitle: s.short_desc,
        image: s.image_url || '/images/service-software.jpg',
        href: `/services/${s.slug}`,
        external: false,
        cta: 'EXPLORE SERVICE',
      }));

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-56%']);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  if (items.length === 0) return null;

  return (
    <>
      <section
        ref={containerRef}
        className="relative hidden md:block h-[220vh] bg-[#F4F8FC] border-y border-[#032249]/[0.08]"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-10">
          <div className="site-container w-full flex-shrink-0 mb-8">
            <div className="w-full border-b border-[#032249]/10 mb-6" />
            <div className="flex items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F29619] mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F29619]" />
                  {hasProjects ? 'Selected Work' : 'Capabilities Reel'}
                </span>
                <h2 className="font-display text-4xl lg:text-6xl font-semibold tracking-[-0.04em] text-[#032249] leading-none">
                  {hasProjects ? 'Selected Projects' : 'What We Build & Grow'}
                </h2>
              </div>
              <div className="flex items-center gap-3 text-[#4A6280] font-mono text-xs font-medium tracking-[0.2em] pb-2">
                <span>SCROLL TO EXPLORE</span>
                <ArrowUpRight className="w-4 h-4 rotate-45 text-[#0679CE]" />
              </div>
            </div>
          </div>

          <div className="w-full overflow-hidden pl-[clamp(1.25rem,3vw,2.75rem)]">
            <motion.div style={{ x }} className="flex gap-6 w-max pr-16">
              {items.map((item) => {
                const cardInner = (
                  <div className="group yt-img-hover relative w-[420px] lg:w-[460px] h-[52vh] min-h-[380px] max-h-[500px] rounded-2xl overflow-hidden border border-[#032249]/12 bg-[#032249] shadow-[0_24px_50px_-22px_rgba(3,34,73,0.38)] flex flex-col justify-end p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#F29619] hover:shadow-[0_32px_64px_-22px_rgba(3,34,73,0.52)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-82"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02162E] via-[#032249]/55 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                    <div className="relative z-10 flex items-center justify-between gap-4 mb-auto">
                      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-white px-3 py-1 rounded-full bg-[#032249]/70 border border-white/20 backdrop-blur-md">
                        {item.index}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F29619] bg-[#02162E]/70 px-3 py-1 rounded-full backdrop-blur-md">
                        {item.eyebrow}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-display text-2xl lg:text-[28px] font-semibold text-white tracking-[-0.03em] leading-[1.12] group-hover:text-[#5EB4F5] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-white/80 line-clamp-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F29619] group-hover:text-white transition-colors">
                        {item.cta}
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                      </span>
                    </div>
                  </div>
                );

                return item.external ? (
                  <a key={item.id} href={item.href} target="_blank" rel="noreferrer">{cardInner}</a>
                ) : (
                  <Link key={item.id} to={item.href}>{cardInner}</Link>
                );
              })}
            </motion.div>
          </div>

          <div className="site-container mt-8">
            <div className="h-[3px] w-full bg-[#032249]/10 overflow-hidden rounded-full">
              <motion.div
                style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#F29619]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="md:hidden bg-[#F4F8FC] py-16 border-y border-[#032249]/[0.08]">
        <div className="px-5 mb-7">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F29619] mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F29619]" />
            {hasProjects ? 'Selected Work' : 'Capabilities Reel'}
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#032249]">
            {hasProjects ? 'Selected Projects' : 'What We Build & Grow'}
          </h2>
        </div>
        <div className="flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory">
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="snap-start shrink-0 w-[82vw] max-w-[330px] relative h-[340px] rounded-2xl overflow-hidden border border-[#032249]/15 bg-[#032249] flex flex-col justify-end p-6 shadow-lg"
            >
              <img src={item.image} alt={item.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#02162E] via-[#032249]/55 to-transparent" />
              <span className="relative z-10 mb-auto font-mono text-[11px] font-semibold text-[#F29619]">{item.index} · {item.eyebrow}</span>
              <h3 className="relative z-10 font-display text-xl font-semibold text-white leading-tight">{item.title}</h3>
              <span className="relative z-10 mt-3 inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-widest text-[#F29619]">
                {item.cta} <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

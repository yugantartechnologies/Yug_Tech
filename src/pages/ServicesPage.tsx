import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/IconMap';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const ServicesPage: React.FC = () => {
  const { data } = useSite();
  const [category, setCategory] = useState('All');
  const services = data?.services || [];

  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];
  const filtered = category === 'All' ? services : services.filter((s) => s.category === category);

  return (
    <>
      <SeoHead routePath="/services" />

      <section className="relative bg-white text-[#032249] pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -top-20 -translate-x-1/2 w-[750px] h-[360px] rounded-full bg-[#0679CE]/[0.14] blur-[140px]" />
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-6">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              Our Services
            </span>
            <h1 className="font-display text-[32px] sm:text-5xl md:text-[62px] font-semibold tracking-[-0.04em] sm:tracking-[-0.045em] leading-[1.06] sm:leading-[1.02]">
              Digital Marketing, Creative & Custom Software.
            </h1>
            <p className="mt-6 text-lg text-[#4A6280] leading-relaxed">
              Twelve core capabilities spanning digital marketing, creative production, and custom software engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-12 sm:py-16 md:py-24">
        <div className="site-container">
          <div className="no-scrollbar flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2.5 pb-2 sm:pb-0 mb-8 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-5 py-2 text-xs font-medium border transition-all duration-300 hover:-translate-y-0.5 ${
                  category === cat
                    ? 'bg-[#032249] text-white border-[#032249] shadow-[0_8px_20px_-8px_rgba(3,34,73,0.45)]'
                    : 'bg-white text-[#3D5573] border-[#032249]/15 hover:border-[#0679CE] hover:text-[#0679CE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, idx) => (
              <Reveal key={service.slug} delay={Math.min(idx * 0.03, 0.2)}>
                <article className="group h-full rounded-2xl bg-white border border-[#032249]/10 overflow-hidden flex flex-col yt-card-hover">
                  <div className="relative aspect-[16/10] yt-img-hover bg-[#032249]">
                    <img
                      src={service.image_url || '/images/service-software.jpg'}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02162E]/35 via-transparent to-[#02162E]/15" />
                    <span className="absolute top-4 left-4 z-10 rounded-full px-3 py-1 bg-[#032249]/90 border border-white/20 backdrop-blur-md text-white font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors group-hover:bg-[#F29619] group-hover:text-[#02162E] group-hover:border-[#F29619]">
                      {service.category}
                    </span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col relative">
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#F29619] transition-all duration-500 group-hover:w-full" />
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h2 className="font-display text-xl font-semibold text-[#032249] group-hover:text-[#0679CE] transition-colors leading-snug">
                        {service.title}
                      </h2>
                      <span className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-[#EDF6FD] border border-[#B8DCF8] text-[#0679CE] transition-all duration-300 group-hover:bg-[#032249] group-hover:border-[#032249] group-hover:text-white group-hover:scale-110">
                        <ServiceIcon name={service.icon_key} className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="text-sm text-[#4A6280] leading-relaxed flex-1">{service.short_desc}</p>
                    <div className="pt-5 mt-5 border-t border-[#032249]/10">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#032249] group-hover:text-[#F29619] transition-colors"
                      >
                        View Service Details
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
};

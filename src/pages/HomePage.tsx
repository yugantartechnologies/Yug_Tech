import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Building2,
  Clock,
  GraduationCap,
  Quote,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/IconMap';
import { PlatformsMarquee } from '../components/PlatformsMarquee';
import { HorizontalShowcase } from '../components/HorizontalShowcase';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactCtaBand } from '../components/ContactCtaBand';
import { SpotlightCard } from '../components/SpotlightCard';

export const HomePage: React.FC = () => {
  const { data } = useSite();
  const heroRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax for Hero stage & showcase frame
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(heroScroll, [0, 1], [0, 68]);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);
  const heroFrameY = useTransform(heroScroll, [0, 1], [0, -34]);
  const heroFrameScale = useTransform(heroScroll, [0, 0.6], [1, 1.035]);

  // Scroll-linked drawing progress rail across Process Steps 01 → 04
  const { scrollYProgress: processScroll } = useScroll({
    target: processRef,
    offset: ['start 0.78', 'end 0.65'],
  });
  const processLineScale = useTransform(processScroll, [0, 1], [0, 1]);

  const settings = data?.settings || {};
  const hero = settings.hero;
  const intro = settings.intro;
  const why = settings.whyChooseUs;
  const process = settings.process;
  const internship = settings.internship;

  const services = data?.services || [];
  const featuredServices = services.slice(0, 6);
  const additionalServices = services.slice(6);
  const courses = data?.courses || [];
  const domains = data?.domains || [];
  const clients = data?.clients || [];
  const projects = data?.projects || [];
  const testimonials = data?.testimonials || [];
  const faqs = data?.faqs || [];

  const midFaq = Math.ceil(faqs.length / 2);
  const faqLeft = faqs.slice(0, midFaq);
  const faqRight = faqs.slice(midFaq);

  const totalPreschoolBranches = clients
    .filter((c) => (c.category || '').toLowerCase().includes('preschool'))
    .reduce((sum, c) => sum + (Number(c.branches_count) || 0), 0);

  return (
    <>
      <SeoHead routePath="/" />

      {/* =========================================================
          SECTION 1 — ANIMATED LOGO-NATIVE HERO WITH PARALLAX
      ========================================================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white"
      >
        {/* Soft slow-breathing brand-colored ambient washes */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[1080px] h-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,121,206,0.13)_0%,rgba(244,248,252,0)_70%)]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -28, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-28 top-1/3 w-[500px] h-[500px] rounded-full bg-[#F29619]/[0.1] blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-24 bottom-10 w-[460px] h-[460px] rounded-full bg-[#0679CE]/[0.1] blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(3,34,73,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(3,34,73,0.035)_1px,transparent_1px)] bg-[size:76px_76px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 sm:px-6 pt-28 pb-14 sm:pt-32 sm:pb-20 text-center lg:px-10">
          <motion.div style={{ y: heroTextY, opacity: heroTextOpacity }} className="flex flex-col items-center w-full">
            <motion.div
              initial={{ opacity: 0.9, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 sm:mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-[#032249]/12 bg-white px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-[#032249] shadow-[0_8px_24px_-12px_rgba(3,34,73,0.18)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#F29619] opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F29619]" />
              </span>
              <span className="truncate">{hero?.eyebrow || 'Digital Agency & Software Studio · Ahmedabad'}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0.95, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl text-balance font-display text-[clamp(1.95rem,5.4vw,5.05rem)] font-semibold leading-[1.06] sm:leading-[0.98] tracking-[-0.04em] sm:tracking-[-0.048em] text-[#032249]"
            >
              Empowering Businesses Through{' '}
              <span className="bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#0679CE] bg-clip-text text-transparent">
                Technology
              </span>{' '}
              &amp; Digital{' '}
              <span className="relative inline-block">
                Innovation.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="absolute -bottom-1 left-0 right-0 h-[4px] sm:h-[5px] rounded-full bg-[#F29619]/90"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.9, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mx-auto mt-5 sm:mt-7 w-full max-w-[610px] text-[14.5px] leading-relaxed text-[#3D5573] sm:text-base md:text-[17px]"
            >
              {hero?.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0.95, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-7 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4"
            >
              <motion.div className="w-full sm:w-auto" whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={hero?.primaryCtaLink || '/services'}
                  className="yt-btn-shine group inline-flex w-full sm:w-auto sm:min-w-[215px] items-center justify-center gap-2 rounded-full bg-[#032249] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_38px_-14px_rgba(3,34,73,0.45)] transition-colors duration-300 hover:bg-[#0679CE]"
                >
                  {hero?.primaryCtaLabel || 'Explore Our Services'}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
                </Link>
              </motion.div>
              <motion.div className="w-full sm:w-auto" whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={hero?.secondaryCtaLink || '/contact'}
                  className="inline-flex w-full sm:w-auto sm:min-w-[215px] items-center justify-center gap-2 rounded-full border-2 border-[#032249]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#032249] transition-colors duration-300 hover:border-[#F29619] hover:text-[#F29619]"
                >
                  {hero?.secondaryCtaLabel || "Let's Discuss Your Project"}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll-linked parallax showcase frame */}
          <motion.div
            initial={{ opacity: 0.9, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: heroFrameY, scale: heroFrameScale }}
            className="mt-9 sm:mt-12 w-full max-w-4xl rounded-2xl border border-[#032249]/10 bg-white p-1.5 sm:p-2 shadow-[0_28px_68px_-28px_rgba(3,34,73,0.3)]"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/7.5] lg:aspect-[16/6.2] rounded-xl overflow-hidden bg-[#032249]">
              <img
                src={hero?.imageUrl || '/images/hero-agency.jpg'}
                alt="Yugantar Technologies digital marketing and software development studio in Memnagar, Ahmedabad"
                className="w-full h-full object-cover animate-hero-drift contrast-[1.04] saturate-[0.96]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#02162E]/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 sm:bottom-3.5 sm:left-5 sm:right-5 flex items-center justify-between gap-2 text-[9.5px] sm:text-[11px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/90">
                <span className="truncate">Digital · Creative · Software</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-[#FBA93B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F29619] animate-pulse" />
                  Ahmedabad
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <PlatformsMarquee />

      {/* =========================================================
          SECTION 2 — WHO WE ARE
      ========================================================= */}
      <section className="bg-white py-16 sm:py-24 md:py-32 border-b border-[#032249]/[0.08]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-6" blur>
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F29619]">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              {intro?.eyebrow || 'Who We Are'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] font-semibold text-[#032249] tracking-[-0.035em] leading-[1.08]">
              {intro?.headline || 'Where Engineering Rigor Meets Creative Digital Execution.'}
            </h2>
            <div className="space-y-4 text-[#3D5573] text-[15.5px] leading-[1.78]">
              {(intro?.paragraphs || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="pt-3">
              <motion.div className="inline-block" whileHover={{ x: 4 }}>
                <Link
                  to={intro?.ctaLink || '/about'}
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-[#032249] px-7 py-3 text-sm font-semibold text-[#032249] hover:bg-[#032249] hover:text-white transition-all"
                >
                  {intro?.ctaLabel || 'Learn More About Us'}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                </Link>
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35 }}
              className="group rounded-2xl overflow-hidden border border-[#032249]/10 bg-[#F4F8FC] p-2.5 shadow-[0_24px_55px_-28px_rgba(3,34,73,0.28)]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl yt-img-hover bg-[#032249]">
                <img
                  src={intro?.imageUrl || '/images/about-team.jpg'}
                  alt="Yugantar Technologies team collaborating in Ahmedabad"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          SECTION 3 — STICKY-STACKING NUMBERED SERVICES (01 → 06)
      ========================================================= */}
      <section className="bg-ice-grid py-16 sm:py-24 md:py-32 border-b border-[#032249]/[0.08]">
        <div className="site-container">
          <Reveal blur>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-4">
                  <span className="h-[2px] w-7 bg-[#F29619]" />
                  Core Services
                </span>
                <h2 className="font-display text-3xl sm:text-5xl md:text-[52px] font-semibold text-[#032249] tracking-[-0.04em] leading-[1.04]">
                  Digital Marketing, Creative &amp; Engineering Systems.
                </h2>
              </div>
              <Link
                to="/services"
                className="yt-btn-shine group shrink-0 inline-flex items-center gap-2 rounded-full bg-[#032249] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0679CE] transition-all hover:-translate-y-0.5 shadow-[0_12px_28px_-12px_rgba(3,34,73,0.45)]"
              >
                Explore All Services
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </Reveal>

          {/* Desktop sticky-stacking cards matching agdigitalmarketing.in scroll feel */}
          <div className="space-y-8 pb-6">
            {featuredServices.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={service.slug}
                  style={{ top: `${104 + idx * 18}px`, zIndex: idx + 1 }}
                  className="lg:sticky"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#032249]/12 bg-white shadow-[0_22px_50px_-24px_rgba(3,34,73,0.22)] hover:border-[#0679CE] transition-all duration-500"
                  >
                    <div className={`lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between ${reversed ? 'lg:order-2' : ''}`}>
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-7">
                          <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#032249]/12 group-hover:text-[#F29619] transition-colors duration-300 leading-none tracking-tighter">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="rounded-full bg-[#EDF6FD] border border-[#B8DCF8] px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0679CE]">
                            {service.category}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#032249] tracking-[-0.03em] leading-[1.1] group-hover:text-[#0679CE] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-4 text-[15px] text-[#3D5573] leading-relaxed max-w-xl">
                          {service.short_desc}
                        </p>
                        {service.offers.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {service.offers.slice(0, 3).map((item) => (
                              <span key={item} className="rounded-full bg-[#F4F8FC] border border-[#032249]/10 px-3 py-1 text-xs font-medium text-[#032249]/80 group-hover:border-[#0679CE]/30 transition-colors">
                                {item.length > 36 ? item.slice(0, 36) + '…' : item}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-7 mt-8 border-t border-[#032249]/10">
                        <Link
                          to={`/services/${service.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#032249] group-hover:text-[#F29619] transition-colors"
                        >
                          Learn More
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                    <div className={`lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] yt-img-hover bg-[#032249] ${reversed ? 'lg:order-1' : ''}`}>
                      <img
                        src={service.image_url || '/images/service-software.jpg'}
                        alt={service.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02162E]/30 via-transparent to-transparent" />
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>

          {/* Remaining 6 Official Services */}
          {additionalServices.length > 0 && (
            <div className="mt-16">
              <div className="mb-7 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4A6280]">
                Enterprise Software, Mobile &amp; Growth Solutions
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {additionalServices.map((service, idx) => (
                  <Reveal key={service.slug} delay={Math.min(idx * 0.05, 0.22)}>
                    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.28 }} className="h-full">
                      <Link
                        to={`/services/${service.slug}`}
                        className="group relative h-full rounded-2xl border border-[#032249]/10 bg-white p-7 flex flex-col overflow-hidden shadow-[0_10px_28px_-18px_rgba(3,34,73,0.16)] hover:border-[#0679CE] hover:shadow-[0_22px_44px_-22px_rgba(6,121,206,0.28)] transition-all duration-300"
                      >
                        <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#0679CE] to-[#F29619] transition-all duration-500 group-hover:w-full" />
                        <div className="flex items-center justify-between mb-5">
                          <span className="font-mono text-xs font-semibold text-[#F29619]">
                            {String(idx + 7).padStart(2, '0')}
                          </span>
                          <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EDF6FD] border border-[#B8DCF8] text-[#0679CE] group-hover:bg-[#032249] group-hover:border-[#032249] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                            <ServiceIcon name={service.icon_key} className="w-4 h-4" />
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#032249] group-hover:text-[#0679CE] transition-colors leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#4A6280] leading-relaxed flex-1">
                          {service.short_desc}
                        </p>
                        <span className="mt-6 pt-4 border-t border-[#032249]/10 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0679CE] group-hover:text-[#F29619] transition-colors">
                          Learn More <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:rotate-45" />
                        </span>
                      </Link>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          SECTION 4 — WHY CHOOSE YUGANTAR (ROYAL NAVY BAND)
      ========================================================= */}
      <section className="bg-navy-grid text-white py-16 sm:py-24 md:py-32">
        <div className="site-container">
          <Reveal blur>
            <div className="max-w-3xl mb-16">
              <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F29619] mb-5">
                <span className="h-[2px] w-7 bg-[#F29619]" />
                {why?.eyebrow || 'Why Choose Yugantar'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[48px] font-semibold tracking-[-0.04em] leading-[1.06]">
                {why?.headline || 'A Practical, Integrated Approach to Digital Growth.'}
              </h2>
              <p className="mt-4 text-white/70 text-base leading-relaxed max-w-2xl">
                {why?.description}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12">
            {(why?.points || []).map((pt, idx) => (
              <Reveal key={pt.title} delay={idx * 0.05}>
                <SpotlightCard
                  spotlightColor="rgba(242, 150, 25, 0.16)"
                  className="group h-full p-9 border-r border-b border-white/12 transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <span className="absolute top-0 left-0 h-[2px] w-0 bg-[#F29619] transition-all duration-500 group-hover:w-full" />
                  <span className="font-mono text-xs font-semibold text-[#F29619] tracking-widest">0{idx + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white group-hover:text-[#5EB4F5] transition-colors leading-snug">{pt.title}</h3>
                  <p className="mt-3 text-sm text-white/70 leading-relaxed">{pt.description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5 — MONUMENTAL "PROCESS" WITH SCROLL-DRAWING LINE
      ========================================================= */}
      <section ref={processRef} className="bg-white py-16 sm:py-24 md:py-32">
        <div className="site-container">
          <Reveal blur>
            <div className="mb-14 max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#032249]/12 bg-[#F4F8FC] px-4 py-1.5 text-xs font-semibold text-[#032249]">
                <span className="h-2 w-2 rounded-full bg-[#F29619]" />
                {process?.eyebrow || 'Our Working Process'}
              </div>
              <h2 className="font-display text-[clamp(2.6rem,7.2vw,6.6rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-[#032249]">
                Process
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#3D5573] md:text-lg">
                {process?.headline || 'Four clear steps from discovery to sustained digital execution.'}
              </p>
            </div>
          </Reveal>

          {/* Animated Scroll-Linked Connecting Rail */}
          <div className="hidden lg:block relative h-[3px] w-full bg-[#032249]/10 rounded-full mb-8 overflow-hidden">
            <motion.div
              style={{ scaleX: processLineScale, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#F29619]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {(process?.steps || []).map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="group h-full rounded-2xl border border-[#032249]/12 bg-white p-8 flex flex-col justify-between shadow-[0_12px_30px_-20px_rgba(3,34,73,0.16)] hover:border-[#0679CE] hover:shadow-[0_22px_44px_-22px_rgba(6,121,206,0.24)] transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-9">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0679CE]">
                        Step {step.number}
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#032249]/15 group-hover:bg-[#F29619] group-hover:scale-125 transition-all" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#032249] tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#4A6280] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-[#032249]/10 font-display text-4xl font-bold text-[#032249]/10 group-hover:text-[#F29619] transition-colors leading-none">
                    {step.number}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HorizontalShowcase services={services} projects={projects} />

      {/* =========================================================
          SECTION 7 — OUR CLIENTS
      ========================================================= */}
      {clients.length > 0 && (
        <section className="bg-white py-24 md:py-28 border-b border-[#032249]/[0.08]">
          <div className="site-container">
            <Reveal blur>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="inline-flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#F29619] mb-4">
                  <span className="h-[2px] w-6 bg-[#F29619]" />
                  Our Clients
                </span>
                <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#032249] tracking-[-0.03em] leading-tight">
                  Trusted by Educational &amp; Growing Organizations.
                </h2>
                {totalPreschoolBranches > 0 && (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B8DCF8] bg-[#EDF6FD] px-4 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#032249]">
                    <Building2 className="w-3.5 h-3.5 text-[#0679CE]" />
                    Total: {totalPreschoolBranches} Preschool Branches
                  </p>
                )}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {clients.map((client, idx) => (
                <Reveal key={client.id} delay={idx * 0.08}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25 }}
                    className="h-full rounded-2xl border border-[#032249]/10 bg-[#F4F8FC] p-8 flex flex-col justify-between hover:border-[#0679CE] hover:bg-white hover:shadow-card transition-all"
                  >
                    <div>
                      <div className="h-16 mb-6 flex items-center">
                        {client.logo_url ? (
                          <img src={client.logo_url} alt={`${client.name} logo`} className="max-h-14 max-w-[200px] object-contain" />
                        ) : (
                          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#032249]/10">
                            <Building2 className="w-5 h-5 text-[#0679CE]" />
                            <span className="font-display font-semibold text-sm text-[#032249]">{client.name}</span>
                          </div>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#032249]">{client.name}</h3>
                      {client.subtitle && <p className="text-sm font-medium text-[#0679CE] mt-1">{client.subtitle}</p>}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {client.category && (
                          <span className="rounded-full px-3 py-1 text-[10.5px] font-mono font-semibold uppercase tracking-wider bg-white border border-[#032249]/12 text-[#3D5573]">
                            {client.category}
                          </span>
                        )}
                        {client.branches_count ? (
                          <span className="rounded-full px-3 py-1 text-[10.5px] font-mono font-semibold uppercase tracking-wider bg-[#F29619]/15 border border-[#F29619]/40 text-[#9A5B00]">
                            {client.branches_count} {client.branches_count === 1 ? 'Branch' : 'Branches'}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          SECTION 8 — COURSES & TRAINING
      ========================================================= */}
      <section className="bg-ice-grid py-16 sm:py-24 md:py-32">
        <div className="site-container">
          <Reveal blur>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-4">
                  <span className="h-[2px] w-7 bg-[#F29619]" />
                  Courses &amp; Training
                </span>
                <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] font-semibold text-[#032249] tracking-[-0.035em] leading-[1.06]">
                  Mentor-Led Technical &amp; Digital Programs.
                </h2>
              </div>
              <Link to="/courses" className="group shrink-0 inline-flex items-center gap-2 rounded-full border-2 border-[#032249] px-6 py-3 text-sm font-semibold text-[#032249] hover:bg-[#032249] hover:text-white transition-all">
                View All Courses
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, idx) => (
              <Reveal key={course.slug} delay={Math.min(idx * 0.05, 0.25)}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="group relative h-full rounded-2xl border border-[#032249]/10 bg-white p-7 flex flex-col overflow-hidden shadow-[0_12px_28px_-18px_rgba(3,34,73,0.14)] hover:border-[#0679CE] hover:shadow-[0_22px_44px_-22px_rgba(6,121,206,0.24)] transition-all"
                >
                  <span className="absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#F29619] transition-all duration-500 group-hover:w-full" />
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0679CE]">{course.category}</span>
                    {course.duration && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A6280]">
                        <Clock className="w-3.5 h-3.5 text-[#F29619]" /> {course.duration}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#032249] group-hover:text-[#0679CE] transition-colors leading-snug">{course.title}</h3>
                  <p className="mt-3 text-sm text-[#4A6280] leading-relaxed flex-1">{course.short_desc}</p>
                  {course.skills.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {course.skills.slice(0, 4).map((skill) => (
                        <span key={skill} className="rounded-full bg-[#F4F8FC] border border-[#032249]/10 px-2.5 py-1 text-[11px] font-medium text-[#032249]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="pt-5 mt-6 border-t border-[#032249]/10 flex items-center justify-between gap-4">
                    <Link to={`/courses/${course.slug}`} className="text-sm font-semibold text-[#032249] hover:text-[#0679CE] inline-flex items-center gap-1.5">
                      View Details <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link to={`/courses/${course.slug}#inquire`} className="rounded-full bg-[#032249] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#F29619] hover:text-[#02162E] transition-colors">
                      Inquiry
                    </Link>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 9 — INTERNSHIP PROGRAM
      ========================================================= */}
      <section className="bg-navy-grid text-white py-16 sm:py-24 md:py-32">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6" blur>
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F29619]">
              <GraduationCap className="w-4 h-4" />
              <span>{internship?.eyebrow || 'Internship Program'}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] font-semibold tracking-[-0.035em] leading-[1.08]">
              {internship?.headline || 'Bridge Classroom Learning with Live Industry Experience.'}
            </h2>
            <p className="text-white/75 text-[15.5px] leading-relaxed">{internship?.description}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              {internship?.duration && (
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white">
                  Duration: {internship.duration}
                </span>
              )}
              {internship?.mode && (
                <span className="rounded-full border border-[#F29619]/50 bg-[#F29619]/15 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-[#FBA93B]">
                  {internship.mode}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {domains.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-2.5 rounded-xl text-sm text-white/90 bg-white/[0.06] border border-white/12 px-4 py-3 hover:border-[#F29619]/60 transition-colors"
                >
                  <Check className="w-4 h-4 text-[#F29619] shrink-0 mt-0.5" />
                  <span>{d.title}</span>
                </motion.div>
              ))}
            </div>
            <div className="pt-4">
              <motion.div className="inline-block" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link to="/internship" className="yt-btn-shine group inline-flex items-center gap-2 rounded-full bg-[#F29619] text-[#02162E] px-7 py-3.5 text-sm font-bold hover:bg-white transition-all shadow-lg">
                  Apply Now
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                </Link>
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <motion.div whileHover={{ y: -4 }} className="group rounded-2xl overflow-hidden border border-white/15 bg-[#02162E] p-2.5 shadow-elevated">
              <div className="aspect-[16/10] overflow-hidden rounded-xl yt-img-hover bg-[#02162E]">
                <img src={internship?.imageUrl || '/images/internship-workspace.jpg'} alt="Yugantar Technologies internship training studio in Ahmedabad" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/12 border-t border-white/12 mt-2">
                {(internship?.highlights || []).slice(0, 2).map((h) => (
                  <div key={h.title} className="p-5">
                    <h4 className="font-display font-semibold text-sm text-white">{h.title}</h4>
                    <p className="mt-1.5 text-xs text-white/65 leading-relaxed">{h.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10 — TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="bg-ice-grid py-24 md:py-28 border-b border-[#032249]/[0.08]">
          <div className="site-container">
            <Reveal blur>
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#F29619]">— Testimonials</span>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#032249] tracking-tight">
                  Verified Client Feedback.
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <article key={t.id} className="rounded-2xl bg-white border border-[#032249]/10 p-8 shadow-card flex flex-col justify-between">
                  <div>
                    <Quote className="w-6 h-6 text-[#F29619] mb-5" />
                    <p className="text-[15px] text-[#334B6B] leading-relaxed">“{t.quote}”</p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-[#032249]/10">
                    <p className="font-display font-semibold text-[#032249]">{t.author_name}</p>
                    <p className="text-xs text-[#4A6280] mt-0.5">{[t.role, t.company].filter(Boolean).join(' · ')}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 11 — FAQ */}
      {faqs.length > 0 && (
        <section className="bg-white py-24 md:py-32">
          <div className="site-container">
            <Reveal blur>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <p className="mb-4 font-mono text-xs font-semibold tracking-[0.35em] text-[#F29619]">— FAQ</p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#032249] tracking-[-0.04em]">
                  Questions, answered.
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12 lg:gap-x-16 items-start">
              <FaqAccordion items={faqLeft} />
              <FaqAccordion items={faqRight} />
            </div>
          </div>
        </section>
      )}

      <ContactCtaBand />
    </>
  );
};

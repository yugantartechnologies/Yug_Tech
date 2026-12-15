import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, MapPin, Megaphone, Search, Layers } from "lucide-react";
import FreeConsultationModal from "./FreeConsultationModal";
import {
  ArchitecturalGridPattern,
  EditorialCornerGraphic,
  IsometricTechGraphic,
  SocialCampaignGraphic,
  SeoRadarGraphic,
} from "./ui";

const EASE = [0.22, 1, 0.36, 1];

const PILLARS = [
  {
    id: "smm",
    label: "Social Media",
    title: "Social Media Marketing Agency",
    summary: "Instagram Reels, LinkedIn authority & Meta lead generation campaigns.",
    metric: "Content • Reels • Meta Ads",
    icon: Megaphone,
    graphic: SocialCampaignGraphic,
    link: "/social-media-marketing-ahmedabad",
  },
  {
    id: "seo",
    label: "SEO & Maps",
    title: "Technical SEO & Local Rankings",
    summary: "Schema architecture, Core Web Vitals optimization & Google Business Profile.",
    metric: "GSC • Local SEO • Audits",
    icon: Search,
    graphic: SeoRadarGraphic,
    link: "/seo-services-ahmedabad",
  },
  {
    id: "dev",
    label: "Web & CRM",
    title: "Custom Web, CRM & ERP Systems",
    summary: "Scalable React platforms, custom sales CRMs, and automated cloud workflows.",
    metric: "React • Node.js • Cloud ERP",
    icon: Layers,
    graphic: IsometricTechGraphic,
    link: "/website-development-ahmedabad",
  },
];

export default function HeroSection() {
  const [quickEmail, setQuickEmail] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => {
      setActivePillarIdx((prev) => (prev + 1) % PILLARS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const handleQuickStart = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const anim = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE },
        };

  const activePillar = PILLARS[activePillarIdx];
  const ActiveGraphic = activePillar.graphic;
  const ActiveIcon = activePillar.icon;

  return (
    <section className="bg-white pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#E0F1F4] border border-[#CDE2E7] rounded-[16px] sm:rounded-[22px] lg:rounded-[28px] px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-12 overflow-hidden">
          <ArchitecturalGridPattern className="absolute inset-0 text-[#024430]/[0.06]" />
          <EditorialCornerGraphic className="hidden lg:block absolute top-0 right-0 w-44 h-44 text-[#024430]/20 pointer-events-none" />

          <div className="grid xl:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Editorial Column */}
            <div className="xl:col-span-6 lg:py-4">
              <motion.div {...anim(0)} className="inline-flex items-center gap-3 mb-3.5">
                <span className="w-10 sm:w-12 h-px bg-[#8EA4AC]" aria-hidden />
                <span className="text-xs sm:text-sm font-semibold text-[#3D565F]">
                  Social Media Agency &amp; IT Studio &middot; Memnagar, Ahmedabad
                </span>
              </motion.div>

              <motion.h1
                {...anim(0.06)}
                className="font-display text-[26px] sm:text-4xl lg:text-[46px] font-bold text-[#024430] leading-[1.15] tracking-tight mb-4"
              >
                Social Media Agency &amp; Custom IT Solutions in Ahmedabad
              </motion.h1>

              <motion.p
                {...anim(0.12)}
                className="text-sm sm:text-base text-[#3D565F] leading-relaxed max-w-xl mb-6"
              >
                Partner with our social media marketing agency and software engineering
                team on Gurukul Road, Memnagar&mdash;delivering Instagram &amp; Meta
                campaigns, SEO, websites, and custom CRM &amp; ERP systems.
              </motion.p>

              {/* Inline Email / Quote Trigger Bar */}
              <motion.form
                {...anim(0.18)}
                onSubmit={handleQuickStart}
                className="bg-white border border-[#CDE2E7] rounded-[6px] p-1.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-md shadow-[0_8px_24px_rgba(14,41,50,0.06)] mb-6"
              >
                <input
                  type="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Enter your work email..."
                  aria-label="Enter your email for consultation"
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-[#1E2F36] placeholder:text-[#8EA4AC] outline-none min-h-[44px]"
                />
                <button
                  type="submit"
                  className="bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] font-bold text-sm px-5 py-3 rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 group min-h-[44px]"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.form>

              {/* Compact Trust Line */}
              <motion.div
                {...anim(0.24)}
                className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#4E6770]"
              >
                <div className="flex items-center -space-x-2">
                  {["SP", "LC", "AP"].map((initials) => (
                    <span
                      key={initials}
                      className="w-8 h-8 rounded-full bg-white border-2 border-[#E0F1F4] text-[#024430] text-[11px] font-bold flex items-center justify-center"
                    >
                      {initials}
                    </span>
                  ))}
                  <span className="w-8 h-8 rounded-full bg-[#024430] border-2 border-[#E0F1F4] text-[#FFE7BB] text-[11px] font-bold flex items-center justify-center">
                    +2k
                  </span>
                </div>

                <p>
                  Trusted by{" "}
                  <Link
                    to="/services"
                    className="font-bold text-[#024430] hover:underline"
                  >
                    businesses &amp; 2,000+ learners
                  </Link>{" "}
                  across Gujarat.
                </p>
              </motion.div>
            </div>

            {/* Right Interactive Agency Showcase + Vector Graphics */}
            <div className="xl:col-span-6 space-y-4">
              {/* Top Studio & Office Frame Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                <motion.div
                  {...anim(0.1)}
                  className="sm:col-span-7 group rounded-[12px] overflow-hidden border border-[#CDE2E7] bg-white shadow-[0_8px_24px_rgba(14,41,50,0.06)] flex flex-col"
                >
                  <div className="overflow-hidden h-40 sm:h-44">
                    <img
                      src="/workspace.png"
                      alt="Yugantar Technologies studio on Gurukul Road, Memnagar, Ahmedabad"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      width={1200}
                      height={800}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 bg-white border-t border-[#ECF1F2] flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#024430] truncate">
                      Memnagar Engineering &amp; Creative Studio
                    </span>
                    <Code2 className="w-3.5 h-3.5 text-[#066A4C] shrink-0" aria-hidden />
                  </div>
                </motion.div>

                <motion.div
                  {...anim(0.16)}
                  className="sm:col-span-5 rounded-[12px] border border-[#CDE2E7] bg-white p-4 sm:p-5 shadow-[0_8px_24px_rgba(14,41,50,0.06)] flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="w-9 h-9 rounded-[8px] bg-[#E0F1F4] text-[#024430] flex items-center justify-center mb-3">
                      <MapPin className="w-4 h-4" aria-hidden />
                    </div>
                    <p className="text-xs font-bold text-[#024430] mb-1">
                      Gurukul Road, Memnagar
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#4E6770] leading-relaxed">
                      A-604, Sanskrit Galleria, Ahmedabad&mdash;serving local &amp; global brands.
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-[#ECF1F2] flex items-center justify-between text-[11px] font-bold text-[#066A4C]">
                    <span>50+ Projects</span>
                    <span>10+ IT Services</span>
                  </div>
                </motion.div>
              </div>

              {/* Interactive Animated Agency Capabilities Graphic Panel */}
              <motion.div
                {...anim(0.22)}
                className="rounded-[12px] border border-[#066A4C] bg-[#024430] text-white p-4 sm:p-5 shadow-[0_14px_32px_rgba(14,41,50,0.12)] overflow-hidden relative"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 relative z-10">
                  <div className="flex flex-wrap gap-1.5 bg-[#012E20] p-1 rounded-[8px] border border-white/10">
                    {PILLARS.map((p, idx) => {
                      const active = idx === activePillarIdx;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActivePillarIdx(idx)}
                          className={`relative px-3 py-1.5 rounded-[6px] text-[11px] sm:text-xs font-bold transition-colors cursor-pointer ${
                            active ? "text-[#024430]" : "text-slate-200 hover:text-white"
                          }`}
                        >
                          {active && !reduceMotion && (
                            <motion.span
                              layoutId="hero-pillar-tab"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 bg-[#FFE7BB] rounded-[6px]"
                            />
                          )}
                          {active && reduceMotion && (
                            <span className="absolute inset-0 bg-[#FFE7BB] rounded-[6px]" />
                          )}
                          <span className="relative z-10">{p.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#AFEAE4]">
                    {activePillar.metric}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="grid sm:grid-cols-12 gap-4 items-center"
                  >
                    <div className="sm:col-span-6 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-[6px] bg-[#AFEAE4] text-[#024430] flex items-center justify-center shrink-0">
                          <ActiveIcon className="w-4 h-4" aria-hidden />
                        </div>
                        <h2 className="font-display text-sm sm:text-base font-bold text-[#FFE7BB]">
                          {activePillar.title}
                        </h2>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {activePillar.summary}
                      </p>
                      <Link
                        to={activePillar.link}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#AFEAE4] hover:text-[#FFE7BB] transition-colors pt-0.5"
                      >
                        <span>Explore Capabilities</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="sm:col-span-6 bg-[#012E20]/80 border border-white/10 rounded-[10px] p-2.5 flex items-center justify-center">
                      <ActiveGraphic className="w-full h-24 sm:h-28" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <FreeConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService="Website & Web App Development"
      />
    </section>
  );
}

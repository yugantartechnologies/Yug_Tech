import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SectionHeader } from "./ui";

/**
 * Reusable keyword-rich sections for SEO service landing pages.
 * Render them as `children` of ServicePageTemplate.
 */

const TOOL_GRID_COLUMNS = {
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/**
 * Adds a per-card ServiceBookingModal action to template `features`.
 * Booking title becomes `${prefix} - ${feature.title}` (same as the legacy pages).
 */
export const withBookingActions = (features, { prefix, icon, actionLabel }) =>
  features.map((feature) => ({
    ...feature,
    actionLabel,
    actionService: { title: `${prefix} - ${feature.title}`, icon },
  }));

/** Auto-rotating image slider used as the hero visual (keeps image alt text for SEO). */
export function HeroImageSlider({ slides }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goPrev = () =>
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#024430]/80 border border-white/25 text-white flex items-center justify-center text-lg font-bold opacity-0 group-hover/slide:opacity-100 focus-visible:opacity-100 hover:bg-[#066A4C] transition shadow-lg cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFEAE4]";

  return (
    <div className="w-full max-w-xl relative group text-left select-none">
      <div className="relative bg-[#024430] border border-[#066A4C] rounded-2xl shadow-xl overflow-hidden">
        <div className="relative h-64 sm:h-80 overflow-hidden bg-[#024430] group/slide">
          <img
            key={currentSlide}
            src={slides[currentSlide].url}
            alt={slides[currentSlide].alt || "Yugantar Technologies service delivery visual"}
            className="w-full h-full object-cover transition-all duration-700"
            width={1280}
            height={720}
            loading={currentSlide === 0 ? "eager" : "lazy"}
            decoding="async"
          />
          <button
            type="button"
            onClick={goPrev}
            className={`${arrowClass} left-3`}
            aria-label="Previous Slide"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={goNext}
            className={`${arrowClass} right-3`}
            aria-label="Next Slide"
          >
            ›
          </button>
        </div>

        <div className="flex items-center justify-center gap-1 py-2.5 bg-[#024430] border-t border-white/10">
          {slides.map((slide, idx) => (
            <button
              key={slide.url}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/70"
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === currentSlide ? "true" : undefined}
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide
                    ? "bg-[#FFE7BB] w-7"
                    : "bg-white/25 w-2 hover:bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tools / tech-stack chips grouped by category. Items: string | { name, icon }. */
export function ServiceToolsGrid({ title, groups, columns = 3 }) {
  return (
    <section className="py-14 sm:py-20 bg-brand-surface border-b border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader title={title} className="mb-10" />
        <div className={`grid gap-6 ${TOOL_GRID_COLUMNS[columns] || TOOL_GRID_COLUMNS[3]}`}>
          {Object.entries(groups).map(([category, items]) => (
            <div
              key={category}
              className="bg-white border border-brand-border p-6 rounded-2xl space-y-4 hover:border-brand-blue/40 hover:shadow-brand transition"
            >
              <h3 className="font-bold text-brand-blue border-b border-brand-border pb-3 text-xs uppercase tracking-wider font-mono">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {items.map((item) => {
                  const name = typeof item === "string" ? item : item.name;
                  return (
                    <span
                      key={name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-xl bg-brand-surface border border-brand-border text-brand-text font-medium"
                    >
                      {typeof item !== "string" && item.icon}
                      {name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Why partner with us" grid. Benefits: { title, desc, icon }. */
export function ServiceBenefitsGrid({ title, description, benefits }) {
  return (
    <section className="py-14 sm:py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader title={title} description={description} className="mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-brand-surface border border-brand-border p-6 rounded-2xl space-y-4 hover:border-brand-blue/40 hover:shadow-brand transition"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-50 border border-primary-100 text-brand-blue flex items-center justify-center [&_svg]:w-6 [&_svg]:h-6">
                {benefit.icon}
              </div>
              <h3 className="font-display font-bold text-brand-navy text-base">
                {benefit.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Internal-link cards for cross-service SEO. Links: { to, title, description }. */
export function ServiceInternalLinks({ title, description, links }) {
  return (
    <section className="py-14 sm:py-16 bg-brand-surface border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader title={title} description={description} size="sm" className="mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="p-5 bg-white rounded-2xl border border-brand-border hover:border-brand-blue/40 hover:shadow-brand transition text-left group"
            >
              <h3 className="font-display font-bold text-brand-navy text-base group-hover:text-brand-blue flex items-center justify-between">
                <span>{link.title}</span>
                <span className="text-sm text-brand-orange">→</span>
              </h3>
              <p className="text-xs text-brand-muted mt-1.5 leading-relaxed">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

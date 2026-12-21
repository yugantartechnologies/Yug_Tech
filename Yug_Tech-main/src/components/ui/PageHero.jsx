import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { buildBreadcrumbItems } from "../MetaTags";
import { ArchitecturalGridPattern, EditorialCornerGraphic } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Clean editorial inner-page hero band in Yugantar Logo Deep Navy (#03224B)
 * with mobile-friendly spacing, visible breadcrumbs, and subtle entrance motion.
 */
export default function PageHero({
  title,
  subtitle,
  description,
  bgImage,
  align = "center",
  showBreadcrumbs = true,
  className = "",
  children,
}) {
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const breadcrumbs = showBreadcrumbs ? buildBreadcrumbItems(location.pathname) : [];
  const alignment =
    align === "left" ? "text-left items-start" : "text-center items-center";

  const anim = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE },
        };

  return (
    <section
      className={`relative overflow-hidden bg-[#03224B] text-white pt-24 pb-10 sm:pt-32 sm:pb-16 border-b border-[#0862B1] ${className}`}
      style={
        bgImage
          ? {
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <div className="absolute inset-0 bg-[#03224B]/94" />
      <ArchitecturalGridPattern className="absolute inset-0 text-[#8CCAF7]/[0.07]" />
      <EditorialCornerGraphic className="hidden md:block absolute top-0 right-0 w-44 h-44 text-[#8CCAF7]/25 pointer-events-none" />

      <div
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3 sm:gap-4 ${alignment}`}
      >
        {showBreadcrumbs && breadcrumbs.length > 1 && (
          <nav aria-label="Breadcrumb" className="mb-0.5 max-w-full overflow-x-auto">
            <ol
              className={`flex flex-wrap items-center gap-1.5 text-xs text-slate-300 ${
                align === "left" ? "justify-start" : "justify-center"
              }`}
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="inline-flex items-center gap-1.5">
                    {idx > 0 && (
                      <ChevronRight className="w-3.5 h-3.5 text-[#8CCAF7]/70 shrink-0" aria-hidden />
                    )}
                    {isLast ? (
                      <span className="text-[#8CCAF7] font-semibold" aria-current="page">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link
                        to={crumb.path}
                        className="hover:text-[#F7A414] transition-colors"
                      >
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {subtitle && (
          <motion.div
            {...anim(0)}
            className="inline-flex px-3 py-1 bg-[#D8ECFF] text-[#03224B] rounded-[4px] text-[11px] sm:text-xs font-bold tracking-wide"
          >
            {subtitle}
          </motion.div>
        )}

        <motion.h1
          {...anim(0.06)}
          className="font-display text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.16] text-white max-w-4xl"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            {...anim(0.12)}
            className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl"
          >
            {description}
          </motion.p>
        )}

        {children}
      </div>
    </section>
  );
}

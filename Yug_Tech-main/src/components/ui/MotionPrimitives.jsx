import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Clean architectural scroll-triggered entrance.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  x = 0,
  duration = 0.55,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Container for staggered card/item grids.
 */
export function StaggerList({ children, className = "", stagger = 0.08 }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered child item inside StaggerList.
 */
export function StaggerCard({ children, className = "" }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Grounded, tactile card surface wrapper with restrained vertical hover elevation.
 */
export function Tilt3DCard({
  children,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={`relative h-full ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: EASE }}
      className={`relative h-full ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth vertical scroll-linked glide frame for agency photography and showcases.
 */
export function ParallaxDepthFrame({
  children,
  className = "",
  offset = 14,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth count-up metric when scrolled into view.
 */
export function AnimatedNumber({ value, suffix = "", prefix = "", durationMs = 1100 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion) {
      setDisplay(value);
      return undefined;
    }

    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
      setDisplay(value);
      return undefined;
    }

    let rafId;
    const start = performance.now();
    const isFloat = String(value).includes(".");

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numeric * eased;
      setDisplay(isFloat ? current.toFixed(1) : Math.round(current).toLocaleString("en-IN"));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(isFloat ? numeric.toFixed(1) : numeric.toLocaleString("en-IN"));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, durationMs, reduceMotion]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Subtle floating wrapper for editorial visual badges.
 */
export function FloatingAccent({ children, className = "", distance = 6, duration = 5 }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [-distance, distance, -distance] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Crisp editorial geometric corner graphic.
 */
export function EditorialCornerGraphic({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="96" cy="24" r="64" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" opacity="0.35" />
      <circle cx="96" cy="24" r="42" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <circle cx="96" cy="24" r="18" fill="currentColor" opacity="0.12" />
    </svg>
  );
}

/**
 * Subtle architectural grid surface texture for hero and CTA banners.
 */
export function ArchitecturalGridPattern({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      width="100%"
      height="100%"
    >
      <defs>
        <pattern
          id="yt-arch-grid"
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#yt-arch-grid)" />
    </svg>
  );
}

/**
 * Clean performance sparkline SVG graphic with scroll-triggered line draw.
 */
export function GrowthChartGraphic({ className = "", dark = false }) {
  const reduceMotion = useReducedMotion();
  const lineColor = dark ? "#8CCAF7" : "#03224B";
  const areaColor = dark ? "#8CCAF7" : "#0862B1";
  const dotFill = dark ? "#03224B" : "#FFFFFF";
  const endDotFill = dark ? "#F7A414" : "#0862B1";

  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={dark ? "ytGrowthAreaDark" : "ytGrowthArea"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={areaColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={areaColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M6 52 C28 50, 38 36, 58 38 C76 40, 88 24, 108 26 C128 28, 146 12, 174 8 L174 60 L6 60 Z"
        fill={`url(#${dark ? "ytGrowthAreaDark" : "ytGrowthArea"})`}
      />
      <motion.path
        d="M6 52 C28 50, 38 36, 58 38 C76 40, 88 24, 108 26 C128 28, 146 12, 174 8"
        stroke={lineColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={reduceMotion ? undefined : { pathLength: 0, opacity: 0.3 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <circle cx="58" cy="38" r="3.2" fill={dotFill} stroke={lineColor} strokeWidth="2" />
      <circle cx="108" cy="26" r="3.2" fill={dotFill} stroke={lineColor} strokeWidth="2" />
      <circle cx="174" cy="8" r="4" fill={endDotFill} stroke={lineColor} strokeWidth="2" />
    </svg>
  );
}

/**
 * Multi-layer 3D Isometric Digital Architecture SVG illustration.
 */
export function IsometricTechGraphic({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Base Isometric Platform */}
      <path
        d="M160 198 L36 138 L160 78 L284 138 Z"
        fill="#EAF2FB"
        stroke="#CBDCEE"
        strokeWidth="1.5"
      />
      <path
        d="M36 138 L160 198 L160 210 L36 150 Z"
        fill="#CBDCEE"
      />
      <path
        d="M284 138 L160 198 L160 210 L284 150 Z"
        fill="#B3CAE3"
      />

      {/* Middle Layer: Core Architecture Plane */}
      <motion.g
        animate={reduceMotion ? undefined : { y: [-3, 3, -3] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M160 156 L66 110 L160 64 L254 110 Z"
          fill="#03224B"
        />
        <path
          d="M66 110 L160 156 L160 164 L66 118 Z"
          fill="#021836"
        />
        <path
          d="M254 110 L160 156 L160 164 L254 118 Z"
          fill="#0862B1"
        />
        {/* Crisp UI Grid Lines on Plane */}
        <path
          d="M110 105 L160 80 L210 105 L160 130 Z"
          stroke="#8CCAF7"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity="0.7"
        />
      </motion.g>

      {/* Top Floating Isometric Dashboard Card */}
      <motion.g
        animate={reduceMotion ? undefined : { y: [-6, 2, -6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M160 112 L92 78 L160 44 L228 78 Z"
          fill="#FFFFFF"
          stroke="#03224B"
          strokeWidth="1.5"
        />
        {/* Isometric Bar Chart Pillars */}
        <path d="M132 82 L132 54 L144 48 L144 76 Z" fill="#EF8921" />
        <path d="M154 90 L154 44 L166 38 L166 84 Z" fill="#03224B" />
        <path d="M176 80 L176 58 L188 52 L188 74 Z" fill="#F7A414" stroke="#03224B" strokeWidth="1" />
      </motion.g>

      {/* Floating Accent Nodes */}
      <motion.circle
        cx="56"
        cy="74"
        r="7"
        fill="#8CCAF7"
        stroke="#03224B"
        strokeWidth="1.5"
        animate={reduceMotion ? undefined : { y: [-4, 4, -4] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="266"
        cy="80"
        r="9"
        fill="#F7A414"
        stroke="#03224B"
        strokeWidth="1.5"
        animate={reduceMotion ? undefined : { y: [4, -4, 4] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/**
 * Smooth rotating architectural orbit graphic for hero/process accents.
 */
export function ProcessOrbitGraphic({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.g
        style={{ originX: "90px", originY: "90px" }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="90"
          cy="90"
          r="76"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.4"
        />
        <circle cx="90" cy="14" r="4" fill="currentColor" opacity="0.8" />
        <circle cx="166" cy="90" r="3.5" fill="#EF8921" />
      </motion.g>
      <motion.g
        style={{ originX: "90px", originY: "90px" }}
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="90"
          cy="90"
          r="50"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.28"
        />
        <circle cx="40" cy="90" r="3.5" fill="#F7A414" />
      </motion.g>
      <circle cx="90" cy="90" r="20" fill="currentColor" opacity="0.1" />
    </svg>
  );
}

/**
 * Custom animated Social Media & Meta Campaign performance vector graphic.
 */
export function SocialCampaignGraphic({ className = "" }) {
  const reduceMotion = useReducedMotion();
  const bars = [
    { x: 24, h: 36, label: "IG", fill: "#8CCAF7" },
    { x: 64, h: 52, label: "FB", fill: "#5AAAE0" },
    { x: 104, h: 44, label: "IN", fill: "#F7A414" },
    { x: 144, h: 68, label: "ADS", fill: "#8CCAF7" },
  ];

  return (
    <svg viewBox="0 0 260 115" fill="none" aria-hidden="true" className={className}>
      {/* Horizontal subtle guide lines */}
      <line x1="16" y1="24" x2="244" y2="24" stroke="#8CCAF7" strokeOpacity="0.18" strokeDasharray="3 4" />
      <line x1="16" y1="54" x2="244" y2="54" stroke="#8CCAF7" strokeOpacity="0.18" strokeDasharray="3 4" />
      <line x1="16" y1="84" x2="244" y2="84" stroke="#8CCAF7" strokeOpacity="0.35" />

      {/* Animated channel bars */}
      {bars.map((bar, idx) => (
        <motion.rect
          key={bar.label}
          x={bar.x}
          y={84 - bar.h}
          width="22"
          height={bar.h}
          rx="4"
          fill={bar.fill}
          fillOpacity="0.9"
          style={{ originY: "84px" }}
          initial={reduceMotion ? undefined : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
        />
      ))}

      {/* Growth curve overlay */}
      <motion.path
        d="M28 70 C70 66, 94 42, 134 46 C172 50, 200 22, 238 16"
        stroke="#F7A414"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={reduceMotion ? undefined : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
      />
      <circle cx="134" cy="46" r="3.5" fill="#03224B" stroke="#F7A414" strokeWidth="2" />
      <circle cx="238" cy="16" r="4.5" fill="#F7A414" stroke="#03224B" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Custom animated Technical SEO & Core Web Vitals SVG score gauge graphic.
 */
export function SeoRadarGraphic({ className = "" }) {
  const reduceMotion = useReducedMotion();
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg viewBox="0 0 260 115" fill="none" aria-hidden="true" className={className}>
      {/* Circular Core Web Vitals Gauge */}
      <circle
        cx="58"
        cy="58"
        r={radius}
        stroke="#8CCAF7"
        strokeOpacity="0.2"
        strokeWidth="7"
      />
      <motion.circle
        cx="58"
        cy="58"
        r={radius}
        stroke="#8CCAF7"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={circumference}
        transform="rotate(-90 58 58)"
        initial={reduceMotion ? undefined : { strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: circumference * 0.08 }}
        transition={{ duration: 1.0, ease: EASE }}
      />
      <text
        x="58"
        y="62"
        textAnchor="middle"
        fill="#F7A414"
        fontSize="16"
        fontWeight="700"
        fontFamily="Manrope, sans-serif"
      >
        96%
      </text>

      {/* Keyword Ranking Signal Bars */}
      {[
        { y: 24, w: 118, label: "Technical SEO" },
        { y: 50, w: 102, label: "Google Maps" },
        { y: 76, w: 126, label: "Schema & Speed" },
      ].map((row, idx) => (
        <g key={row.label}>
          <rect x="114" y={row.y} width="130" height="10" rx="5" fill="#8CCAF7" fillOpacity="0.14" />
          <motion.rect
            x="114"
            y={row.y}
            width={row.w}
            height="10"
            rx="5"
            fill={idx === 1 ? "#F7A414" : "#8CCAF7"}
            style={{ originX: "114px" }}
            initial={reduceMotion ? undefined : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE }}
          />
        </g>
      ))}
    </svg>
  );
}

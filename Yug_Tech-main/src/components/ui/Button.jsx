import React from "react";
import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 font-bold rounded-[4px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.99] min-h-[44px]";

const variants = {
  primary:
    "bg-[#03224B] hover:bg-[#0862B1] text-white shadow-xs focus-visible:ring-[#03224B]",
  secondary:
    "bg-[#EAF2FB] hover:bg-[#CBDCEE] text-[#03224B] border border-[#CBDCEE] focus-visible:ring-[#03224B]",
  outline:
    "bg-transparent border border-[#03224B] text-[#03224B] hover:bg-[#EAF2FB] focus-visible:ring-[#03224B]",
  ghost:
    "bg-transparent text-[#03224B] hover:text-[#0862B1] hover:bg-[#EAF2FB]/60 focus-visible:ring-[#03224B]",
  dark:
    "bg-[#021836] hover:bg-[#03224B] text-white focus-visible:ring-[#03224B]",
};

const sizes = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-5 py-2.5",
  lg: "text-sm px-6 py-3.5",
};

/**
 * Shared CTA / action button aligned with Yugantar logo navy, royal blue & amber-orange palette.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  to,
  type = "button",
  className = "",
  fullWidth = false,
  ...props
}) {
  const classes = [
    base,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

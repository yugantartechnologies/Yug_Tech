import React from "react";
import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 font-bold rounded-[4px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.99] min-h-[44px]";

const variants = {
  primary:
    "bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] shadow-xs focus-visible:ring-[#024430]",
  secondary:
    "bg-[#E0F1F4] hover:bg-[#CDE2E7] text-[#024430] border border-[#CDE2E7] focus-visible:ring-[#024430]",
  outline:
    "bg-transparent border border-[#024430] text-[#024430] hover:bg-[#E0F1F4] focus-visible:ring-[#024430]",
  ghost:
    "bg-transparent text-[#024430] hover:text-[#066A4C] hover:bg-[#E0F1F4]/60 focus-visible:ring-[#024430]",
  dark:
    "bg-[#012E20] hover:bg-[#024430] text-[#FFE7BB] focus-visible:ring-[#024430]",
};

const sizes = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-5 py-2.5",
  lg: "text-sm px-6 py-3.5",
};

/**
 * Shared CTA / action button aligned with editorial deep-teal & cream aesthetic.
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

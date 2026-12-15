import React from "react";

/**
 * Editorial section header with thin horizontal title-line or crisp rectangular tag.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  size = "md",
  className = "",
  children,
}) {
  const isDark = tone === "dark";
  const alignment =
    align === "left"
      ? "text-left items-start"
      : align === "right"
        ? "text-right items-end"
        : "text-center items-center mx-auto";
  const titleSize =
    size === "sm"
      ? "text-xl sm:text-2xl md:text-[28px]"
      : "text-2xl sm:text-3xl md:text-[40px]";

  return (
    <div
      className={`flex flex-col gap-3 sm:gap-3.5 max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-3">
          {align === "left" && (
            <span
              className={`hidden sm:inline-block w-12 h-px ${
                isDark ? "bg-[#AFEAE4]/60" : "bg-[#8EA4AC]"
              }`}
              aria-hidden
            />
          )}
          <span
            className={`text-xs sm:text-sm font-semibold tracking-wide ${
              isDark ? "text-[#AFEAE4]" : "text-[#4E6770]"
            }`}
          >
            {eyebrow}
          </span>
          {align === "center" && (
            <span
              className={`hidden sm:inline-block w-10 h-px ${
                isDark ? "bg-[#AFEAE4]/60" : "bg-[#8EA4AC]"
              }`}
              aria-hidden
            />
          )}
        </div>
      )}

      {title && (
        <h2
          className={`font-display ${titleSize} font-bold tracking-tight leading-[1.18] ${
            isDark ? "text-[#FFE7BB]" : "text-[#024430]"
          }`}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
            isDark ? "text-slate-200" : "text-[#4E6770]"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}

      {children}
    </div>
  );
}

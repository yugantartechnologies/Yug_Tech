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
                isDark ? "bg-[#D8ECFF]/60" : "bg-[#7C95B0]"
              }`}
              aria-hidden
            />
          )}
          <span
            className={`text-xs sm:text-sm font-semibold tracking-wide ${
              isDark ? "text-[#8CCAF7]" : "text-[#4A627D]"
            }`}
          >
            {eyebrow}
          </span>
          {align === "center" && (
            <span
              className={`hidden sm:inline-block w-10 h-px ${
                isDark ? "bg-[#D8ECFF]/60" : "bg-[#7C95B0]"
              }`}
              aria-hidden
            />
          )}
        </div>
      )}

      {title && (
        <h2
          className={`font-display ${titleSize} font-bold tracking-tight leading-[1.18] ${
            isDark ? "text-white" : "text-[#03224B]"
          }`}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
            isDark ? "text-slate-200" : "text-[#4A627D]"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}

      {children}
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

const LOGO_SRC = "/yugantar-logo.jpg";

const sizeMap = {
  sm: "h-10 sm:h-11",
  md: "h-12 sm:h-14",
  lg: "h-16 sm:h-20",
};

/**
 * Official Yugantar Technologies Full Brand Logo Lockup.
 */
export default function LogoMark({
  size = "md",
  variant = "light",
  linkToHome = true,
  className = "",
}) {
  const heightClass = sizeMap[size] || sizeMap.md;
  const isDark = variant === "dark";

  const content = (
    <div
      className={`inline-flex items-center flex-shrink-0 transition-transform duration-200 group-hover:scale-[1.02] ${
        isDark ? "bg-white px-2.5 py-1.5 rounded-[8px] shadow-xs" : ""
      }`}
    >
      <img
        src={LOGO_SRC}
        alt="Yugantar Technologies"
        className={`${heightClass} w-auto object-contain select-none`}
        width={560}
        height={398}
        loading="eager"
        decoding="async"
      />
    </div>
  );

  const sharedClass = `inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03224B] rounded-[6px] ${className}`;

  if (linkToHome) {
    return (
      <Link
        to="/"
        className={sharedClass}
        title="Yugantar Technologies - Digital Marketing & IT Solutions in Ahmedabad"
      >
        {content}
      </Link>
    );
  }

  return <div className={sharedClass}>{content}</div>;
}

export { LOGO_SRC };

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQSection({
  title = "Frequently Asked Questions",
  items = [],
  schemaId = "page-faq-schema",
  isLight = true,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const validItems = items.filter((item) => item?.question && item?.answer);
    if (!validItems.length) return undefined;

    const payload = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: validItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };

    let faqScript = document.head.querySelector(`#${schemaId}`);
    if (!faqScript) {
      faqScript = document.createElement("script");
      faqScript.type = "application/ld+json";
      faqScript.id = schemaId;
      document.head.appendChild(faqScript);
    }
    faqScript.textContent = JSON.stringify(payload);

    return () => {
      const existingScript = document.head.querySelector(`#${schemaId}`);
      if (existingScript) existingScript.remove();
    };
  }, [items, schemaId]);

  if (!items.length) return null;

  return (
    <section
      className={`max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-12 rounded-[8px] border ${
        isLight
          ? "bg-white border-[#CDE2E7]"
          : "bg-[#024430] border-[#066A4C] text-white"
      }`}
    >
      <h2
        className={`font-display text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center tracking-tight ${
          isLight ? "text-[#024430]" : "text-[#FFE7BB]"
        }`}
      >
        {title}
      </h2>

      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-[8px] border transition-colors duration-200 overflow-hidden ${
                isOpen
                  ? isLight
                    ? "border-[#024430]/35 bg-[#E0F1F4]/60"
                    : "border-[#AFEAE4]/40 bg-white/10"
                  : isLight
                    ? "border-[#CDE2E7] bg-[#F7FAFB] hover:border-[#AFEAE4]"
                    : "border-white/15 bg-white/5 hover:border-white/25"
              }`}
            >
              <button
                type="button"
                id={`${schemaId}-question-${index}`}
                onClick={() => toggleIndex(index)}
                aria-expanded={isOpen}
                aria-controls={`${schemaId}-panel-${index}`}
                className="w-full flex items-center justify-between text-left p-5 min-h-[44px] font-bold text-sm sm:text-base transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#024430]"
              >
                <span
                  className={
                    isOpen
                      ? isLight
                        ? "text-[#024430]"
                        : "text-[#FFE7BB]"
                      : isLight
                        ? "text-[#1E2F36]"
                        : "text-white"
                  }
                >
                  {item.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-5 h-5 transition-transform duration-200 flex-shrink-0 ml-4 ${
                    isOpen
                      ? `${isLight ? "text-[#024430]" : "text-[#FFE7BB]"} rotate-180`
                      : isLight
                        ? "text-[#4E6770]"
                        : "text-white/70"
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`${schemaId}-panel-${index}`}
                  role="region"
                  aria-labelledby={`${schemaId}-question-${index}`}
                  className={`px-5 pb-5 pt-2 text-sm leading-relaxed border-t ${
                    isLight
                      ? "text-[#3D565F] border-[#CDE2E7]"
                      : "text-slate-200 border-white/10"
                  }`}
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

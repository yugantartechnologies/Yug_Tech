import React from "react";
import { PageHero } from "./ui";

/**
 * Backward-compatible page header. Delegates to shared PageHero.
 * Existing pages keep importing PageHeader without API changes.
 */
export default function PageHeader({ title, subtitle, bgImage, description, children }) {
  return (
    <PageHero
      title={title}
      subtitle={subtitle}
      description={description}
      bgImage={bgImage}
    >
      {children}
    </PageHero>
  );
}

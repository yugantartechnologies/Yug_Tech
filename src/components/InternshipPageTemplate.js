import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import InternshipModal from "./InternshipModal";
import { Button, PageHero, SectionHeader, StaggerList, StaggerCard, Tilt3DCard } from "./ui";

export const OFFICE_ADDRESS =
  "A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat 380052, India";

export const OFFICE_PHONES = [
  { label: "+91 9054372690", href: "tel:9054372690" },
  { label: "7859982605", href: "tel:7859982605" },
];

/**
 * Shared layout for the SEO internship detail pages
 * (Web Development / Python / Digital Marketing).
 *
 * Props
 * - title: SEO H1
 * - subtitle: short badge text shown above the H1
 * - description: hero paragraph
 * - heroIcon: optional JSX shown inside the badge
 * - specs: [{ label, value, icon: LucideIconComponent }]
 * - modules: [{ title, desc }]
 * - curriculumTitle / curriculumDescription: curriculum section header (#curriculum)
 * - projectsTitle / projectsDescription / projects: [{ title, desc, icon }]
 * - eligibilityTitle / eligibilityItems: [{ label, text }]
 * - locationLabel / locationIntro: label and lead-in text for the office address item
 * - helplineLabel: label above the phone numbers
 * - selectedProgram: { title, duration, skills } passed to InternshipModal
 * - applyLabel: hero primary CTA label
 * - syllabusLabel: hero secondary CTA label (links to #curriculum)
 * - submitLabel: bottom CTA label (defaults to applyLabel)
 * - crossLinksLabel / crossLinks: [{ label, to }]
 * - children: optional extra content rendered before cross-links
 */
export default function InternshipPageTemplate({
  title,
  subtitle,
  description,
  heroIcon,
  specs = [],
  modules = [],
  curriculumTitle,
  curriculumDescription,
  projectsTitle,
  projectsDescription,
  projects = [],
  eligibilityTitle,
  eligibilityItems = [],
  locationLabel = "Office Location",
  locationIntro = "In-person at our Memnagar office:",
  helplineLabel = "Have Questions?",
  selectedProgram,
  applyLabel,
  syllabusLabel = "View Learning Syllabus",
  submitLabel,
  crossLinksLabel = "Explore Related Opportunities",
  crossLinks = [],
  children,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  return (
    <div className="bg-brand-surface text-brand-text font-sans min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <PageHero
        title={title}
        description={description}
        subtitle={
          <span className="inline-flex items-center gap-2">
            {heroIcon}
            {subtitle}
          </span>
        }
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <Button size="lg" onClick={openModal} className="w-full sm:w-auto">
            {applyLabel}
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            size="lg"
            href="#curriculum"
            className="w-full sm:w-auto !bg-white/5 !text-white border border-white/25 hover:!bg-white/10 !shadow-none"
          >
            {syllabusLabel}
          </Button>
        </div>
      </PageHero>

      {/* Quick specs */}
      {specs.length > 0 && (
        <section className="bg-white border-b border-brand-border py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            {specs.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="p-4 bg-brand-surface rounded-2xl border border-brand-border"
              >
                {Icon && <Icon className="w-7 h-7 text-brand-blue mx-auto mb-2" />}
                <div className="text-xs text-brand-muted uppercase tracking-wider font-semibold">
                  {label}
                </div>
                <div className="font-display text-base sm:text-lg font-bold text-brand-navy">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Curriculum */}
      <section
        id="curriculum"
        className="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 w-full scroll-mt-24"
      >
        <SectionHeader
          eyebrow="Curriculum"
          title={curriculumTitle}
          description={curriculumDescription}
          className="mb-10 sm:mb-12"
        />

        <div className="space-y-4">
          {modules.map((m, idx) => (
            <div
              key={m.title}
              className="bg-white p-5 sm:p-6 rounded-2xl border border-brand-border shadow-sm hover:border-brand-cyan hover:shadow-brand transition-all flex flex-col md:flex-row md:items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-brand-blue font-display font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-navy mb-1">
                  {m.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects & workflow */}
      {projects.length > 0 && (
        <section className="bg-brand-navy text-white py-14 sm:py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <SectionHeader
              tone="dark"
              eyebrow="Projects"
              title={projectsTitle}
              description={projectsDescription}
              className="mb-10 sm:mb-12"
            />

            <StaggerList className="grid sm:grid-cols-3 gap-6">
              {projects.map(({ title: projectTitle, desc, icon: Icon }) => (
                <StaggerCard key={projectTitle}>
                  <Tilt3DCard
                    className="bg-brand-deepnavy/60 p-6 rounded-2xl border border-white/10 hover:border-brand-cyan/40 transition-colors h-full preserve-3d"
                    maxTilt={7}
                  >
                    {Icon && <Icon className="w-8 h-8 text-brand-cyan mb-3 pop-3d-sm" />}
                    <h3 className="font-display font-bold text-white text-base mb-2">
                      {projectTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {desc}
                    </p>
                  </Tilt3DCard>
                </StaggerCard>
              ))}
            </StaggerList>
          </div>
        </section>
      )}

      {/* Eligibility & how to apply */}
      <section className="py-14 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-brand-border shadow-sm space-y-6">
          <h2 className="font-display text-fluid-2xl sm:text-fluid-3xl font-extrabold text-brand-navy">
            {eligibilityTitle}
          </h2>

          <div className="space-y-3 text-sm text-brand-muted leading-relaxed">
            {eligibilityItems.map(({ label, text }) => (
              <p key={label}>
                • <strong className="text-brand-navy">{label}:</strong> {text}
              </p>
            ))}
            <p>
              • <strong className="text-brand-navy">{locationLabel}:</strong>{" "}
              {locationIntro} <em>{OFFICE_ADDRESS}</em>.
            </p>
          </div>

          <div className="pt-4 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs text-brand-muted uppercase tracking-wider font-semibold">
                {helplineLabel}
              </p>
              <p className="text-base font-bold text-brand-navy flex items-center gap-2 flex-wrap">
                <PhoneCall className="w-4 h-4 text-brand-blue" />
                {OFFICE_PHONES.map((phone, idx) => (
                  <React.Fragment key={phone.href}>
                    {idx > 0 && <span className="text-slate-300">/</span>}
                    <a
                      href={phone.href}
                      className="hover:text-brand-blue transition-colors"
                    >
                      {phone.label}
                    </a>
                  </React.Fragment>
                ))}
              </p>
            </div>
            <Button size="lg" onClick={openModal} className="w-full sm:w-auto">
              {submitLabel || applyLabel}
            </Button>
          </div>
        </div>
      </section>

      {children}

      {/* Cross links */}
      {crossLinks.length > 0 && (
        <section className="py-10 bg-white border-t border-brand-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-muted font-semibold mb-4">
              {crossLinksLabel}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              {crossLinks.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  className="px-4 py-2 bg-brand-surface rounded-lg border border-brand-border text-brand-navy hover:text-brand-blue hover:border-brand-cyan font-medium transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <InternshipModal
        internship={selectedProgram}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Footer />
    </div>
  );
}

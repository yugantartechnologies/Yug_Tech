import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  Clock,
  Monitor,
  Users,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import EnrollmentModal from "./EnrollmentModal";
import FAQSection from "./FAQSection";
import { PageHero, SectionHeader, Button, StaggerList, StaggerCard, Tilt3DCard } from "./ui";

const RELATED_COURSES = [
  { title: "Full Stack Development (MERN)", path: "/courses/full-stack-mern" },
  { title: "Python Development", path: "/courses/python-development" },
  { title: "Java Full Stack", path: "/courses/java-full-stack" },
  { title: "UI/UX Design", path: "/courses/ui-ux-design" },
  { title: "Data Science & AI/ML", path: "/courses/data-science-ai-ml" },
  { title: "Mobile App Development", path: "/courses/mobile-app-development" },
  { title: "Digital Marketing", path: "/courses/digital-marketing" },
];

/**
 * Shared course detail layout. Pass existing course content as props —
 * preserves enrollment modal, FAQ schema, and syllabus links.
 */
export default function CoursePageTemplate({
  course,
  subtitle,
  bgImage,
  faqItems = [],
  faqSchemaId = "course-faq-schema",
  technologiesHeading = "Technologies You'll Learn",
  relatedCourses,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mode =
    course.mode ||
    course.stats?.find((s) => s.label === "Mode")?.value ||
    "Online / Offline";
  const enrolled =
    course.stats?.find((s) => /enrolled|students/i.test(s.label))?.value ||
    "250+";

  const related = (relatedCourses || RELATED_COURSES).filter(
    (c) => c.title !== course.title
  ).slice(0, 4);

  const enrollmentCourse = {
    title: course.title,
    icon: "💻",
    duration: course.duration,
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-text font-sans">
      <Navbar />

      <PageHero
        title={course.title}
        subtitle={subtitle}
        description={course.description}
        bgImage={bgImage}
      />

      <main className="flex-grow pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 sm:-mt-8 relative z-10">
          {/* Overview */}
          <section className="bg-white border border-brand-border rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm mb-8 sm:mb-10">
            <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 mb-8 sm:mb-10">
              {course.icon && (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-brand-lightorange border border-orange-200 text-brand-orange flex items-center justify-center shrink-0 [&_svg]:w-10 [&_svg]:h-10">
                  {course.icon}
                </div>
              )}
              <div className="text-center lg:text-left min-w-0">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy mb-3">
                  {course.title}
                </h2>
                <p className="text-brand-muted text-sm sm:text-base leading-relaxed max-w-2xl">
                  {course.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 sm:mb-10">
              {[
                { label: "Duration", value: course.duration, Icon: Clock },
                { label: "Mode", value: mode, Icon: Monitor },
                { label: "Students Enrolled", value: enrolled, Icon: Users },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-xl bg-brand-surface border border-brand-border"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary-50 border border-primary-100 text-brand-blue flex items-center justify-center shrink-0">
                    <stat.Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-muted font-medium">
                      {stat.label}
                    </p>
                    <p className="text-lg font-bold text-brand-navy">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {course.features?.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-bold text-brand-navy mb-4">
                  Key Features
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-brand-surface border border-brand-border"
                    >
                      <CheckCircle className="w-5 h-5 text-brand-orange shrink-0" />
                      <span className="text-sm text-brand-text font-medium">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Technologies */}
          {course.technologies?.length > 0 && (
            <section className="bg-white border border-brand-border rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm mb-8 sm:mb-10">
              <SectionHeader
                eyebrow="Curriculum Stack"
                title={technologiesHeading}
                size="sm"
                className="mb-8"
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {course.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center p-4 sm:p-5 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-blue/40 hover:bg-white transition"
                  >
                    {typeof tech.icon === "string" ? (
                      <img
                        src={tech.icon}
                        alt={`${tech.name} logo`}
                        className="w-10 h-10 sm:w-12 sm:h-12 mb-3 object-contain"
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const initial = (tech.name || "?").charAt(0).toUpperCase();
                          const fill = encodeURIComponent(tech.color || "#1D4ED8");
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='${fill}'/><text x='50%' y='54%' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-size='22' font-weight='700' fill='white'>${initial}</text></svg>`;
                        }}
                      />
                    ) : (
                      <div
                        className="mb-3 [&_svg]:w-10 [&_svg]:h-10 sm:[&_svg]:w-12 sm:[&_svg]:h-12"
                        style={tech.color ? { color: tech.color } : undefined}
                      >
                        {tech.icon}
                      </div>
                    )}
                    <span className="text-xs sm:text-sm font-semibold text-brand-navy text-center">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Syllabus */}
          {course.syllabus?.length > 0 && (
            <section className="bg-white border border-brand-border rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm mb-8 sm:mb-10">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-100 text-brand-blue flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-navy">
                  Course Syllabus
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                {course.syllabus.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl bg-brand-surface border border-brand-border"
                  >
                    <span className="w-8 h-8 rounded-lg bg-brand-orange text-white text-sm font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm text-brand-text pt-1">{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Career outcomes */}
          {course.careerOpportunities?.length > 0 && (
            <section className="bg-white border border-brand-border rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm mb-8 sm:mb-10">
              <SectionHeader
                eyebrow="Outcomes"
                title="Career Opportunities"
                size="sm"
                className="mb-8"
              />
              <StaggerList className="grid md:grid-cols-2 gap-4 sm:gap-5">
                {course.careerOpportunities.map((opportunity) => (
                  <StaggerCard key={opportunity.title}>
                    <Tilt3DCard
                      className="p-5 sm:p-6 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-navy/35 hover:bg-white transition-colors h-full preserve-3d"
                      maxTilt={6}
                    >
                      <div className="flex items-center gap-3 mb-3 [&_svg]:w-7 [&_svg]:h-7 [&_svg]:text-brand-orange pop-3d-sm">
                        {opportunity.icon}
                        <h3 className="font-display font-bold text-brand-navy">
                          {opportunity.title}
                        </h3>
                      </div>
                      <p className="text-sm text-brand-muted leading-relaxed">
                        {opportunity.description}
                      </p>
                    </Tilt3DCard>
                  </StaggerCard>
                ))}
              </StaggerList>
            </section>
          )}

          {/* Prerequisites */}
          {course.prerequisites && (
            <section className="bg-white border border-brand-border rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm mb-8 sm:mb-10">
              <h3 className="font-display text-xl font-bold text-brand-navy mb-3">
                Prerequisites
              </h3>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                {course.prerequisites}
              </p>
            </section>
          )}

          {/* Enrollment CTA */}
          <section className="relative overflow-hidden rounded-[12px] bg-[#024430] text-white p-8 sm:p-12 text-center mb-8 sm:mb-10">
            <h3 className="relative font-display text-2xl sm:text-3xl font-bold text-[#FFE7BB] mb-3">
              Ready to Start Your Journey?
            </h3>
            <p className="relative text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Join thousands of students who built their careers with YugAntar
              Technologies.
            </p>
            <div className="relative flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto">
              <Button
                type="button"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => setIsModalOpen(true)}
              >
                Enroll Now
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                to="/courses"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Back to Courses
              </Button>
            </div>
          </section>

          {/* Related courses */}
          {related.length > 0 && (
            <section className="mb-4">
              <h3 className="font-display text-lg sm:text-xl font-bold text-brand-navy mb-4">
                Related Courses
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {related.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="p-4 rounded-xl bg-white border border-brand-border hover:border-brand-blue/40 text-sm font-semibold text-brand-navy hover:text-brand-blue transition min-h-[52px] flex items-center"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14">
          <FAQSection
            items={faqItems}
            schemaId={faqSchemaId}
            isLight
            themeColor="orange"
          />
        </div>
      </main>

      <EnrollmentModal
        course={enrollmentCourse}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Footer />
    </div>
  );
}

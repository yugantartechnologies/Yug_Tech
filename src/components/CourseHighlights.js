import React from "react";
import { Link } from "react-router-dom";
import { Code2, Palette, LineChart, Terminal, ArrowRight } from "lucide-react";
import { Button, Reveal, StaggerList, StaggerCard, Tilt3DCard } from "./ui";

export default function CourseHighlights() {
  const popularCourses = [
    {
      title: "Full Stack Development (MERN)",
      description:
        "Master MongoDB, Express.js, React, and Node.js with production REST APIs and live cloud deployment.",
      icon: Code2,
      duration: "6 Months",
      projects: "5+ Live Projects",
      link: "/courses/full-stack-mern",
    },
    {
      title: "Python Full Stack & AI/ML",
      description:
        "Learn Python from core logic to Django/FastAPI backend systems, databases, and machine learning workflows.",
      icon: Terminal,
      duration: "6 Months",
      projects: "4+ Live Projects",
      link: "/courses/python-development",
    },
    {
      title: "UI/UX Product Design & Figma",
      description:
        "Create human-centered interfaces, design systems, wireframes, and interactive prototypes in Figma.",
      icon: Palette,
      duration: "3 Months",
      projects: "6+ Portfolio Case Studies",
      link: "/courses/ui-ux-design",
    },
    {
      title: "Digital Marketing & SEO",
      description:
        "Master technical SEO, Google Business Profile optimization, Meta & Google Ads, and conversion analytics.",
      icon: LineChart,
      duration: "3 Months",
      projects: "Live Ad Campaigns",
      link: "/courses/digital-marketing",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white text-[#1E2F36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-[#8EA4AC]" aria-hidden />
              <span className="text-sm font-medium text-[#4E6770]">
                Training &amp; Internships
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-bold text-[#024430] leading-tight">
              Industry-Oriented Tech Programs
            </h2>
          </div>

          <Button to="/courses" variant="outline" size="md">
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Reveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularCourses.map((course) => {
            const Icon = course.icon;
            return (
              <StaggerCard key={course.title}>
                <Tilt3DCard>
                  <article className="relative overflow-hidden h-full bg-white border border-[#CDE2E7] hover:border-[#024430]/35 rounded-[10px] p-6 transition-all duration-200 hover:shadow-[0_14px_30px_rgba(14,41,50,0.08)] flex flex-col justify-between group">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[#024430] transition-all duration-300 ease-out"
                    />
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-[8px] bg-[#E0F1F4] border border-[#CDE2E7] text-[#024430] flex items-center justify-center group-hover:bg-[#024430] group-hover:text-[#FFE7BB] group-hover:scale-105 transition-all duration-200">
                          <Icon className="w-5 h-5" aria-hidden />
                        </div>
                        <span className="text-xs font-bold text-[#024430] bg-[#E0F1F4] px-2.5 py-1 rounded-[4px]">
                          {course.duration}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold mb-2.5 text-[#024430]">
                        {course.title}
                      </h3>

                      <p className="text-sm text-[#4E6770] leading-relaxed mb-5">
                        {course.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#ECF1F2] flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#066A4C]">
                        {course.projects}
                      </span>

                      <Link
                        to={course.link}
                        className="text-xs font-bold text-[#024430] hover:text-[#066A4C] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Syllabus</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </article>
                </Tilt3DCard>
              </StaggerCard>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}

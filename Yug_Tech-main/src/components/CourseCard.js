import React from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { FaCode, FaReact, FaPython, FaJava, FaBullhorn, FaBrain } from "react-icons/fa";
import { SiFigma } from "react-icons/si";

export default function CourseCard({ course, onEnroll }) {
  const getCourseSlug = (title) => {
    const slugs = {
      "Full Stack Development (MERN)": "full-stack-mern",
      "Python Development": "python-development",
      "Java Full Stack": "java-full-stack",
      "UI/UX Design": "ui-ux-design",
      "Data Science & AI/ML": "data-science-ai-ml",
      "Mobile App Development": "mobile-app-development",
      "Digital Marketing": "digital-marketing",
    };

    return (
      slugs[title] ||
      title
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
    );
  };

  const getTechIcon = (title) => {
    if (title.includes("MERN") || title.includes("Full Stack")) return <FaReact className="w-6 h-6" />;
    if (title.includes("UI/UX")) return <SiFigma className="w-6 h-6" />;
    if (title.includes("Digital Marketing")) return <FaBullhorn className="w-6 h-6" />;
    if (title.includes("Python")) return <FaPython className="w-6 h-6" />;
    if (title.includes("Java")) return <FaJava className="w-6 h-6" />;
    if (title.includes("Data Science") || title.includes("AI")) return <FaBrain className="w-6 h-6" />;
    return <FaCode className="w-6 h-6" />;
  };

  return (
    <article className="relative overflow-hidden group bg-white border border-[#CBDCEE] hover:border-[#03224B]/35 rounded-[10px] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(3,34,75,0.08)] flex flex-col h-full">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[#03224B] transition-all duration-300 ease-out"
      />
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="w-12 h-12 rounded-[8px] bg-[#EAF2FB] border border-[#CBDCEE] text-[#03224B] flex items-center justify-center group-hover:bg-[#03224B] group-hover:text-[#F7A414] group-hover:scale-105 transition-all duration-200">
          {getTechIcon(course.title)}
        </div>
        <div className="flex items-center gap-2">
          {course.popular && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-[4px] bg-[#D8ECFF] text-[#03224B]">
              Popular
            </span>
          )}
          <span className="text-xs font-bold px-2.5 py-1 rounded-[4px] bg-[#F5F8FC] border border-[#CBDCEE] text-[#03224B]">
            {course.duration}
          </span>
        </div>
      </div>

      <h3 className="font-display text-xl font-bold text-[#03224B] mb-2.5">
        {course.title}
      </h3>

      <p className="text-sm text-[#4A627D] mb-5 leading-relaxed">
        {course.description}
      </p>

      <ul className="space-y-2 mb-6 flex-grow">
        {course.features.slice(0, 4).map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2F4866]">
            <Check className="w-4 h-4 text-[#0862B1] shrink-0 mt-0.5" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
        {course.features.length > 4 && (
          <li className="text-xs text-[#4A627D] font-semibold pl-6">
            + {course.features.length - 4} more modules
          </li>
        )}
      </ul>

      <div className="pt-4 border-t border-[#E6EEF7] space-y-2.5 mt-auto">
        <button
          type="button"
          onClick={() => onEnroll && onEnroll(course)}
          className="w-full py-3 bg-[#03224B] hover:bg-[#0862B1] text-white font-bold text-xs sm:text-sm rounded-[4px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Enroll / Book Free Demo</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <Link
          to={`/courses/${getCourseSlug(course.title)}`}
          className="w-full py-2.5 border border-[#CBDCEE] hover:border-[#03224B] text-[#03224B] font-semibold text-xs rounded-[4px] hover:bg-[#EAF2FB]/60 transition-colors flex items-center justify-center gap-1.5"
        >
          <span>View Curriculum</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

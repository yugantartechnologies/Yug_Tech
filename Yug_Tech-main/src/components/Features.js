import React from "react";
import {
  BookOpen,
  Award,
  Code2,
  Briefcase,
  Layers,
  ShieldCheck,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Industry-Standard Engineering",
      desc: "Production-grade coding standards, clean Git workflows, automated testing, and scalable cloud architecture.",
      icon: <Code2 className="w-5 h-5" />,
    },
    {
      title: "Senior Technical Mentorship",
      desc: "Direct guidance from seasoned software architects and digital marketers with 8+ years of industry experience.",
      icon: <Award className="w-5 h-5" />,
    },
    {
      title: "Live Production Systems",
      desc: "Gain real-world experience by building and deploying live client applications with real databases and payments.",
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      title: "Dedicated Hiring Network",
      desc: "Resume optimization, technical mock interviews, and direct interviews with partner IT companies in Ahmedabad.",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      title: "Structured Office Environment",
      desc: "Hands-on team collaboration at our Sanskrit Galleria, Gurukul Road, Memnagar office in Ahmedabad.",
      icon: <Layers className="w-5 h-5" />,
    },
    {
      title: "Transparent & Agile Execution",
      desc: "Clear sprint milestones, weekly progress reports, and reliable communication across every engagement.",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
  ];

  return (
    <section
      id="features"
      className="py-16 sm:py-24 bg-white text-[#13263E] border-b border-[#CBDCEE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#7C95B0]" aria-hidden />
            <span className="text-xs sm:text-sm font-medium text-[#4A627D]">
              Agency Standards
            </span>
            <span className="w-8 h-px bg-[#7C95B0]" aria-hidden />
          </div>

          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#03224B] leading-tight">
            Why Businesses &amp; Talent Choose Yugantar Technologies
          </h2>

          <p className="mt-4 text-[#4A627D] text-sm sm:text-base leading-relaxed">
            We align business software execution with measurable digital marketing
            growth and hands-on engineering mentorship in Ahmedabad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-[#F5F8FC] hover:bg-white border border-[#CBDCEE] hover:border-[#03224B]/35 rounded-[8px] p-6 sm:p-7 transition-all duration-200 hover:shadow-[0_12px_28px_rgba(3,34,75,0.07)] flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-[8px] bg-[#EAF2FB] border border-[#CBDCEE] text-[#03224B] flex items-center justify-center mb-5 group-hover:bg-[#03224B] group-hover:text-[#F7A414] transition-colors">
                  {f.icon}
                </div>

                <h3 className="font-display text-lg font-bold text-[#03224B] mb-2.5">
                  {f.title}
                </h3>

                <p className="text-sm text-[#4A627D] leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

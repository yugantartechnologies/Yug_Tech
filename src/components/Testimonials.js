import React from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { Reveal, StaggerList, StaggerCard, Tilt3DCard } from "./ui";

export default function Testimonials() {
  const reviews = [
    {
      name: "Shrusti Patel",
      role: "MERN Stack Intern & Developer",
      tag: "Intern Alumni",
      body: "I had a great experience during my internship at Yugantar Technologies. The teaching style was structured and practical, with hands-on practice on real client modules.",
      rating: 5,
      initial: "SP",
    },
    {
      name: "Laxman Chaudhary",
      role: "UI/UX & Growth Specialist",
      tag: "Course Student",
      body: "Practical UI/UX and Digital Marketing training in Ahmedabad. Portfolio building support and real client case studies made the training genuinely job-ready.",
      rating: 5,
      initial: "LC",
    },
    {
      name: "Aesha Patel",
      role: "Product Designer",
      tag: "UI/UX Student",
      body: "The training at Sanskrit Galleria, Memnagar is completely hands-on with real software prototypes rather than outdated theory.",
      rating: 5,
      initial: "AP",
    },
    {
      name: "Mihir Gajar",
      role: "Python Backend Developer",
      tag: "Python Student",
      body: "Doing the Python development course here gave me strong confidence in database design, Django REST frameworks, and clean code principles.",
      rating: 5,
      initial: "MG",
    },
    {
      name: "Khushal Choudary",
      role: "Full-Stack Web Designer",
      tag: "Web Design Student",
      body: "The institute provides practical Figma training along with on-page SEO audits and performance marketing analytics. Highly valuable for building client sites.",
      rating: 5,
      initial: "KC",
    },
    {
      name: "Kunal Shah",
      role: "Software Engineer",
      tag: "Engineering Student",
      body: "Building a complete React and Node.js application from scratch gave me the practical coding confidence needed to clear technical interviews.",
      rating: 5,
      initial: "KS",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 bg-[#F7FAFB] text-[#1E2F36] border-t border-b border-[#CDE2E7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#8EA4AC]" aria-hidden />
            <span className="text-sm font-medium text-[#4E6770]">
              Client &amp; Alumni Feedback
            </span>
            <span className="w-8 h-px bg-[#8EA4AC]" aria-hidden />
          </div>
          <h2 className="font-display text-3xl sm:text-[38px] font-bold text-[#024430] leading-tight mb-3">
            What Our Students &amp; Clients Say
          </h2>
          <p className="text-sm sm:text-base text-[#4E6770]">
            Real feedback from developers and interns who built live software
            and digital growth projects with Yugantar Technologies.
          </p>
        </Reveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <StaggerCard key={r.name}>
              <Tilt3DCard maxTilt={5}>
                <article className="h-full bg-white border border-[#CDE2E7] hover:border-[#AFEAE4] rounded-[8px] p-6 sm:p-7 transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(14,41,50,0.09)] flex flex-col justify-between preserve-3d">
                  <div>
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <div
                        className="flex items-center gap-1 text-amber-500"
                        aria-label={`${r.rating} out of 5 stars`}
                      >
                        {[...Array(r.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-amber-400 text-amber-500"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-[#4E6770] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#066A4C]" />
                        Project Alumni
                      </span>
                    </div>

                    <p className="text-sm text-[#3D565F] leading-relaxed mb-6">
                      “{r.body}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#ECF1F2] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[#024430] text-[#FFE7BB] font-bold text-xs flex items-center justify-center shrink-0 pop-3d-sm">
                        {r.initial}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-sm text-[#024430] truncate">
                          {r.name}
                        </h3>
                        <p className="text-xs text-[#4E6770] truncate">{r.role}</p>
                      </div>
                    </div>

                    <span className="text-[11px] font-bold text-[#024430] bg-[#E0F1F4] px-2.5 py-1 rounded-[4px] shrink-0 whitespace-nowrap">
                      {r.tag}
                    </span>
                  </div>
                </article>
              </Tilt3DCard>
            </StaggerCard>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}

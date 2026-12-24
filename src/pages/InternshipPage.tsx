import React from 'react';
import { Check, Clock, Monitor, GraduationCap } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { InternshipForm } from '../components/InternshipForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const InternshipPage: React.FC = () => {
  const { data } = useSite();
  const internship = data?.settings?.internship;
  const domains = data?.domains || [];
  const internshipFaqs = (data?.faqs || []).filter((f) => f.category.toLowerCase().includes('intern'));

  const fallbackFaqs = [
    {
      question: 'Does this internship align with college NEP guidelines?',
      answer:
        'Our structured 3-month project-based tracks follow practical experiential learning formats suited to higher-education requirements. Formal academic credit recognition depends on your parent college or university evaluation rules.',
    },
    {
      question: 'Who is eligible to apply?',
      answer:
        'Students pursuing BCA, MCA, B.Tech, BE, B.Sc (IT), or Diploma in IT/CS—as well as fresh graduates—can submit an application online.',
    },
    {
      question: 'Will I receive a completion certificate?',
      answer:
        'Yes. Interns who successfully finish assigned deliverables and mentor reviews receive a project completion certificate.',
    },
  ];

  return (
    <>
      <SeoHead routePath="/internship" />

      <section className="relative bg-white text-[#032249] pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 w-[560px] h-[360px] rounded-full bg-[#0679CE]/[0.12] blur-[140px]" />
        <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">
              <GraduationCap className="w-4 h-4" />
              <span>Internship Program</span>
            </div>
            <h1 className="font-display text-[32px] sm:text-5xl md:text-[56px] font-semibold tracking-[-0.04em] sm:tracking-[-0.045em] leading-[1.07] sm:leading-[1.03]">
              {internship?.headline || 'Bridge Classroom Learning with Live Industry Experience.'}
            </h1>
            <p className="text-lg text-[#4A6280] leading-relaxed max-w-2xl">{internship?.description}</p>
            <div className="flex flex-wrap gap-3.5 pt-1">
              {internship?.duration && (
                <div className="rounded-full px-4 py-2 bg-[#EDF6FD] border border-[#032249]/15 inline-flex items-center gap-2 text-sm text-[#032249]">
                  <Clock className="w-4 h-4 text-[#0679CE]" /> Duration: {internship.duration}
                </div>
              )}
              {internship?.mode && (
                <div className="rounded-full px-4 py-2 bg-[#EDF6FD] border border-[#B8DCF8] inline-flex items-center gap-2 text-sm text-[#0679CE]">
                  <Monitor className="w-4 h-4" /> {internship.mode}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="group rounded-2xl overflow-hidden border border-[#032249]/12 bg-white p-2 shadow-card">
              <div className="aspect-[16/10] overflow-hidden rounded-xl yt-img-hover bg-[#032249]">
                <img src={internship?.imageUrl || '/images/internship-workspace.jpg'} alt="Internship program workspace at Yugantar Technologies" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-16 sm:py-24 border-b border-[#032249]/[0.08]">
        <div className="site-container">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Available Tracks</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#032249] tracking-tight">Internship Domains.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domains.map((domain, idx) => (
              <Reveal key={domain.id} delay={idx * 0.05}>
                <div className="group h-full rounded-2xl border border-[#032249]/10 bg-white p-8 flex flex-col yt-card-hover">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs font-semibold text-[#F29619]">{String(idx + 1).padStart(2, '0')}</span>
                    {domain.duration && (
                      <span className="rounded-full px-3 py-1 bg-[#EDF6FD] border border-[#B8DCF8] font-mono text-[11px] text-[#0679CE]">
                        {domain.duration}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#032249] group-hover:text-[#0679CE] transition-colors">{domain.title}</h3>
                  <p className="mt-3 text-sm text-[#4A6280] leading-relaxed flex-1">{domain.summary}</p>
                  {domain.skills.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {domain.skills.map((s) => (
                        <span key={s} className="rounded-full px-2.5 py-1 text-[11px] bg-[#EDF6FD] border border-[#032249]/12 text-[#334B6B]">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                  {domain.eligibility && (
                    <p className="mt-5 pt-4 border-t border-[#032249]/10 text-xs text-[#5A7290]">
                      <strong className="text-[#032249]">Eligibility:</strong> {domain.eligibility}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 border-b border-[#032249]/[0.08]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Training Approach</span>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#032249] mb-8">Structured Around Practical Execution.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {(internship?.highlights || []).map((h) => (
                <div key={h.title} className="rounded-2xl bg-white border border-[#032249]/10 p-6">
                  <h3 className="font-display font-medium text-lg text-white">{h.title}</h3>
                  <p className="mt-2 text-sm text-[#4A6280] leading-relaxed">{h.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-navy-grid text-white p-9 flex flex-col justify-center">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F29619]">Eligibility</span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white mb-6">Who Can Apply?</h3>
            <ul className="space-y-4">
              {(internship?.eligibility || []).map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/85 leading-relaxed">
                  <Check className="w-4 h-4 text-[#F29619] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="apply" className="bg-ice-grid py-24 border-b border-[#032249]/[0.08] scroll-mt-24">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#032249]/10 p-6 sm:p-8 md:p-10">
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Online Application</span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#032249]">Apply for the Internship Program</h2>
              <p className="mt-2 text-sm text-[#4A6280]">
                Submit your details below and our mentorship team in Ahmedabad will review your application and respond shortly.
              </p>
            </div>
            <InternshipForm domains={domains} />
          </div>

          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Internship FAQs</span>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#032249] mb-5">Common Questions</h3>
            <FaqAccordion items={internshipFaqs.length > 0 ? internshipFaqs : fallbackFaqs} />
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
};

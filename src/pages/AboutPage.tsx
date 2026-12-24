import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { VisionMissionSection } from '../components/VisionMissionSection';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const AboutPage: React.FC = () => {
  const { data } = useSite();
  const about = data?.settings?.about;
  const why = data?.settings?.whyChooseUs;

  return (
    <>
      <SeoHead routePath="/about" />

      <section className="relative bg-white text-[#032249] pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 w-[620px] h-[420px] rounded-full bg-[#0679CE]/[0.1] blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/4 bottom-0 w-[380px] h-[220px] rounded-full bg-[#F29619]/[0.08] blur-[110px]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(3,34,73,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(3,34,73,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top_left,black_35%,transparent_80%)]"
        />

        <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-6">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              About Yugantar Technologies
            </span>
            <h1 className="font-display text-[32px] sm:text-5xl md:text-[58px] font-semibold tracking-[-0.04em] sm:tracking-[-0.042em] leading-[1.08] sm:leading-[1.04] text-[#032249]">
              Building Smart Software,{' '}
              <span className="text-[#0679CE] whitespace-nowrap">Strong Brands</span> &amp;{' '}
              <span className="relative inline-block whitespace-nowrap">
                Future Talent.
                <span className="absolute -bottom-1 left-0 right-0 h-[4px] rounded-full bg-[#F29619]/90" />
              </span>
            </h1>
            <p className="mt-7 text-base sm:text-lg text-[#4A6280] leading-[1.75] max-w-2xl">
              {about?.heroSubtitle ||
                'Headquartered in Memnagar, Ahmedabad, Yugantar Technologies unites digital marketing, custom software engineering, and practical IT mentorship under one roof.'}
            </p>
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
              <Link
                to="/services"
                className="yt-btn-shine group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#032249] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(3,34,73,0.45)] transition-all duration-300 hover:bg-[#0679CE] hover:-translate-y-0.5"
              >
                Explore Our Services
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#032249]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#032249] transition-all duration-300 hover:border-[#F29619] hover:text-[#F29619] hover:-translate-y-0.5"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#032249]/12 bg-white/95 backdrop-blur-sm p-7 sm:p-8 shadow-[0_24px_60px_-28px_rgba(3,34,73,0.22)]">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#F29619] mb-5">
                What Defines Us
              </p>
              <div className="divide-y divide-[#032249]/10">
                {[
                  {
                    num: '01',
                    title: 'Digital & Performance Marketing',
                    desc: 'Social media, SEO, Google Business Profile, and paid campaigns built for real visibility.',
                  },
                  {
                    num: '02',
                    title: 'Software & Web Engineering',
                    desc: 'Responsive websites, mobile apps, CRM, ERP, and custom business systems.',
                  },
                  {
                    num: '03',
                    title: 'Training & NEP Internships',
                    desc: 'Mentor-led IT courses and project-based internship programs in Ahmedabad.',
                  },
                ].map((item) => (
                  <div key={item.num} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-[#0679CE] pt-1 shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h2 className="font-display text-base font-semibold text-[#032249] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#4A6280] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-16 sm:py-24 md:py-28 border-b border-[#032249]/[0.08]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F29619]">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              {about?.storyTitle || 'Our Story'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#032249] tracking-tight leading-tight">
              Bringing Marketing, Creative &amp; Engineering Together.
            </h2>
            <div className="space-y-4 text-[#3D5573] text-[15.5px] leading-relaxed">
              {(about?.storyParagraphs || []).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="pt-2">
              <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0679CE] hover:text-[#F29619] transition-colors">
                Explore our services <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="group rounded-2xl overflow-hidden border border-[#032249]/12 bg-white p-2 shadow-card">
              <div className="aspect-[4/3] overflow-hidden rounded-xl yt-img-hover">
                <img src="/images/about-team.jpg" alt="Yugantar Technologies office in Ahmedabad" className="w-full h-full object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24 md:py-32 border-b border-[#032249]/[0.08]">
        <div className="site-container">
          <VisionMissionSection />
        </div>
      </section>

      <section className="bg-ice-grid py-24 border-b border-[#032249]/[0.08]">
        <div className="site-container">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">What We Do & Expertise</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#032249] tracking-tight">
              Four Core Pillars Under One Roof.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#032249]/10">
            {(about?.expertise || []).map((item, idx) => (
              <div key={item.title} className="group p-9 border-r border-b border-[#032249]/10 bg-white/40 hover:bg-white transition-all duration-300 relative overflow-hidden">
                <span className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#0679CE] to-[#F29619] transition-all duration-500 group-hover:w-full" />
                <span className="font-mono text-xs font-semibold text-[#F29619] tracking-widest">0{idx + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#032249] group-hover:text-[#0679CE] transition-colors">{item.title}</h3>
                <p className="mt-3 text-[#4A6280] text-[15px] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 border-b border-[#032249]/[0.08]">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Working Approach</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#032249] tracking-tight">
              Principled Delivery on Every Engagement.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(why?.points || []).map((pt) => (
              <div key={pt.title} className="group rounded-2xl bg-white border border-[#032249]/10 p-7 flex items-start gap-4 yt-card-hover">
                <Check className="w-5 h-5 text-[#F29619] shrink-0 mt-0.5 transition-transform group-hover:scale-110" />
                <div>
                  <h3 className="font-display font-medium text-[#032249] text-lg">{pt.title}</h3>
                  <p className="mt-2 text-sm text-[#4A6280] leading-relaxed">{pt.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(about?.team || []).length > 0 && (
        <section className="bg-ice-grid py-24 border-b border-[#032249]/[0.08]">
          <div className="site-container">
            <div className="max-w-2xl mb-14">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Leadership & Team</span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#032249] tracking-tight">
                The People Behind Yugantar Technologies.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {(about?.team || []).map((member, idx) => (
                <div key={idx} className="rounded-2xl border border-[#032249]/10 bg-white overflow-hidden">
                  {member.imageUrl && (
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-[#032249]">{member.name}</h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#0679CE] mt-1">{member.role}</p>
                    {member.bio && <p className="mt-3 text-sm text-[#4A6280] leading-relaxed">{member.bio}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCtaBand />
    </>
  );
};

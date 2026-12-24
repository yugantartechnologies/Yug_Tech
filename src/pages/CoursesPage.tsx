import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Monitor } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const CoursesPage: React.FC = () => {
  const { data } = useSite();
  const [category, setCategory] = useState('All');
  const courses = data?.courses || [];
  const categories = ['All', ...Array.from(new Set(courses.map((c) => c.category)))];
  const filtered = category === 'All' ? courses : courses.filter((c) => c.category === category);

  return (
    <>
      <SeoHead routePath="/courses" />

      <section className="relative bg-white text-[#032249] pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 w-[600px] h-[360px] rounded-full bg-[#0679CE]/[0.12] blur-[140px]" />
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-6">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              Courses &amp; Training
            </span>
            <h1 className="font-display text-[32px] sm:text-5xl md:text-[60px] font-semibold tracking-[-0.04em] sm:tracking-[-0.045em] leading-[1.06] sm:leading-[1.03]">
              Practical, Mentor-Led IT & Digital Courses.
            </h1>
            <p className="mt-6 text-lg text-[#4A6280] leading-relaxed">
              Mentor-led technical and digital marketing programs built around real assignments, clean fundamentals, and hands-on practice.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-12 sm:py-16 md:py-24">
        <div className="site-container">
          <div className="no-scrollbar flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2.5 pb-2 sm:pb-0 mb-8 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-5 py-2 text-xs font-medium border transition-all duration-300 hover:-translate-y-0.5 ${
                  category === cat
                    ? 'bg-[#032249] text-white border-[#032249] shadow-[0_8px_20px_-8px_rgba(3,34,73,0.45)]'
                    : 'bg-white text-[#3D5573] border-[#032249]/15 hover:border-[#0679CE] hover:text-[#0679CE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course, idx) => (
              <Reveal key={course.slug} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="group h-full rounded-2xl bg-white border border-[#032249]/10 overflow-hidden flex flex-col yt-card-hover">
                  {course.image_url && (
                    <div className="relative aspect-[16/9] yt-img-hover bg-[#032249]">
                      <img
                        src={course.image_url}
                        alt={course.title}
                        loading={idx < 3 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover"
                      />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02162E]/35 via-transparent to-[#02162E]/15" />
                      <span className="absolute top-3.5 left-3.5 z-10 rounded-full px-3 py-1 bg-[#032249]/90 border border-white/20 backdrop-blur-md text-white font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors group-hover:bg-[#F29619] group-hover:text-[#02162E] group-hover:border-[#F29619]">
                        {course.category}
                      </span>
                    </div>
                  )}
                  <div className="p-7 flex-1 flex flex-col relative">
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#032249] via-[#0679CE] to-[#F29619] transition-all duration-500 group-hover:w-full" />
                    <h2 className="font-display text-xl font-semibold text-[#032249] group-hover:text-[#0679CE] transition-colors leading-snug">{course.title}</h2>
                    <p className="mt-3 text-sm text-[#4A6280] leading-relaxed flex-1">{course.short_desc}</p>

                    <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#5A7290]">
                      {course.duration && (
                        <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#0679CE]" /> {course.duration}</span>
                      )}
                      {course.mode && (
                        <span className="inline-flex items-center gap-1.5"><Monitor className="w-3.5 h-3.5 text-[#0679CE]" /> {course.mode}</span>
                      )}
                    </div>
                    {course.fees && <p className="mt-3 text-sm font-semibold text-[#0679CE]">Fees: {course.fees}</p>}

                    {course.skills.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {course.skills.slice(0, 5).map((skill) => (
                          <span key={skill} className="rounded-full border border-[#032249]/12 bg-[#EDF6FD] px-2.5 py-1 text-[11px] text-[#334B6B]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-5 mt-6 border-t border-[#032249]/10 flex items-center justify-between gap-4">
                      <Link to={`/courses/${course.slug}`} className="text-sm font-semibold text-[#032249] hover:text-[#0679CE] inline-flex items-center gap-1.5 transition-colors">
                        View Details <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link to={`/courses/${course.slug}#inquire`} className="yt-btn-shine rounded-full bg-[#032249] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#F29619] hover:text-[#02162E] transition-all duration-300">
                        Inquire
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
};

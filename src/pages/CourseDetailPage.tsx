import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Clock, Monitor, Loader2, IndianRupee } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { useSite } from '../context/SiteContext';
import type { CourseItem } from '../types';
import { SeoHead } from '../components/SeoHead';
import { FaqAccordion } from '../components/FaqAccordion';
import { InquiryForm } from '../components/InquiryForm';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSite();
  const [course, setCourse] = useState<CourseItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    const cached = data?.courses?.find((c) => c.slug === slug);
    if (cached) {
      setCourse(cached);
      setLoading(false);
    }
    if (slug) {
      apiFetch<CourseItem>(`/api/public/courses/${slug}`)
        .then((res) => setCourse(res))
        .catch(() => {
          if (!cached) setNotFound(true);
        })
        .finally(() => setLoading(false));
    }
  }, [slug, data?.courses]);

  if (loading && !course) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center pt-20 bg-white">
        <Loader2 className="w-6 h-6 animate-spin text-[#0679CE]" />
      </div>
    );
  }

  if (notFound || !course) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-5 pt-28 text-center bg-white text-[#032249]">
        <h1 className="font-display text-3xl font-medium">Course Not Found</h1>
        <Link to="/courses" className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 bg-[#032249] text-white text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Courses
        </Link>
      </div>
    );
  }

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.short_desc,
    provider: { '@type': 'Organization', name: 'Yugantar Technologies', sameAs: 'https://www.yugantartechnologies.com' },
  };

  return (
    <>
      <SeoHead
        routePath={`/courses/${course.slug}`}
        title={course.seo_title || `${course.title} | Yugantar Technologies`}
        description={course.seo_description || course.short_desc}
        ogImage={course.image_url}
        jsonLd={courseSchema}
      />

      <section className="relative bg-white text-[#032249] pt-36 pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div className="site-container relative z-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#5A7290] mb-7 font-mono uppercase tracking-wider">
            <Link to="/" className="hover:text-[#0679CE]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/courses" className="hover:text-[#0679CE]">Courses</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0679CE]">{course.title}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block rounded-full px-3.5 py-1 bg-[#EDF6FD] border border-[#B8DCF8] font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#0679CE] mb-6">
              {course.category}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-medium tracking-[-0.04em] leading-[1.04]">
              {course.title}
            </h1>
            <p className="mt-5 text-lg text-[#3D5573] leading-relaxed">{course.introduction}</p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              {course.duration && (
                <div className="rounded-full px-4 py-2 bg-[#EDF6FD] border border-[#032249]/15 inline-flex items-center gap-2 text-sm text-[#032249]">
                  <Clock className="w-4 h-4 text-[#0679CE]" /> Duration: {course.duration}
                </div>
              )}
              {course.mode && (
                <div className="rounded-full px-4 py-2 bg-[#EDF6FD] border border-[#032249]/15 inline-flex items-center gap-2 text-sm text-[#032249]">
                  <Monitor className="w-4 h-4 text-[#0679CE]" /> {course.mode}
                </div>
              )}
              {course.fees && (
                <div className="rounded-full px-4 py-2 bg-[#EDF6FD] border border-[#B8DCF8] inline-flex items-center gap-2 text-sm text-[#032249]">
                  <IndianRupee className="w-4 h-4" /> Fees: {course.fees}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-20 border-b border-[#032249]/[0.08]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            {course.what_you_learn.length > 0 && (
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Outcomes</span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#032249] mb-6">What You Will Learn</h2>
                <ul className="space-y-3.5">
                  {course.what_you_learn.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-[#334B6B] leading-relaxed">
                      <Check className="w-4 h-4 text-[#0679CE] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.syllabus.length > 0 && (
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Curriculum</span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#032249] mb-6">Course Syllabus</h2>
                <div className="border-t border-[#032249]/10 divide-y divide-[#032249]/12">
                  {course.syllabus.map((mod, idx) => (
                    <div key={mod} className="py-4 flex items-center gap-5">
                      <span className="font-mono text-xs font-medium text-[#0679CE] w-8 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[#032249] text-[15px]">{mod}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {course.practical_learning && (
              <div className="rounded-2xl p-8 bg-white border border-[#032249]/10">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Hands-On Focus</span>
                <h3 className="mt-2 font-display text-xl font-medium text-[#032249] mb-3">Practical Learning Approach</h3>
                <p className="text-sm text-[#3D5573] leading-relaxed">{course.practical_learning}</p>
              </div>
            )}

            {course.skills.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-medium text-[#032249] mb-4">Skills Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {course.skills.map((s) => (
                    <span key={s} className="rounded-full px-4 py-1.5 text-xs font-medium bg-[#EDF6FD] border border-[#032249]/15 text-[#032249]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {course.faqs.length > 0 && (
              <div>
                <h3 className="font-display text-2xl font-medium text-[#032249] mb-5">Course FAQs</h3>
                <FaqAccordion items={course.faqs.map((f) => ({ question: f.q, answer: f.a }))} />
              </div>
            )}
          </div>

          <aside id="inquire" className="lg:col-span-5 scroll-mt-24">
            <div className="lg:sticky lg:top-28 rounded-2xl bg-white border border-[#032249]/10 p-7 md:p-8">
              <InquiryForm
                type="course"
                courseSlug={course.slug}
                courseName={course.title}
                sourcePage={`/courses/${course.slug}`}
                title={`Inquire About ${course.title}`}
                subtitle="Request upcoming batch timings, syllabus details, and current fee information directly from our Ahmedabad center."
                submitLabel="Send Course Inquiry"
                dark={false}
              />
            </div>
          </aside>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
};

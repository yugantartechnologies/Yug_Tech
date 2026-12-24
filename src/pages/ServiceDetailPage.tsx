import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ArrowUpRight, Loader2, ChevronRight } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { useSite } from '../context/SiteContext';
import type { ServiceItem } from '../types';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { FaqAccordion } from '../components/FaqAccordion';
import { InquiryForm } from '../components/InquiryForm';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSite();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    const cached = data?.services?.find((s) => s.slug === slug);
    if (cached) {
      setService(cached);
      setLoading(false);
    }
    if (slug) {
      apiFetch<ServiceItem>(`/api/public/services/${slug}`)
        .then((res) => setService(res))
        .catch(() => {
          if (!cached) setNotFound(true);
        })
        .finally(() => setLoading(false));
    }
  }, [slug, data?.services]);

  if (loading && !service) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center pt-20 bg-white">
        <Loader2 className="w-6 h-6 animate-spin text-[#0679CE]" />
      </div>
    );
  }

  if (notFound || !service) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-5 pt-28 text-center bg-white text-[#032249]">
        <h1 className="font-display text-3xl font-medium">Service Not Found</h1>
        <Link to="/services" className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 bg-[#032249] text-white text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
      </div>
    );
  }

  const relatedProjects = (data?.projects || []).filter((p) =>
    p.category.toLowerCase().includes(service.category.toLowerCase().split(' ')[0])
  );
  const otherServices = (data?.services || []).filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.short_desc,
    provider: { '@type': 'LocalBusiness', name: 'Yugantar Technologies', url: 'https://www.yugantartechnologies.com' },
    areaServed: 'Ahmedabad, Gujarat, India',
  };

  return (
    <>
      <SeoHead
        routePath={`/services/${service.slug}`}
        title={service.seo_title || `${service.title} | Yugantar Technologies`}
        description={service.seo_description || service.short_desc}
        ogImage={service.og_image || service.image_url}
        jsonLd={serviceSchema}
      />

      <section className="relative bg-white text-[#032249] pt-36 pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute right-10 top-10 w-[560px] h-[380px] rounded-full bg-[#0679CE]/[0.12] blur-[140px]" />
        <div className="site-container relative z-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#5A7290] mb-7 font-mono uppercase tracking-wider">
            <Link to="/" className="hover:text-[#0679CE]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-[#0679CE]">Services</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0679CE]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full px-3.5 py-1 bg-[#EDF6FD] border border-[#B8DCF8] font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#0679CE] mb-6">
                {service.category}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl md:text-[56px] font-medium tracking-[-0.04em] leading-[1.04]">
                {service.title}
              </h1>
              <p className="mt-5 text-lg text-[#3D5573] leading-relaxed max-w-2xl">
                {service.hero_subtitle || service.short_desc}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#service-inquiry"
                  className="yt-btn-shine group inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-[#032249] text-white text-sm font-semibold hover:bg-[#0679CE] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_14px_30px_-14px_rgba(3,34,73,0.45)]"
                >
                  Request a Proposal
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 border border-[#032249]/25 text-[#032249] text-sm font-medium hover:border-[#0679CE] transition-colors"
                >
                  All Services
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="group rounded-2xl overflow-hidden border border-[#032249]/12 bg-white p-2 shadow-card">
                <div className="aspect-[4/3] overflow-hidden rounded-xl yt-img-hover bg-[#032249]">
                  <img src={service.image_url || '/images/service-software.jpg'} alt={service.title} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-24 border-b border-[#032249]/[0.08]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Overview</span>
            <h2 className="font-display text-3xl font-medium text-[#032249] tracking-tight leading-snug">
              How We Approach {service.title}.
            </h2>
            <p className="text-[15.5px] text-[#3D5573] leading-relaxed">{service.introduction}</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#032249]/10 p-8 md:p-10">
              <h3 className="font-display text-2xl font-medium text-[#032249] mb-6">What We Offer</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.offers.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#334B6B] leading-relaxed">
                    <Check className="w-4 h-4 text-[#0679CE] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24 border-b border-[#032249]/[0.08]">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-[#032249]/10 p-9">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#0679CE]">Key Features</span>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#032249] mb-6">Built for Dependable Execution</h3>
            <ul className="space-y-4">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] text-[#334B6B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F29619] shrink-0 mt-2.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy-grid text-white p-9">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F29619]">Business Benefits</span>
            <h3 className="mt-2 font-display text-2xl font-medium text-white mb-6">Practical Outcomes for Your Team</h3>
            <ul className="space-y-4">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[15px] text-white/85">
                  <Check className="w-4 h-4 text-[#F29619] shrink-0 mt-1" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {service.process.length > 0 && (
        <section className="bg-ice-grid py-24 border-b border-[#032249]/[0.08]">
          <div className="site-container">
            <div className="max-w-2xl mb-14">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Our Process</span>
              <h2 className="mt-3 font-display text-3xl font-medium text-[#032249] tracking-tight">Structured Delivery Workflow.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step) => (
                <div key={step.step} className="rounded-2xl border border-[#032249]/10 bg-white p-7">
                  <span className="font-mono text-2xl font-medium text-[#0679CE]">{step.step}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#032249]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[#4A6280] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="bg-white py-20 border-b border-[#032249]/[0.08]">
          <div className="site-container">
            <h2 className="font-display text-2xl font-medium text-[#032249] mb-8">Related Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((p) => (
                <div key={p.id} className="rounded-2xl bg-white border border-[#032249]/10 p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#0679CE]">{p.category}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#032249]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#4A6280]">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="service-inquiry" className="bg-white py-24 border-b border-[#032249]/[0.08] scroll-mt-24">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#032249]/10 p-8 md:p-10">
            <InquiryForm
              type="service"
              serviceSlug={service.slug}
              serviceName={service.title}
              sourcePage={`/services/${service.slug}`}
              title={`Discuss ${service.title}`}
              subtitle="Share your goals below. Your inquiry is saved directly inside our system for prompt follow-up."
              submitLabel="Send Service Inquiry"
              dark={false}
            />
          </div>

          <div className="lg:col-span-5 space-y-10">
            {service.faqs.length > 0 && (
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Service FAQs</span>
                <div className="mt-4">
                  <FaqAccordion items={service.faqs.map((f) => ({ question: f.q, answer: f.a }))} />
                </div>
              </div>
            )}

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5A7290]">Explore More</span>
              <div className="mt-4 space-y-3">
                {otherServices.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#032249]/10 hover:border-[#0679CE] transition-colors"
                  >
                    <span className="font-display font-medium text-sm text-white">{s.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0679CE]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
};

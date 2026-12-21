import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, UserCheck, ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button, PageHero } from "../components/ui";
import { BLOG_POSTS, BLOG_POSTS_BY_SLUG } from "../data/blogPosts";
import NotFound from "./NotFound";
import SITE_CONFIG from "../config/siteConfig";

export default function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS_BY_SLUG[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return <NotFound />;
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-text font-sans">
      <Navbar />

      <PageHero
        subtitle={post.category}
        title={post.title}
        description={post.excerpt}
      >
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-200 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-[#8CCAF7]" />
            By {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#8CCAF7]" />
            <time dateTime={post.publishedDate}>{post.publishedDate}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#8CCAF7]" />
            {post.readTime}
          </span>
        </div>
      </PageHero>

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
        <div className="mb-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#03224B] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>
        </div>

        <article className="bg-white border border-[#CBDCEE] rounded-2xl overflow-hidden shadow-sm">
          {post.coverImage && (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF2FB] border-b border-[#CBDCEE]">
              <img
                src={post.coverImage}
                alt={post.imageAlt || post.title}
                className="w-full h-full object-cover"
                width={1200}
                height={675}
                loading="eager"
                decoding="async"
              />
            </div>
          )}

          <div className="p-6 sm:p-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#03224B] leading-snug">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[#2F4866] text-sm sm:text-base leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

                {section.bullets?.length > 0 && (
                  <ul className="space-y-2.5 bg-[#F5F8FC] border border-[#CBDCEE] rounded-xl p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#13263E]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0862B1] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.subsections?.map((sub) => (
                  <div
                    key={sub.heading}
                    className="bg-[#EAF2FB]/60 border-l-4 border-[#03224B] p-4 rounded-r-lg space-y-1.5"
                  >
                    <h3 className="font-display text-base font-bold text-[#03224B]">
                      {sub.heading}
                    </h3>
                    <p className="text-sm text-[#2F4866] leading-relaxed">
                      {sub.body}
                    </p>
                  </div>
                ))}
              </section>
            ))}

            {/* Related Internal Service Links */}
            {post.relatedLinks?.length > 0 && (
              <div className="pt-6 border-t border-[#CBDCEE]">
                <h3 className="font-display text-base font-bold text-[#03224B] mb-3">
                  Related Services &amp; Resources
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {post.relatedLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[#EAF2FB] hover:bg-[#03224B] text-[#03224B] hover:text-[#F7A414] text-xs font-bold transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Conversion CTA Card */}
        <section className="mt-10 bg-[#03224B] text-white rounded-2xl p-6 sm:p-10 border border-[#0862B1] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Need Help Executing This for Your Business?
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Visit Yugantar Technologies at {SITE_CONFIG.address.shortDisplay} or speak directly with our digital growth and software team.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <Button to="/contact" size="md">
              Request Consultation
            </Button>
            <a
              href={SITE_CONFIG.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[4px] border border-white/25 text-white text-sm font-bold hover:bg-white/10 transition"
            >
              <Phone className="w-4 h-4 text-[#8CCAF7]" />
              {SITE_CONFIG.primaryPhoneDisplay}
            </a>
          </div>
        </section>

        {/* More Articles */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[#03224B] mb-5">
            More Growth &amp; Software Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="bg-white border border-[#CBDCEE] hover:border-[#03224B] rounded-xl p-5 flex flex-col justify-between transition"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#03224B] bg-[#D8ECFF] px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <h3 className="font-display font-bold text-[#03224B] text-base mt-3 mb-2 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0862B1] pt-2">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

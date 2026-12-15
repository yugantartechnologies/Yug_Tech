import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FAQSection from "../components/FAQSection";
import { Button, PageHero, SectionHeader, StaggerList, StaggerCard, Tilt3DCard } from "../components/ui";
import useFaqByCategory from "../hooks/useFaqByCategory";
import { FAQ_CATEGORIES } from "../constants/faqDefaults";
import { BLOG_POSTS } from "../data/blogPosts";

const EXTERNAL_PUBLICATIONS = [
  {
    title: "How Local Businesses in Ahmedabad Are Growing with SEO",
    description: "Local SEO growth insights and practical business-focused examples.",
    category: "Medium",
    externalUrl: "https://medium.com/@yugantartechnologies01/how-local-business-in-ahmedabad-are-growing-with-seo-63825a967e85",
  },
  {
    title: "What Is SEO and Why It Is Important",
    description: "Beginner-friendly explanation of SEO and why every business needs it.",
    category: "Blogspot",
    externalUrl: "https://yugantartechnologies.blogspot.com/2026/04/what-is-seo-and-why-it-is-important-for.html",
  },
  {
    title: "How Digital Marketing Helps Businesses",
    description: "A practical look at digital marketing impact on business growth.",
    category: "Blogspot",
    externalUrl: "https://yugantartechnologies.blogspot.com/2026/04/how-digital-marketing-helps-businesses.html",
  },
  {
    title: "Importance of SEO",
    description: "Understand why SEO is critical for visibility, traffic, and business growth.",
    category: "WordPress",
    externalUrl: "https://yugantartechnologies.wordpress.com/2026/04/21/importance-of-seo/",
  },
  {
    title: "What Is MERN Stack?",
    description: "Introduction to MERN stack architecture and modern web engineering.",
    category: "WordPress",
    externalUrl: "https://yugantartechnologies.wordpress.com/2026/04/16/what-is-mern-stack/",
  },
  {
    title: "How to Use Social Media to Share Blogs",
    description: "Practical social media distribution methods for company articles.",
    category: "Blogspot",
    externalUrl: "https://yugantartechnologies.blogspot.com/2026/04/how-to-use-social-media-to-share-blogs.html",
  },
];

export default function Blog() {
  const faqItems = useFaqByCategory(FAQ_CATEGORIES.BLOG);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ["All", ...new Set(BLOG_POSTS.map((p) => p.category))];
  const visiblePosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-brand-surface text-brand-text min-h-screen font-sans">
      <Navbar />

      <PageHero
        subtitle="Insights & Strategy Guides"
        title="Digital Growth, SEO & Software Engineering Blog"
        description="Practical guides for Ahmedabad businesses covering SEO, Google Ads, website budgets, CRM/ERP software, and local performance marketing."
      >
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Button to="/contact" size="lg">
            Get Business Consultation
          </Button>
          <Button to="/services" variant="outline" size="lg" className="!border-white/30 !text-white hover:!bg-white/10">
            Explore Our Services
          </Button>
        </div>
      </PageHero>

      {/* Primary On-Site SEO Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeader
            eyebrow="Knowledge Hub"
            title="Featured Business & Technology Guides"
            description="In-depth resources built for decision-makers across Memnagar, Ahmedabad and growing Indian enterprises."
            align="left"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-[4px] text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#024430] text-[#FFE7BB]"
                    : "bg-white hover:bg-[#E0F1F4] text-[#024430] border border-[#CDE2E7]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visiblePosts.map((post) => (
            <StaggerCard key={post.slug}>
              <Tilt3DCard maxTilt={5}>
                <article className="group h-full relative flex flex-col bg-white border border-[#CDE2E7] hover:border-[#AFEAE4] rounded-[8px] overflow-hidden hover:shadow-[0_14px_34px_rgba(14,41,50,0.09)] transition-shadow duration-200 preserve-3d">
                  <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] bg-[#E0F1F4] overflow-hidden">
                    <img
                      src={post.coverImage}
                      alt={post.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold tracking-wider uppercase text-[#024430] bg-[#AFEAE4] px-2.5 py-1 rounded-[4px]">
                        {post.category}
                      </span>
                      <span className="text-xs text-[#4E6770] font-medium">
                        {post.publishedDate} • {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#024430] leading-snug mb-3">
                      <Link to={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-[#4E6770] text-sm leading-relaxed mb-6 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-[#ECF1F2]">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#024430] hover:text-[#066A4C] transition-colors"
                      >
                        Read Full Guide
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </StaggerCard>
          ))}
        </StaggerList>
      </section>

      {/* External Community Publications Archive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <h2 className="font-display text-2xl font-bold text-[#024430] mb-6">
          Community &amp; Partner Publications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXTERNAL_PUBLICATIONS.map((article) => (
            <article
              key={article.externalUrl}
              className="bg-white border border-[#CDE2E7] rounded-[8px] p-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold uppercase text-[#024430] bg-[#E0F1F4] px-2.5 py-1 rounded">
                  {article.category}
                </span>
                <h3 className="font-display text-base font-bold text-[#024430] mt-3 mb-2">
                  {article.title}
                </h3>
                <p className="text-xs text-[#4E6770] leading-relaxed mb-4">
                  {article.description}
                </p>
              </div>
              <a
                href={article.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#066A4C] hover:underline inline-flex items-center gap-1"
              >
                Read External Publication →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="relative max-w-6xl mx-auto overflow-hidden bg-[#024430] rounded-[12px] px-6 py-12 sm:p-16 text-center border border-[#066A4C]">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#FFE7BB] tracking-tight leading-tight">
              Ready to grow your digital presence &amp; software operations?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Speak with Yugantar Technologies in Memnagar, Ahmedabad for SEO, custom websites, CRM, ERP, and performance campaigns.
            </p>
            <div className="pt-2">
              <Button to="/contact" size="lg">
                Start Your Project Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FAQSection items={faqItems} schemaId="blog-faq-schema" />

      <Footer />
    </div>
  );
}

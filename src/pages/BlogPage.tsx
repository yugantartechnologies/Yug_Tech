import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { apiFetch } from '../lib/api';
import type { BlogItem } from '../types';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const BlogPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<BlogItem[]>('/api/public/blogs')
      .then((res) => setBlogs(res))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category)))];
  const filtered = category === 'All' ? blogs : blogs.filter((b) => b.category === category);

  return (
    <>
      <SeoHead routePath="/blog" />

      <section className="relative bg-white text-[#032249] pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-6">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              Blog &amp; Insights
            </span>
            <h1 className="font-display text-[32px] sm:text-5xl md:text-[60px] font-semibold tracking-[-0.04em] sm:tracking-[-0.045em] leading-[1.06] sm:leading-[1.03]">
              Insights on Digital Growth, SEO &amp; Engineering.
            </h1>
            <p className="mt-6 text-lg text-[#4A6280] leading-relaxed">
              Clear, grounded guides written by the Yugantar Technologies team in Ahmedabad.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-12 sm:py-16 md:py-24">
        <div className="site-container">
          {categories.length > 1 && (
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
          )}

          {loading ? (
            <div className="py-12 text-center text-[#5A7290] text-sm">Loading articles...</div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-white border border-[#032249]/10 p-10">
              <p className="text-[#3D5573]">No articles published yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, idx) => (
                <Reveal key={post.slug} delay={Math.min(idx * 0.04, 0.2)}>
                  <article className="group h-full rounded-2xl bg-white border border-[#032249]/10 overflow-hidden flex flex-col yt-card-hover">
                    {post.featured_image && (
                      <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] yt-img-hover bg-[#032249]">
                        <img src={post.featured_image} alt={post.title} loading="lazy" className="w-full h-full object-cover" />
                      </Link>
                    )}
                    <div className="p-7 flex-1 flex flex-col">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#0679CE]">{post.category}</span>
                      <h2 className="mt-2 font-display text-xl font-medium text-[#032249] leading-snug">
                        <Link to={`/blog/${post.slug}`} className="hover:text-[#0679CE] transition-colors">{post.title}</Link>
                      </h2>
                      <p className="mt-3 text-sm text-[#4A6280] leading-relaxed flex-1">{post.excerpt}</p>
                      <div className="mt-5 pt-4 border-t border-[#032249]/10 flex items-center justify-between text-xs text-[#5A7290]">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {(post.published_at || '').slice(0, 10)}</span>
                          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.read_time}</span>
                        </div>
                        <Link to={`/blog/${post.slug}`} className="font-semibold text-[#0679CE] hover:text-[#F29619] inline-flex items-center gap-1 transition-colors">
                          Read <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
};

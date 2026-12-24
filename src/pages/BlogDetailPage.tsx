import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Loader2, ChevronRight } from 'lucide-react';
import { apiFetch } from '../lib/api';
import type { BlogItem } from '../types';
import { SeoHead } from '../components/SeoHead';
import { ContactCtaBand } from '../components/ContactCtaBand';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (slug) {
      apiFetch<BlogItem>(`/api/public/blogs/${slug}`)
        .then((res) => setPost(res))
        .catch(() => setPost(null))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center pt-20 bg-white">
        <Loader2 className="w-6 h-6 animate-spin text-[#0679CE]" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-5 pt-28 text-center bg-white text-[#032249]">
        <h1 className="font-display text-3xl font-medium">Article Not Found</h1>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 bg-[#032249] text-white text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        routePath={`/blog/${post.slug}`}
        title={post.seo_title || `${post.title} | Yugantar Technologies`}
        description={post.seo_description || post.excerpt}
        ogImage={post.og_image || post.featured_image}
      />

      <article className="bg-ice-grid">
        <section className="bg-white text-[#032249] pt-36 pb-16 md:pt-44 md:pb-20 border-b border-[#032249]/[0.08]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#5A7290] mb-6 font-mono uppercase tracking-wider">
              <Link to="/" className="hover:text-[#0679CE]">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/blog" className="hover:text-[#0679CE]">Blog</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#0679CE]">{post.category}</span>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.035em] leading-[1.08]">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#4A6280] font-mono">
              <span className="inline-flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#0679CE]" /> {post.author_name}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#0679CE]" /> {(post.published_at || '').slice(0, 10)}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#0679CE]" /> {post.read_time}</span>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            {post.featured_image && (
              <div className="mb-12 rounded-2xl overflow-hidden border border-[#032249]/12 bg-white p-2">
                <img src={post.featured_image} alt={post.title} className="w-full max-h-[460px] object-cover rounded-xl" />
              </div>
            )}
            <div className="editorial-prose" dangerouslySetInnerHTML={{ __html: post.content_html || '' }} />
            <div className="mt-14 pt-8 border-t border-[#032249]/10">
              <Link to="/blog" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0679CE] hover:text-[#F29619] transition-colors">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back to all articles
              </Link>
            </div>
          </div>
        </section>
      </article>

      <ContactCtaBand />
    </>
  );
};

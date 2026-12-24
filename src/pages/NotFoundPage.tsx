import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found (404) | Yugantar Technologies</title>
        <meta name="description" content="The page you requested could not be found on Yugantar Technologies." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="bg-white min-h-[72vh] pt-36 pb-24 flex items-center">
        <div className="site-container max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F29619] mb-4">
            Error 404
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#032249] tracking-[-0.03em] leading-tight">
            We couldn't find that page.
          </h1>
          <p className="mt-4 text-base text-[#3D5573] leading-relaxed max-w-xl">
            The link you followed may be outdated or removed. Use the links below to continue exploring Yugantar Technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-[#032249] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0679CE] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-[#032249]/25 px-6 py-3 text-sm font-semibold text-[#032249] hover:border-[#032249] transition-colors"
            >
              Explore Services
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#032249]/25 px-6 py-3 text-sm font-semibold text-[#032249] hover:border-[#032249] transition-colors"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-[#032249]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <Link to="/about" className="text-[#0679CE] hover:underline font-medium">About Us</Link>
            <Link to="/courses" className="text-[#0679CE] hover:underline font-medium">Courses</Link>
            <Link to="/internship" className="text-[#0679CE] hover:underline font-medium">Internship</Link>
            <Link to="/blog" className="text-[#0679CE] hover:underline font-medium">Blog</Link>
          </div>
        </div>
      </section>
    </>
  );
};

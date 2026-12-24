import React from 'react';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';

export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const { data } = useSite();
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const html = isPrivacy
    ? data?.settings?.legal?.privacyPolicy || ''
    : data?.settings?.legal?.termsAndConditions || '';

  return (
    <>
      <SeoHead routePath={isPrivacy ? '/privacy-policy' : '/terms-and-conditions'} />
      <section className="bg-white text-[#032249] pt-36 pb-16 md:pt-44 md:pb-20 border-b border-[#032249]/[0.08]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0679CE]">Legal</span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-tight">{title}</h1>
        </div>
      </section>
      <section className="bg-ice-grid py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="editorial-prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
    </>
  );
};

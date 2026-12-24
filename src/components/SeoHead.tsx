import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useSite } from '../context/SiteContext';

interface SeoHeadProps {
  routePath: string;
  title?: string;
  description?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
  jsonLd?: Record<string, any> | Array<Record<string, any>>;
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  routePath,
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogImage,
  robots = 'index, follow',
  jsonLd,
}) => {
  const { data } = useSite();
  const baseUrl = (data?.settings?.brand?.websiteUrl || 'https://www.yugantartechnologies.com').replace(/\/$/, '');
  const matched = data?.seo?.find((s) => s.route_path === routePath);

  const finalTitle =
    title ||
    matched?.page_title ||
    'Yugantar Technologies | IT & Digital Marketing Company Ahmedabad';
  const finalDesc =
    description ||
    matched?.meta_description ||
    'Yugantar Technologies provides digital marketing, website development, SEO, CRM, ERP and custom software solutions in Memnagar, Ahmedabad.';
  const finalOgTitle = ogTitle || matched?.og_title || finalTitle;
  const finalOgDesc = ogDescription || matched?.og_description || finalDesc;
  const finalCanonical = canonical || matched?.canonical_url || `${baseUrl}${routePath}`;
  const rawImg = ogImage || matched?.og_image || '/images/hero-agency.jpg';
  const finalOgImage = rawImg.startsWith('http') ? rawImg : `${baseUrl}${rawImg}`;
  const finalRobots = matched?.robots || robots;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: data?.settings?.contact?.companyName || 'Yugantar Technologies',
    url: baseUrl,
    logo: `${baseUrl}/images/yugantar-logo-dark.png`,
    image: finalOgImage,
    email: data?.settings?.contact?.email || 'info@yugantartechnologies.com',
    telephone: '+91-9054372690',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    areaServed: { '@type': 'City', name: 'Ahmedabad' },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: '+91-9054372690', contactType: 'customer service', areaServed: 'IN' },
      { '@type': 'ContactPoint', telephone: '+91-7859982605', contactType: 'sales', areaServed: 'IN' },
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Yugantar Technologies',
    url: baseUrl,
  };

  const scripts = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : routePath === '/'
    ? [orgSchema, websiteSchema]
    : [orgSchema];

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDesc} />
      <meta name="robots" content={finalRobots} />
      <link rel="canonical" href={finalCanonical} />
      <meta property="og:type" content={routePath.startsWith('/blog/') ? 'article' : 'website'} />
      <meta property="og:site_name" content="Yugantar Technologies" />
      <meta property="og:title" content={finalOgTitle} />
      <meta property="og:description" content={finalOgDesc} />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:image" content={finalOgImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalOgTitle} />
      <meta name="twitter:description" content={finalOgDesc} />
      <meta name="twitter:image" content={finalOgImage} />
      {scripts.map((obj, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Helmet>
  );
};

import { useEffect, useMemo } from "react";
import { useLocation, matchPath } from "react-router-dom";
import seoManifest from "../seo/seoManifest.json";
import SITE_CONFIG from "../config/siteConfig";
import { BLOG_POSTS_BY_SLUG } from "../data/blogPosts";

const SITE_URL = seoManifest.siteUrl;
const DEFAULT_TITLE = seoManifest.defaultTitle;
const DEFAULT_DESCRIPTION = seoManifest.defaultDescription;
const DEFAULT_IMAGE = seoManifest.defaultImage;
const ORG_ID = `${SITE_URL}/#organization`;
const LOCAL_ID = `${SITE_URL}/#localbusiness`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_CONFIG.brandName,
  url: SITE_URL,
  logo: DEFAULT_IMAGE,
  image: DEFAULT_IMAGE,
  email: SITE_CONFIG.email,
  telephone: [SITE_CONFIG.primaryPhone, SITE_CONFIG.secondaryPhone],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE_CONFIG.primaryPhone,
    email: SITE_CONFIG.email,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Gujarati"],
  },
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_CONFIG.brandName,
  description: DEFAULT_DESCRIPTION,
  publisher: { "@id": ORG_ID },
};

const LOCAL_BUSINESS = {
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": LOCAL_ID,
  name: SITE_CONFIG.brandName,
  url: SITE_URL,
  image: DEFAULT_IMAGE,
  telephone: [SITE_CONFIG.primaryPhone, SITE_CONFIG.secondaryPhone],
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address.streetAddress,
    addressLocality: SITE_CONFIG.address.addressLocality,
    addressRegion: SITE_CONFIG.address.addressRegion,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: SITE_CONFIG.address.addressCountry,
  },
  areaServed: [
    { "@type": "City", name: "Ahmedabad" },
    ...SITE_CONFIG.serviceAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, Ahmedabad`,
    })),
  ],
  hasMap: SITE_CONFIG.address.mapsUrl,
  parentOrganization: { "@id": ORG_ID },
};

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

export function getMetaForPath(pathname) {
  const normalized = normalizePath(pathname);

  if (
    normalized.startsWith("/admin") ||
    normalized === "/login" ||
    normalized === "/attendance" ||
    normalized === "/registration"
  ) {
    const exactPrivate = seoManifest.routes.find((r) =>
      matchPath({ path: r.path, end: true }, normalized)
    );
    return (
      exactPrivate || {
        path: normalized,
        title: `Internal Portal | ${SITE_CONFIG.brandName}`,
        description: "Private internal area for Yugantar Technologies.",
        image: DEFAULT_IMAGE,
        noindex: true,
        canonicalPath: normalized,
      }
    );
  }

  const exactMatch = seoManifest.routes.find((r) =>
    matchPath({ path: r.path, end: true }, normalized)
  );
  if (exactMatch) return exactMatch;

  // Handle canonical redirect alias routes transparently on client side too
  const redirectTarget = seoManifest.redirects?.[normalized];
  if (redirectTarget) {
    const targetMeta = seoManifest.routes.find((r) => r.path === redirectTarget);
    if (targetMeta) {
      return { ...targetMeta, canonicalPath: redirectTarget };
    }
  }

  // Fallback for unknown URLs -> 404 noindex
  return {
    path: normalized,
    title: `Page Not Found (404) | ${SITE_CONFIG.brandName}`,
    description:
      "The requested page could not be found on Yugantar Technologies. Explore our digital marketing, web development, CRM, and ERP services in Ahmedabad.",
    image: DEFAULT_IMAGE,
    noindex: true,
    is404: true,
    canonicalPath: normalized,
  };
}

export function buildBreadcrumbItems(pathname) {
  const normalized = normalizePath(pathname);
  const items = [{ name: "Home", path: "/", url: `${SITE_URL}/` }];
  if (normalized === "/") return items;

  const segments = normalized.split("/").filter(Boolean);
  let cumulative = "";
  segments.forEach((segment) => {
    cumulative += `/${segment}`;
    const label =
      seoManifest.breadcrumbLabels?.[segment] ||
      segment
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    items.push({
      name: label,
      path: cumulative,
      url: `${SITE_URL}${cumulative}`,
    });
  });
  return items;
}

function buildBreadcrumbList(pathname) {
  const items = buildBreadcrumbItems(pathname);
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildStructuredData(pathname, meta) {
  const normalized = normalizePath(pathname);
  const canonicalPath = normalizePath(meta.canonicalPath || normalized);
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;

  if (meta.noindex) {
    return {
      "@context": "https://schema.org",
      "@graph": [ORGANIZATION],
    };
  }

  const graph = [ORGANIZATION, WEBSITE];

  const pageType =
    meta.schemaType && meta.schemaType !== "Service" && meta.schemaType !== "Course" && meta.schemaType !== "Article"
      ? meta.schemaType
      : "WebPage";

  graph.push({
    "@type": pageType,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: meta.title || DEFAULT_TITLE,
    description: meta.description || DEFAULT_DESCRIPTION,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  });

  if (meta.localBusiness) {
    graph.push(LOCAL_BUSINESS);
  }

  graph.push(buildBreadcrumbList(canonicalPath));

  if (meta.serviceName) {
    graph.push({
      "@type": "Service",
      name: meta.serviceName,
      serviceType: meta.serviceName,
      description: meta.description,
      url: canonicalUrl,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "State", name: "Gujarat" },
      ],
    });
  }

  if (meta.courseName) {
    graph.push({
      "@type": "Course",
      name: meta.courseName,
      description: meta.description,
      provider: { "@id": ORG_ID },
      url: canonicalUrl,
    });
  }

  if (meta.articleSlug) {
    const post = BLOG_POSTS_BY_SLUG[meta.articleSlug];
    if (post) {
      const coverUrl = post.coverImage?.startsWith("http")
        ? post.coverImage
        : `${SITE_URL}${post.coverImage || "/it_services_clean_showcase.jpg"}`;
      graph.push({
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription,
        image: coverUrl,
        datePublished: post.publishedDate,
        dateModified: post.modifiedDate || post.publishedDate,
        author: {
          "@type": "Organization",
          name: post.author || SITE_CONFIG.brandName,
          url: SITE_URL,
        },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
      });
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export default function MetaTags() {
  const location = useLocation();
  const normalizedPath = normalizePath(location.pathname);
  const meta = useMemo(() => getMetaForPath(normalizedPath), [normalizedPath]);

  const title = meta.title || DEFAULT_TITLE;
  const description = meta.description || DEFAULT_DESCRIPTION;
  const articleCover =
    meta.articleSlug && BLOG_POSTS_BY_SLUG[meta.articleSlug]?.coverImage
      ? `${SITE_URL}${BLOG_POSTS_BY_SLUG[meta.articleSlug].coverImage}`
      : null;
  const image = meta.image || articleCover || DEFAULT_IMAGE;
  const noindex = Boolean(meta.noindex);
  const canonicalPath = normalizePath(meta.canonicalPath || normalizedPath);
  const canonical = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;

  const structuredData = useMemo(
    () => buildStructuredData(normalizedPath, meta),
    [normalizedPath, meta]
  );

  useEffect(() => {
    document.title = title;

    const setMetaTag = (attrName, attrValue, content) => {
      let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    let canonicalTag = document.head.querySelector("link[rel='canonical']");
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute("href", canonical);

    setMetaTag("property", "og:type", meta.articleSlug ? "article" : "website");
    setMetaTag("property", "og:locale", "en_IN");
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonical);
    setMetaTag("property", "og:image", image);
    setMetaTag("property", "og:site_name", SITE_CONFIG.brandName);

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image);

    const jsonLdId = "meta-tags-jsonld";
    let jsonLdTag = document.head.querySelector(`script#${jsonLdId}`);
    if (!jsonLdTag) {
      jsonLdTag = document.createElement("script");
      jsonLdTag.setAttribute("type", "application/ld+json");
      jsonLdTag.setAttribute("id", jsonLdId);
      document.head.appendChild(jsonLdTag);
    }
    jsonLdTag.textContent = JSON.stringify(structuredData);
  }, [title, description, image, canonical, noindex, meta.articleSlug, structuredData]);

  return null;
}

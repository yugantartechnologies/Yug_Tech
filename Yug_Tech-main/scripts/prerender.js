/**
 * Post-build SEO Generator & Static Route Prerender Script
 *
 * 1. Generates clean canonical XML Sitemap (`public/sitemap.xml` & `build/sitemap.xml`)
 *    from `src/seo/seoManifest.json`, strictly excluding noindex/admin/alias routes.
 * 2. Generates per-route static HTML snapshots (`build/<route>/index.html` and `build/404.html`)
 *    with exact route <title>, <meta name="description">, <link rel="canonical">, Open Graph,
 *    Twitter Cards, valid JSON-LD schemas, optional GSC verification meta from env, and a
 *    semantic <noscript> HTML body snapshot so non-JS crawlers index full metadata and headings.
 */

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(ROOT_DIR, "src", "seo", "seoManifest.json");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const BUILD_DIR = path.join(ROOT_DIR, "build");

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const SITE_URL = manifest.siteUrl;
const BRAND_NAME = manifest.brandName;
const ORG_ID = `${SITE_URL}/#organization`;
const LOCAL_ID = `${SITE_URL}/#localbusiness`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const ADDRESS = {
  streetAddress:
    "A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar",
  addressLocality: "Ahmedabad",
  addressRegion: "Gujarat",
  postalCode: "380052",
  addressCountry: "IN",
};

const SERVICE_AREAS = [
  "Gurukul Road",
  "Memnagar",
  "Navrangpura",
  "Vijay Cross Road",
  "University Area",
  "Vastrapur",
  "Bodakdev",
  "Thaltej",
  "Satellite",
  "Drive-In Road",
];

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildJsonLdForRoute(route) {
  const canonicalPath = route.canonicalPath || route.path;
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;
  const org = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: BRAND_NAME,
    url: SITE_URL,
    logo: manifest.defaultImage,
    image: manifest.defaultImage,
    email: "info@yugantartechnologies.com",
    telephone: ["+91-9054372690", "+91-7859982605"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9054372690",
      email: "info@yugantartechnologies.com",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
  };

  if (route.noindex) {
    return { "@context": "https://schema.org", "@graph": [org] };
  }

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: BRAND_NAME,
    description: manifest.defaultDescription,
    publisher: { "@id": ORG_ID },
  };

  const pageType =
    route.schemaType &&
    !["Service", "Course", "Article"].includes(route.schemaType)
      ? route.schemaType
      : "WebPage";

  const graph = [
    org,
    website,
    {
      "@type": pageType,
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
    },
  ];

  if (route.localBusiness) {
    graph.push({
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": LOCAL_ID,
      name: BRAND_NAME,
      url: SITE_URL,
      image: manifest.defaultImage,
      telephone: ["+91-9054372690", "+91-7859982605"],
      email: "info@yugantartechnologies.com",
      address: { "@type": "PostalAddress", ...ADDRESS },
      areaServed: [
        { "@type": "City", name: "Ahmedabad" },
        ...SERVICE_AREAS.map((area) => ({
          "@type": "Place",
          name: `${area}, Ahmedabad`,
        })),
      ],
      hasMap:
        "https://maps.google.com/?q=Sanskrit+Galleria+Near+Rangoli+Ice+Cream+Gurukul+Road+Memnagar+Ahmedabad+380052",
      parentOrganization: { "@id": ORG_ID },
    });
  }

  const segments = canonicalPath === "/" ? [] : canonicalPath.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", url: `${SITE_URL}/` }];
  let cumulative = "";
  for (const seg of segments) {
    cumulative += `/${seg}`;
    crumbs.push({
      name:
        manifest.breadcrumbLabels?.[seg] ||
        seg
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" "),
      url: `${SITE_URL}${cumulative}`,
    });
  }
  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: c.url,
    })),
  });

  if (route.serviceName) {
    graph.push({
      "@type": "Service",
      name: route.serviceName,
      serviceType: route.serviceName,
      description: route.description,
      url: canonicalUrl,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "State", name: "Gujarat" },
      ],
    });
  }

  if (route.courseName) {
    graph.push({
      "@type": "Course",
      name: route.courseName,
      description: route.description,
      provider: { "@id": ORG_ID },
      url: canonicalUrl,
    });
  }

  if (route.articleSlug) {
    graph.push({
      "@type": "Article",
      headline: route.h1 || route.title,
      description: route.description,
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
      author: {
        "@type": "Organization",
        name: BRAND_NAME,
        url: SITE_URL,
      },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function generateSitemapXml() {
  const today = new Date().toISOString().split("T")[0];
  const indexableRoutes = manifest.routes.filter(
    (r) => !r.noindex && !r.excludeFromSitemap && !r.canonicalPath
  );

  const urlNodes = indexableRoutes
    .map((r) => {
      const loc = `${SITE_URL}${r.path === "/" ? "/" : r.path}`;
      const priority = r.priority || "0.8";
      const changefreq = r.changefreq || "weekly";
      return [
        "  <url>",
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    "</urlset>",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), xml, "utf8");
  if (fs.existsSync(BUILD_DIR)) {
    fs.writeFileSync(path.join(BUILD_DIR, "sitemap.xml"), xml, "utf8");
  }
  console.log(`Generated sitemap.xml with ${indexableRoutes.length} canonical indexable URLs.`);
}

function renderHtmlForRoute(baseHtml, route) {
  const canonicalPath = route.canonicalPath || route.path;
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;
  const title = route.title || manifest.defaultTitle;
  const description = route.description || manifest.defaultDescription;
  const robots = route.noindex ? "noindex, nofollow" : "index, follow";
  const ogType = route.articleSlug ? "article" : "website";
  const jsonLd = buildJsonLdForRoute(route);
  const h1Text = route.h1 || title;

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  const extraHead = [];
  if (process.env.REACT_APP_GSC_VERIFICATION) {
    extraHead.push(
      `<meta name="google-site-verification" content="${escapeHtml(
        process.env.REACT_APP_GSC_VERIFICATION
      )}" />`
    );
  }
  extraHead.push(
    `<script type="application/ld+json" id="meta-tags-jsonld">${JSON.stringify(
      jsonLd
    )}</script>`
  );
  html = html.replace("</head>", `${extraHead.join("\n    ")}\n  </head>`);

  const noscriptSnapshot = `<noscript id="seo-crawler-fallback">
      <main style="font-family:sans-serif;max-width:860px;margin:40px auto;padding:20px;line-height:1.6;">
        <h1>${escapeHtml(h1Text)}</h1>
        <p>${escapeHtml(description)}</p>
        <p><strong>${BRAND_NAME}</strong> — A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat, India | +91-9054372690 | info@yugantartechnologies.com</p>
        <nav>
          <a href="/">Home</a> |
          <a href="/services">Services</a> |
          <a href="/seo-services-ahmedabad">SEO Services</a> |
          <a href="/website-development-ahmedabad">Website Development</a> |
          <a href="/crm-development-ahmedabad">CRM Development</a> |
          <a href="/erp-development-ahmedabad">ERP Development</a> |
          <a href="/blog">Blog</a> |
          <a href="/contact">Contact</a>
        </nav>
      </main>
    </noscript>`;

  html = html.replace(/<noscript id="seo-crawler-fallback">[\s\S]*?<\/noscript>/i, noscriptSnapshot);
  return html;
}

function prerenderRoutes() {
  const indexHtmlPath = path.join(BUILD_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    console.warn("Skipping prerender: build/index.html not found.");
    return;
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");
  let count = 0;

  for (const route of manifest.routes) {
    if (route.noindex) continue;
    const html = renderHtmlForRoute(baseHtml, route);
    if (route.path === "/") {
      fs.writeFileSync(indexHtmlPath, html, "utf8");
    } else {
      const targetDir = path.join(BUILD_DIR, route.path.replace(/^\/+/, ""));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
    }
    count += 1;
  }

  // Generate 404.html with noindex
  const notFoundHtml = renderHtmlForRoute(baseHtml, {
    path: "/404",
    title: `Page Not Found (404) | ${BRAND_NAME}`,
    description:
      "The requested page could not be found on Yugantar Technologies.",
    h1: "Page Not Found",
    noindex: true,
  });
  fs.writeFileSync(path.join(BUILD_DIR, "404.html"), notFoundHtml, "utf8");

  console.log(`Prerendered ${count} route HTML files + build/404.html successfully.`);
}

generateSitemapXml();
if (process.argv.includes("--sitemap-only")) {
  process.exit(0);
}
prerenderRoutes();

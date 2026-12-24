# Yugantar Technologies — SEO Keyword Mapping Document

Every indexable page owns **one unique primary keyword** to prevent keyword cannibalization.

> **NAP Consistency Standard (used everywhere):**
> - **Business Name:** Yugantar Technologies
> - **Address:** A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat, India
> - **Phone:** +91 9054372690 / +91 7859982605
> - **Email:** info@yugantartechnologies.com
> - **Canonical Origin:** https://www.yugantartechnologies.com

---

## Core Pages

| URL Path | Primary Keyword | Secondary Keywords | Search Intent |
| --- | --- | --- | --- |
| `/` | Yugantar Technologies | Yugantar Technologies Ahmedabad, IT & Digital Marketing Company in Ahmedabad, Yugantar IT Company Ahmedabad | Brand + Navigational + Commercial |
| `/about` | Yugantar Technologies Memnagar | Yugantar Technologies Gurukul Road, Yugantar Digital Marketing Agency, About Yugantar Technologies | Brand / Informational |
| `/services` | Digital Marketing Agency in Ahmedabad | IT Company in Ahmedabad, Digital & Software Services Ahmedabad | Commercial Investigation |
| `/courses` | IT Training Institute in Ahmedabad | Practical IT Courses Ahmedabad, Software Training Memnagar | Commercial / Educational |
| `/internship` | IT Internship in Ahmedabad | Project-Based Internship Ahmedabad, BCA MCA BTech Internship Gurukul Road | Commercial / Transactional |
| `/blog` | Digital Marketing & Tech Blog Ahmedabad | Software Development Guides, SEO & Career Tips Ahmedabad | Informational |
| `/contact` | Contact Yugantar Technologies Ahmedabad | Yugantar Technologies Gurukul Road Office, Yugantar Technologies Phone | Navigational / Local |

---

## Dedicated Service Pages (12 Official Services — No Email Marketing)

| URL Path | Primary Keyword | Secondary Keywords | Search Intent |
| --- | --- | --- | --- |
| `/services/social-media-marketing` | Social Media Marketing Agency in Ahmedabad | Instagram Marketing Ahmedabad, Facebook & Meta Ads Management | Commercial |
| `/services/event-shoots` | Event Photography & Videography Ahmedabad | Special Event Shoots Ahmedabad, Promotional Reel Production | Commercial |
| `/services/website-development` | Website Development Company in Ahmedabad | Custom Business Website Design Ahmedabad, React Web Development | Commercial |
| `/services/seo` | SEO Company in Ahmedabad | Technical SEO Services Ahmedabad, Local SEO Agency Memnagar | Commercial |
| `/services/google-business-profile` | Google Business Profile Management Ahmedabad | Local Maps Optimization Ahmedabad, GBP Optimization Services | Commercial / Local |
| `/services/creative-content` | Creative Content & Branding Agency Ahmedabad | Brand Identity Design Ahmedabad, Graphic Design Services | Commercial |
| `/services/crm-solutions` | CRM Software Development Ahmedabad | Custom CRM Solutions Gujarat, Lead Management Software | Commercial |
| `/services/erp-solutions` | ERP Software Development Ahmedabad | Custom ERP Systems Ahmedabad, Business Operations Software | Commercial |
| `/services/custom-software-development` | Software Development Company in Ahmedabad | Custom Web Application Development, Enterprise Software Ahmedabad | Commercial |
| `/services/mobile-app-development` | Mobile App Development Company Ahmedabad | Android App Development Ahmedabad, Cross-Platform Apps | Commercial |
| `/services/performance-marketing` | Performance Marketing Agency Ahmedabad | Google Ads & PPC Management Ahmedabad, Paid Advertising | Commercial |
| `/services/ecommerce-solutions` | E-commerce Website Development Ahmedabad | Online Store Development Gujarat, Digital Commerce Solutions | Commercial |

---

## Course Pages (Only Actually Offered Courses — No Invented Fees/Guarantees)

| URL Path | Primary Keyword | Secondary Keywords | Search Intent |
| --- | --- | --- | --- |
| `/courses/mern-stack-development` | MERN Stack Training Ahmedabad | Full Stack Development Course Ahmedabad, React Node Course | Commercial / Educational |
| `/courses/python-development` | Python Training Ahmedabad | Python & Django Course Ahmedabad, Backend Programming Training | Commercial / Educational |
| `/courses/java-full-stack` | Java Full Stack Course Ahmedabad | Spring Boot Training Ahmedabad, Enterprise Java Course | Commercial / Educational |
| `/courses/ui-ux-design` | UI UX Design Course Ahmedabad | Figma Training Ahmedabad, Product Design Course | Commercial / Educational |
| `/courses/digital-marketing` | Digital Marketing Course Ahmedabad | SEO & Meta Ads Training Ahmedabad, Practical Digital Marketing | Commercial / Educational |
| `/courses/data-science-ai-ml` | Data Science Course Ahmedabad | AI ML Course Ahmedabad, Python Data Analysis Training | Commercial / Educational |

*(Note: Graphic Design Course & Cyber Security Course are intentionally NOT published as live course pages until actually offered and added via Admin Panel → Courses.)*

---

## Blog Articles (Informational Funnel Supporting Service & Course Pages)

| URL Path | Primary Topic | Internal Link Targets |
| --- | --- | --- |
| `/blog/seo-vs-google-ads-which-strategy-fits-your-business` | SEO vs Paid Advertising | `/services/seo`, `/services/performance-marketing`, `/contact` |
| `/blog/practical-guide-to-planning-a-business-website` | Planning a Professional Business Website | `/services/website-development`, `/services/crm-solutions`, `/contact` |
| `/blog/building-industry-ready-skills-during-your-it-internship` | Getting Real Value From an IT Internship | `/internship`, `/courses/mern-stack-development`, `/courses/python-development` |
| `/blog/how-to-choose-a-digital-marketing-agency-in-ahmedabad` | Choosing a Digital Marketing Agency | `/services/social-media-marketing`, `/services/seo`, `/contact` |
| `/blog/benefits-of-custom-crm-and-erp-software-for-businesses` | Benefits of Custom CRM & ERP Software | `/services/crm-solutions`, `/services/erp-solutions`, `/contact` |
| `/blog/how-to-improve-google-business-profile-visibility` | Improving Google Business Profile Visibility | `/services/google-business-profile`, `/services/seo`, `/contact` |

---

## Non-Indexable / Protected Routes
- `/admin`, `/admin/login`, `/admin/*` → `noindex, nofollow` + disallowed in `robots.txt`
- `/api/*` → excluded from sitemap
- Any unknown URL → HTTP `404` status + `noindex, nofollow`

export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface FaqPair {
  q: string;
  a: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  short_desc: string;
  hero_subtitle: string;
  introduction: string;
  category: string;
  icon_key: string;
  image_url: string;
  offers: string[];
  features: string[];
  benefits: string[];
  process: ServiceProcessStep[];
  faqs: FaqPair[];
  sort_order: number;
  is_featured: boolean;
  is_published: boolean;
  seo_title: string;
  seo_description: string;
  og_image: string;
  created_at?: string;
  updated_at?: string;
}

export interface CourseItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  short_desc: string;
  introduction: string;
  what_you_learn: string[];
  syllabus: string[];
  skills: string[];
  practical_learning: string;
  duration: string;
  mode: string;
  fees: string;
  faqs: FaqPair[];
  image_url: string;
  sort_order: number;
  is_featured: boolean;
  is_published: boolean;
  seo_title: string;
  seo_description: string;
}

export interface InternshipDomain {
  id: number;
  slug: string;
  title: string;
  summary: string;
  skills: string[];
  duration: string;
  mode: string;
  eligibility: string;
  sort_order: number;
  is_published: boolean;
}

export interface ClientItem {
  id: number;
  name: string;
  subtitle: string;
  category: string;
  branches_count: number | null;
  description: string;
  logo_url: string;
  website_url: string;
  sort_order: number;
  is_published: number | boolean;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  summary: string;
  client_name: string;
  image_url: string;
  project_url: string;
  sort_order: number;
  is_published: number | boolean;
}

export interface TestimonialItem {
  id: number;
  author_name: string;
  role: string;
  company: string;
  quote: string;
  sort_order: number;
  is_published: number | boolean;
}

export interface BlogItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content_html?: string;
  featured_image: string;
  author_name: string;
  read_time: string;
  is_published: number | boolean;
  published_at: string;
  seo_title?: string;
  seo_description?: string;
  og_image?: string;
}

export interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: number | boolean;
}

export interface SeoMetaItem {
  id: number;
  route_path: string;
  page_title: string;
  meta_description: string;
  canonical_url: string;
  og_title?: string;
  og_description?: string;
  og_image: string;
  image_alt?: string;
  robots: string;
  schema_type: string;
}

export interface InquiryItem {
  id: number;
  type: 'contact' | 'service' | 'course' | 'internship';
  name: string;
  email: string;
  phone: string;
  company: string;
  college: string;
  service_slug: string;
  service_name: string;
  course_slug: string;
  course_name: string;
  domain: string;
  preferred_duration: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Converted' | 'Closed';
  follow_up_date: string | null;
  internal_notes: string;
  assigned_to: string;
  source_page: string;
  created_at: string;
  updated_at: string;
}

export interface InternshipApplicationItem {
  id: number;
  inquiry_id: number | null;
  full_name: string;
  phone: string;
  email: string;
  college: string;
  selected_domain: string;
  preferred_duration: string;
  message: string;
  status: 'New' | 'Contacted' | 'Shortlisted' | 'In Progress' | 'Accepted' | 'Rejected' | 'Closed';
  internal_notes: string;
  assigned_to: string;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  brand?: {
    companyName: string;
    tagline: string;
    logoUrl: string;
    logoLightUrl: string;
    faviconUrl: string;
    websiteUrl: string;
  };
  hero?: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaLink: string;
    secondaryCtaLabel: string;
    secondaryCtaLink: string;
    imageUrl: string;
  };
  intro?: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    imageUrl: string;
    ctaLabel: string;
    ctaLink: string;
  };
  whyChooseUs?: {
    eyebrow: string;
    headline: string;
    description: string;
    points: Array<{ title: string; description: string }>;
  };
  process?: {
    eyebrow: string;
    headline: string;
    steps: Array<{ number: string; title: string; description: string }>;
  };
  about?: {
    heroHeadline: string;
    heroSubtitle: string;
    storyTitle: string;
    storyParagraphs: string[];
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionText: string;
    expertise: Array<{ title: string; description: string }>;
    team: Array<{ name: string; role: string; bio: string; imageUrl?: string }>;
  };
  internship?: {
    eyebrow: string;
    headline: string;
    description: string;
    duration: string;
    mode: string;
    eligibility: string[];
    highlights: Array<{ title: string; description: string }>;
    imageUrl: string;
  };
  contact?: {
    companyName: string;
    address: string;
    phones: string[];
    email: string;
    website: string;
    whatsappNumber: string;
    whatsappMessage: string;
    mapEmbedUrl: string;
    officeHours: string;
  };
  cta?: {
    headline: string;
    subtitle: string;
    primaryLabel: string;
    primaryLink: string;
    secondaryLabel: string;
  };
  footer?: {
    description: string;
    copyrightText: string;
    socialLinks: {
      instagram?: string;
      facebook?: string;
      linkedin?: string;
      youtube?: string;
    };
  };
  analytics?: {
    ga4MeasurementId?: string;
    gtmContainerId?: string;
    gscVerificationMeta?: string;
  };
  legal?: {
    privacyPolicy: string;
    termsAndConditions: string;
  };
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: 'super_admin' | 'editor';
  created_at?: string;
}

export interface BootstrapData {
  settings: SiteSettings;
  services: ServiceItem[];
  courses: CourseItem[];
  domains: InternshipDomain[];
  clients: ClientItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  blogs: BlogItem[];
  seo: SeoMetaItem[];
}

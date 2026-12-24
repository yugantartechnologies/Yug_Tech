import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { db, initSchema, logActivity, safeJsonParse, DB_FILE_PATH } from './db.js';
import { seedDatabase } from './seed.js';
import {
  signToken,
  setAuthCookie,
  clearAuthCookie,
  requireAuth,
  requireRole,
  hashPassword,
  comparePassword,
} from './auth.js';

// Initialize schema & idempotent seed
initSchema();
await seedDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const SITE_URL = (process.env.SITE_URL || 'https://www.yugantartechnologies.com').replace(/\/$/, '');
const UPLOAD_DIR = process.env.UPLOAD_DIR
  ? path.resolve(process.env.UPLOAD_DIR)
  : path.resolve(process.cwd(), 'server', 'uploads');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.set('trust proxy', 1);

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false, // Allows Google Fonts, Google Maps iframe, GA4/GTM configured by admin
  })
);

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin) || origin.includes('localhost')) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(cookieParser());

// Serve uploaded media cleanly
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

// Rate limiters
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again shortly.' },
});

const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please wait a few minutes and try again.' },
});

// Upload storage (images only, max 5MB)
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '') || '.png';
    const base = path
      .basename(file.originalname, path.extname(file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40);
    cb(null, `${Date.now()}-${base || 'asset'}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'].includes(file.mimetype);
    if (!ok) {
      return cb(new Error('Only JPG, PNG, WebP, GIF, or SVG images are allowed.'));
    }
    return cb(null, true);
  },
});

// Helper serializers
const slugify = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const formatService = (row) =>
  row
    ? {
        id: row.id,
        slug: row.slug,
        title: row.title,
        short_desc: row.short_desc,
        hero_subtitle: row.hero_subtitle || '',
        introduction: row.introduction,
        category: row.category || 'Digital Marketing',
        icon_key: row.icon_key || 'Layers',
        image_url: row.image_url || '',
        offers: safeJsonParse(row.offers_json, []),
        features: safeJsonParse(row.features_json, []),
        benefits: safeJsonParse(row.benefits_json, []),
        process: safeJsonParse(row.process_json, []),
        faqs: safeJsonParse(row.faqs_json, []),
        sort_order: row.sort_order,
        is_featured: Boolean(row.is_featured),
        is_published: Boolean(row.is_published),
        seo_title: row.seo_title || '',
        seo_description: row.seo_description || '',
        og_image: row.og_image || '',
        created_at: row.created_at,
        updated_at: row.updated_at,
      }
    : null;

const formatCourse = (row) =>
  row
    ? {
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category || 'Development',
        short_desc: row.short_desc,
        introduction: row.introduction,
        what_you_learn: safeJsonParse(row.what_you_learn_json, []),
        syllabus: safeJsonParse(row.syllabus_json, []),
        skills: safeJsonParse(row.skills_json, []),
        practical_learning: row.practical_learning || '',
        duration: row.duration || '',
        mode: row.mode || '',
        fees: row.fees || '',
        faqs: safeJsonParse(row.faqs_json, []),
        image_url: row.image_url || '',
        sort_order: row.sort_order,
        is_featured: Boolean(row.is_featured),
        is_published: Boolean(row.is_published),
        seo_title: row.seo_title || '',
        seo_description: row.seo_description || '',
        created_at: row.created_at,
        updated_at: row.updated_at,
      }
    : null;

const formatDomain = (row) =>
  row
    ? {
        id: row.id,
        slug: row.slug,
        title: row.title,
        summary: row.summary,
        skills: safeJsonParse(row.skills_json, []),
        duration: row.duration || '',
        mode: row.mode || '',
        eligibility: row.eligibility || '',
        sort_order: row.sort_order,
        is_published: Boolean(row.is_published),
      }
    : null;

function getAllSettings() {
  const rows = db.prepare('SELECT key, value_json FROM site_settings').all();
  const out = {};
  for (const r of rows) {
    out[r.key] = safeJsonParse(r.value_json, {});
  }
  return out;
}

function escapeCsvCell(value) {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  if (/[",]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function escapeHtmlAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// =========================================================
// Health Check
// =========================================================
app.get('/api/health', (_req, res) => {
  try {
    const dbCheck = db.prepare('SELECT 1 as ok').get();
    res.json({
      status: 'ok',
      database: dbCheck.ok === 1 ? 'connected' : 'error',
      dbPath: path.basename(DB_FILE_PATH),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

// =========================================================
// Public SEO Files: sitemap.xml & robots.txt
// =========================================================
app.get('/robots.txt', (_req, res) => {
  const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /api/admin
Disallow: /api/auth

Sitemap: ${SITE_URL}/sitemap.xml
`;
  res.type('text/plain').send(body);
});

app.get('/sitemap.xml', (_req, res) => {
  // Respect any route marked noindex in seo_meta
  const noindexRows = db
    .prepare(`SELECT route_path FROM seo_meta WHERE lower(robots) LIKE '%noindex%'`)
    .all()
    .map((r) => r.route_path);
  const noindexSet = new Set(noindexRows);

  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/services', priority: '0.9', changefreq: 'weekly' },
    { path: '/courses', priority: '0.8', changefreq: 'weekly' },
    { path: '/internship', priority: '0.8', changefreq: 'weekly' },
    { path: '/blog', priority: '0.8', changefreq: 'weekly' },
    { path: '/contact', priority: '0.9', changefreq: 'monthly' },
    { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
  ];

  const services = db.prepare('SELECT slug, updated_at FROM services WHERE is_published = 1').all();
  const courses = db.prepare('SELECT slug, updated_at FROM courses WHERE is_published = 1').all();
  const blogs = db.prepare('SELECT slug, updated_at FROM blogs WHERE is_published = 1').all();

  const urls = [];
  const today = new Date().toISOString().slice(0, 10);

  for (const s of staticPaths) {
    if (noindexSet.has(s.path)) continue;
    urls.push(
      `  <url>\n    <loc>${SITE_URL}${s.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${s.changefreq}</changefreq>\n    <priority>${s.priority}</priority>\n  </url>`
    );
  }
  for (const s of services) {
    const p = `/services/${s.slug}`;
    if (noindexSet.has(p)) continue;
    const mod = (s.updated_at || today).slice(0, 10);
    urls.push(
      `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    );
  }
  for (const c of courses) {
    const p = `/courses/${c.slug}`;
    if (noindexSet.has(p)) continue;
    const mod = (c.updated_at || today).slice(0, 10);
    urls.push(
      `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    );
  }
  for (const b of blogs) {
    const p = `/blog/${b.slug}`;
    if (noindexSet.has(p)) continue;
    const mod = (b.updated_at || today).slice(0, 10);
    urls.push(
      `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
  res.type('application/xml').send(xml);
});

// =========================================================
// Public API Routes
// =========================================================
app.get('/api/public/bootstrap', (_req, res) => {
  try {
    const settings = getAllSettings();
    const services = db
      .prepare('SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all()
      .map(formatService);
    const courses = db
      .prepare('SELECT * FROM courses WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all()
      .map(formatCourse);
    const domains = db
      .prepare('SELECT * FROM internship_domains WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all()
      .map(formatDomain);
    const clients = db
      .prepare('SELECT * FROM clients WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all();
    const projects = db
      .prepare('SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all();
    const testimonials = db
      .prepare('SELECT * FROM testimonials WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all();
    const faqs = db
      .prepare('SELECT * FROM faqs WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
      .all();
    const blogs = db
      .prepare('SELECT id, slug, title, category, excerpt, featured_image, author_name, read_time, published_at FROM blogs WHERE is_published = 1 ORDER BY published_at DESC, id DESC LIMIT 6')
      .all();
    const seo = db.prepare('SELECT * FROM seo_meta').all();

    res.json({
      settings,
      services,
      courses,
      domains,
      clients,
      projects,
      testimonials,
      faqs,
      blogs,
      seo,
    });
  } catch (err) {
    console.error('Bootstrap error:', err);
    res.status(500).json({ error: 'Unable to load website content.' });
  }
});

app.get('/api/public/services', (_req, res) => {
  const rows = db
    .prepare('SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map(formatService);
  res.json(rows);
});

app.get('/api/public/services/:slug', (req, res) => {
  const row = db
    .prepare('SELECT * FROM services WHERE slug = ? AND is_published = 1')
    .get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Service not found.' });
  res.json(formatService(row));
});

app.get('/api/public/courses', (_req, res) => {
  const rows = db
    .prepare('SELECT * FROM courses WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map(formatCourse);
  res.json(rows);
});

app.get('/api/public/courses/:slug', (req, res) => {
  const row = db
    .prepare('SELECT * FROM courses WHERE slug = ? AND is_published = 1')
    .get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Course not found.' });
  res.json(formatCourse(row));
});

app.get('/api/public/internship', (_req, res) => {
  const domains = db
    .prepare('SELECT * FROM internship_domains WHERE is_published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map(formatDomain);
  const settings = getAllSettings();
  res.json({ internship: settings.internship || {}, domains });
});

app.get('/api/public/blogs', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  let rows;
  if (category && category !== 'All') {
    rows = db
      .prepare('SELECT * FROM blogs WHERE is_published = 1 AND category = ? ORDER BY published_at DESC, id DESC')
      .all(category);
  } else {
    rows = db.prepare('SELECT * FROM blogs WHERE is_published = 1 ORDER BY published_at DESC, id DESC').all();
  }
  res.json(rows);
});

app.get('/api/public/blogs/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM blogs WHERE slug = ? AND is_published = 1').get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Article not found.' });
  res.json(row);
});

// =========================================================
// Public Form Submissions (Persisted in SQLite + Visible in Admin!)
// =========================================================
const inquirySchema = z.object({
  type: z.enum(['contact', 'service', 'course', 'internship']).default('contact'),
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(25),
  company: z.string().trim().max(160).optional().default(''),
  college: z.string().trim().max(200).optional().default(''),
  service_slug: z.string().trim().max(120).optional().default(''),
  service_name: z.string().trim().max(160).optional().default(''),
  course_slug: z.string().trim().max(120).optional().default(''),
  course_name: z.string().trim().max(160).optional().default(''),
  domain: z.string().trim().max(160).optional().default(''),
  preferred_duration: z.string().trim().max(100).optional().default(''),
  message: z.string().trim().max(3000).optional().default(''),
  source_page: z.string().trim().max(200).optional().default(''),
});

app.post('/api/inquiries', publicFormLimiter, (req, res) => {
  const rawBody = { ...(req.body || {}) };
  if (!rawBody.name && rawBody.full_name) rawBody.name = rawBody.full_name;
  if (!rawBody.domain && rawBody.selected_domain) rawBody.domain = rawBody.selected_domain;
  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid form submission.',
      issues: parsed.error.issues,
    });
  }
  const d = parsed.data;
  try {
    const result = db
      .prepare(`
        INSERT INTO inquiries (
          type, name, email, phone, company, college,
          service_slug, service_name, course_slug, course_name,
          domain, preferred_duration, message, status, source_page
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)
      `)
      .run(
        d.type,
        d.name,
        d.email,
        d.phone,
        d.company,
        d.college,
        d.service_slug,
        d.service_name,
        d.course_slug,
        d.course_name,
        d.domain,
        d.preferred_duration,
        d.message,
        d.source_page
      );

    logActivity({
      action: 'CREATE',
      entityType: 'inquiry',
      entityId: result.lastInsertRowid,
      summary: `New ${d.type} inquiry from ${d.name}${d.service_name ? ` (${d.service_name})` : ''}${d.course_name ? ` (${d.course_name})` : ''}`,
    });

    res.status(201).json({
      success: true,
      id: Number(result.lastInsertRowid),
      message: 'Thank you! Your inquiry has been received. Our team will get in touch with you shortly.',
    });
  } catch (err) {
    console.error('Inquiry save error:', err);
    res.status(500).json({ error: 'Unable to save your inquiry right now. Please try again.' });
  }
});

const internshipAppSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(25),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  college: z.string().trim().min(2, 'Please enter your college or institute name').max(200),
  selected_domain: z.string().trim().min(2, 'Please select an internship domain').max(160),
  preferred_duration: z.string().trim().max(100).optional().default('3 Months'),
  message: z.string().trim().max(3000).optional().default(''),
});

app.post('/api/internship-applications', publicFormLimiter, (req, res) => {
  const rawBody = { ...(req.body || {}) };
  if (!rawBody.full_name && rawBody.name) rawBody.full_name = rawBody.name;
  if (!rawBody.selected_domain && rawBody.domain) rawBody.selected_domain = rawBody.domain;
  const parsed = internshipAppSchema.safeParse(rawBody);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid application submission.',
      issues: parsed.error.issues,
    });
  }
  const d = parsed.data;
  try {
    // Also mirror cleanly into unified inquiries table so admin sees all leads in one place!
    const inqResult = db
      .prepare(`
        INSERT INTO inquiries (
          type, name, email, phone, college, domain, preferred_duration, message, status, source_page
        ) VALUES ('internship', ?, ?, ?, ?, ?, ?, ?, 'New', '/internship')
      `)
      .run(d.full_name, d.email, d.phone, d.college, d.selected_domain, d.preferred_duration, d.message);

    const appResult = db
      .prepare(`
        INSERT INTO internship_applications (
          inquiry_id, full_name, phone, email, college, selected_domain, preferred_duration, message, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New')
      `)
      .run(
        inqResult.lastInsertRowid,
        d.full_name,
        d.phone,
        d.email,
        d.college,
        d.selected_domain,
        d.preferred_duration,
        d.message
      );

    logActivity({
      action: 'CREATE',
      entityType: 'internship_application',
      entityId: appResult.lastInsertRowid,
      summary: `New internship application from ${d.full_name} for ${d.selected_domain}`,
    });

    res.status(201).json({
      success: true,
      id: Number(appResult.lastInsertRowid),
      message: 'Your internship application has been submitted successfully. Our team will contact you with next steps.',
    });
  } catch (err) {
    console.error('Internship application error:', err);
    res.status(500).json({ error: 'Unable to submit your application right now. Please try again.' });
  }
});

// =========================================================
// Auth Routes
// =========================================================
app.post('/api/auth/login', authLimiter, async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const ok = await comparePassword(password, user.password_hash);
  if (!ok) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = signToken(user);
  setAuthCookie(res, token);
  logActivity({
    userId: user.id,
    userName: user.name,
    action: 'LOGIN',
    entityType: 'user',
    entityId: user.id,
    summary: `${user.name} signed into the admin panel`,
  });

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.post('/api/auth/logout', (_req, res) => {
  clearAuthCookie(res);
  res.json({ success: true });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  const user = db.prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(401).json({ error: 'User not found.' });
  res.json({ user });
});

app.post('/api/auth/change-password', requireAuth, async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword || String(newPassword).length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
  }
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  const ok = await comparePassword(currentPassword, user.password_hash);
  if (!ok) {
    return res.status(400).json({ error: 'Current password is incorrect.' });
  }
  const newHash = await hashPassword(String(newPassword));
  db.prepare(`UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?`).run(newHash, user.id);
  logActivity({
    userId: user.id,
    userName: user.name,
    action: 'UPDATE',
    entityType: 'user',
    entityId: user.id,
    summary: `${user.name} updated their password`,
  });
  res.json({ success: true, message: 'Password updated successfully.' });
});

// =========================================================
// Protected Admin Routes
// =========================================================
const admin = express.Router();
admin.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});
admin.use(requireAuth);

// File upload endpoint
admin.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided.' });
  }
  const url = `/uploads/${req.file.filename}`;
  logActivity({
    userId: req.user.id,
    userName: req.user.name,
    action: 'UPLOAD',
    entityType: 'media',
    summary: `Uploaded media file ${req.file.filename}`,
  });
  res.json({ url, filename: req.file.filename });
});

// Dashboard stats (100% real database counts!)
admin.get('/dashboard', (_req, res) => {
  const totalInquiries = db.prepare('SELECT COUNT(*) as c FROM inquiries').get().c;
  const newInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'New'").get().c;
  const contactedInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'Contacted'").get().c;
  const inProgressInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'In Progress'").get().c;
  const convertedInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'Converted'").get().c;
  const closedInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'Closed'").get().c;
  const courseInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE type = 'course'").get().c;
  const serviceInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE type = 'service'").get().c;
  const contactInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE type = 'contact'").get().c;
  const internshipApplications = db.prepare('SELECT COUNT(*) as c FROM internship_applications').get().c;
  const newInternshipApps = db.prepare("SELECT COUNT(*) as c FROM internship_applications WHERE status = 'New'").get().c;
  const publishedServices = db.prepare('SELECT COUNT(*) as c FROM services WHERE is_published = 1').get().c;
  const publishedCourses = db.prepare('SELECT COUNT(*) as c FROM courses WHERE is_published = 1').get().c;
  const publishedBlogs = db.prepare('SELECT COUNT(*) as c FROM blogs WHERE is_published = 1').get().c;
  const publishedClients = db.prepare('SELECT COUNT(*) as c FROM clients WHERE is_published = 1').get().c;

  const recentInquiries = db
    .prepare('SELECT * FROM inquiries ORDER BY created_at DESC, id DESC LIMIT 8')
    .all();
  const recentActivity = db
    .prepare('SELECT * FROM activity_logs ORDER BY created_at DESC, id DESC LIMIT 12')
    .all();

  res.json({
    stats: {
      totalInquiries,
      newInquiries,
      contactedInquiries,
      inProgressInquiries,
      convertedInquiries,
      closedInquiries,
      courseInquiries,
      serviceInquiries,
      contactInquiries,
      internshipApplications,
      newInternshipApps,
      publishedServices,
      publishedCourses,
      publishedBlogs,
      publishedClients,
    },
    recentInquiries,
    recentActivity,
  });
});

// ---- INQUIRIES CRUD + EXPORT ----
admin.get('/inquiries', (req, res) => {
  const { search = '', status = '', type = '', service = '', from = '', to = '' } = req.query;
  const clauses = [];
  const params = [];

  if (search) {
    clauses.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ? OR service_name LIKE ? OR course_name LIKE ? OR domain LIKE ?)');
    const like = `%${String(search).trim()}%`;
    params.push(like, like, like, like, like, like, like);
  }
  if (status && status !== 'All') {
    clauses.push('status = ?');
    params.push(String(status));
  }
  if (type && type !== 'All') {
    clauses.push('type = ?');
    params.push(String(type));
  }
  if (service && service !== 'All') {
    clauses.push('(service_slug = ? OR service_name = ?)');
    params.push(String(service), String(service));
  }
  if (from) {
    clauses.push('date(created_at) >= date(?)');
    params.push(String(from));
  }
  if (to) {
    clauses.push('date(created_at) <= date(?)');
    params.push(String(to));
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT * FROM inquiries ${where} ORDER BY created_at DESC, id DESC`).all(...params);
  res.json(rows);
});

admin.get('/inquiries/summary', (_req, res) => {
  const newInquiries = db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'New'").get().c;
  const totalInquiries = db.prepare('SELECT COUNT(*) as c FROM inquiries').get().c;
  res.json({ newInquiries, totalInquiries });
});

admin.get('/inquiries/export', (req, res) => {
  const rows = db.prepare('SELECT * FROM inquiries ORDER BY created_at DESC, id DESC').all();
  const headers = [
    'ID',
    'Type',
    'Name',
    'Email',
    'Phone',
    'Company',
    'College',
    'Service',
    'Course',
    'Domain',
    'Preferred Duration',
    'Status',
    'Follow-Up Date',
    'Assigned To',
    'Source Page',
    'Message',
    'Internal Notes',
    'Created At',
  ];
  const lines = [headers.join(',')];
  for (const r of rows) {
    lines.push(
      [
        r.id,
        r.type,
        r.name,
        r.email,
        r.phone,
        r.company,
        r.college,
        r.service_name,
        r.course_name,
        r.domain,
        r.preferred_duration,
        r.status,
        r.follow_up_date,
        r.assigned_to,
        r.source_page,
        r.message,
        r.internal_notes,
        r.created_at,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  }
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="yugantar-inquiries.csv"');
  res.send('\uFEFF' + lines.join('\r\n'));
});

admin.put('/inquiries/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Inquiry not found.' });

  const { status, follow_up_date, internal_notes, assigned_to } = req.body || {};
  const validStatuses = ['New', 'Contacted', 'In Progress', 'Converted', 'Closed'];
  const nextStatus = status && validStatuses.includes(status) ? status : existing.status;

  db.prepare(`
    UPDATE inquiries
    SET status = ?, follow_up_date = ?, internal_notes = ?, assigned_to = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    nextStatus,
    follow_up_date !== undefined ? follow_up_date : existing.follow_up_date,
    internal_notes !== undefined ? internal_notes : existing.internal_notes,
    assigned_to !== undefined ? assigned_to : existing.assigned_to,
    id
  );

  const updated = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
  logActivity({
    userId: req.user.id,
    userName: req.user.name,
    action: 'UPDATE',
    entityType: 'inquiry',
    entityId: id,
    summary: `Updated inquiry #${id} (${existing.name}) status to ${nextStatus}`,
  });
  res.json(updated);
});

admin.delete('/inquiries/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Inquiry not found.' });
  db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
  logActivity({
    userId: req.user.id,
    userName: req.user.name,
    action: 'DELETE',
    entityType: 'inquiry',
    entityId: id,
    summary: `Deleted inquiry #${id} (${existing.name})`,
  });
  res.json({ success: true });
});

// ---- SERVICES CRUD ----
admin.get('/services', (_req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY sort_order ASC, id ASC').all().map(formatService);
  res.json(rows);
});

admin.post('/services', (req, res) => {
  const b = req.body || {};
  const title = String(b.title || '').trim();
  const slug = slugify(b.slug || title);
  if (!title || !slug) return res.status(400).json({ error: 'Service title is required.' });
  try {
    const result = db
      .prepare(`
        INSERT INTO services (
          slug, title, short_desc, hero_subtitle, introduction, category, icon_key, image_url,
          offers_json, features_json, benefits_json, process_json, faqs_json,
          sort_order, is_featured, is_published, seo_title, seo_description, og_image
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        slug,
        title,
        b.short_desc || '',
        b.hero_subtitle || '',
        b.introduction || '',
        b.category || 'Digital Marketing',
        b.icon_key || 'Layers',
        b.image_url || '',
        JSON.stringify(Array.isArray(b.offers) ? b.offers : []),
        JSON.stringify(Array.isArray(b.features) ? b.features : []),
        JSON.stringify(Array.isArray(b.benefits) ? b.benefits : []),
        JSON.stringify(Array.isArray(b.process) ? b.process : []),
        JSON.stringify(Array.isArray(b.faqs) ? b.faqs : []),
        Number(b.sort_order) || 0,
        b.is_featured === false ? 0 : 1,
        b.is_published === false ? 0 : 1,
        b.seo_title || `${title} | Yugantar Technologies`,
        b.seo_description || b.short_desc || '',
        b.og_image || b.image_url || ''
      );
    const created = formatService(db.prepare('SELECT * FROM services WHERE id = ?').get(result.lastInsertRowid));
    logActivity({ userId: req.user.id, userName: req.user.name, action: 'CREATE', entityType: 'service', entityId: created.id, summary: `Created service "${title}"` });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message.includes('UNIQUE') ? 'A service with this slug already exists.' : err.message });
  }
});

admin.put('/services/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Service not found.' });
  const b = req.body || {};
  const title = b.title !== undefined ? String(b.title).trim() : existing.title;
  const slug = b.slug !== undefined ? slugify(b.slug || title) : existing.slug;
  try {
    db.prepare(`
      UPDATE services SET
        slug=?, title=?, short_desc=?, hero_subtitle=?, introduction=?, category=?, icon_key=?, image_url=?,
        offers_json=?, features_json=?, benefits_json=?, process_json=?, faqs_json=?,
        sort_order=?, is_featured=?, is_published=?, seo_title=?, seo_description=?, og_image=?,
        updated_at=datetime('now')
      WHERE id=?
    `).run(
      slug,
      title,
      b.short_desc ?? existing.short_desc,
      b.hero_subtitle ?? existing.hero_subtitle,
      b.introduction ?? existing.introduction,
      b.category ?? existing.category,
      b.icon_key ?? existing.icon_key,
      b.image_url ?? existing.image_url,
      JSON.stringify(Array.isArray(b.offers) ? b.offers : safeJsonParse(existing.offers_json, [])),
      JSON.stringify(Array.isArray(b.features) ? b.features : safeJsonParse(existing.features_json, [])),
      JSON.stringify(Array.isArray(b.benefits) ? b.benefits : safeJsonParse(existing.benefits_json, [])),
      JSON.stringify(Array.isArray(b.process) ? b.process : safeJsonParse(existing.process_json, [])),
      JSON.stringify(Array.isArray(b.faqs) ? b.faqs : safeJsonParse(existing.faqs_json, [])),
      b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
      b.is_featured !== undefined ? (b.is_featured ? 1 : 0) : existing.is_featured,
      b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
      b.seo_title ?? existing.seo_title,
      b.seo_description ?? existing.seo_description,
      b.og_image ?? existing.og_image,
      id
    );
    const updated = formatService(db.prepare('SELECT * FROM services WHERE id = ?').get(id));
    logActivity({ userId: req.user.id, userName: req.user.name, action: 'UPDATE', entityType: 'service', entityId: id, summary: `Updated service "${title}"` });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

admin.delete('/services/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Service not found.' });
  db.prepare('DELETE FROM services WHERE id = ?').run(id);
  logActivity({ userId: req.user.id, userName: req.user.name, action: 'DELETE', entityType: 'service', entityId: id, summary: `Deleted service "${existing.title}"` });
  res.json({ success: true });
});

// ---- COURSES CRUD ----
admin.get('/courses', (_req, res) => {
  const rows = db.prepare('SELECT * FROM courses ORDER BY sort_order ASC, id ASC').all().map(formatCourse);
  res.json(rows);
});

admin.post('/courses', (req, res) => {
  const b = req.body || {};
  const title = String(b.title || '').trim();
  const slug = slugify(b.slug || title);
  if (!title || !slug) return res.status(400).json({ error: 'Course title is required.' });
  try {
    const result = db
      .prepare(`
        INSERT INTO courses (
          slug, title, category, short_desc, introduction,
          what_you_learn_json, syllabus_json, skills_json, practical_learning,
          duration, mode, fees, faqs_json, image_url, sort_order, is_featured, is_published,
          seo_title, seo_description
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        slug,
        title,
        b.category || 'Development',
        b.short_desc || '',
        b.introduction || '',
        JSON.stringify(Array.isArray(b.what_you_learn) ? b.what_you_learn : []),
        JSON.stringify(Array.isArray(b.syllabus) ? b.syllabus : []),
        JSON.stringify(Array.isArray(b.skills) ? b.skills : []),
        b.practical_learning || '',
        b.duration || '',
        b.mode || '',
        b.fees || '',
        JSON.stringify(Array.isArray(b.faqs) ? b.faqs : []),
        b.image_url || '',
        Number(b.sort_order) || 0,
        b.is_featured === false ? 0 : 1,
        b.is_published === false ? 0 : 1,
        b.seo_title || `${title} | Yugantar Technologies`,
        b.seo_description || b.short_desc || ''
      );
    const created = formatCourse(db.prepare('SELECT * FROM courses WHERE id = ?').get(result.lastInsertRowid));
    logActivity({ userId: req.user.id, userName: req.user.name, action: 'CREATE', entityType: 'course', entityId: created.id, summary: `Created course "${title}"` });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message.includes('UNIQUE') ? 'A course with this slug already exists.' : err.message });
  }
});

admin.put('/courses/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM courses WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Course not found.' });
  const b = req.body || {};
  const title = b.title !== undefined ? String(b.title).trim() : existing.title;
  const slug = b.slug !== undefined ? slugify(b.slug || title) : existing.slug;
  try {
    db.prepare(`
      UPDATE courses SET
        slug=?, title=?, category=?, short_desc=?, introduction=?,
        what_you_learn_json=?, syllabus_json=?, skills_json=?, practical_learning=?,
        duration=?, mode=?, fees=?, faqs_json=?, image_url=?, sort_order=?, is_featured=?, is_published=?,
        seo_title=?, seo_description=?, updated_at=datetime('now')
      WHERE id=?
    `).run(
      slug,
      title,
      b.category ?? existing.category,
      b.short_desc ?? existing.short_desc,
      b.introduction ?? existing.introduction,
      JSON.stringify(Array.isArray(b.what_you_learn) ? b.what_you_learn : safeJsonParse(existing.what_you_learn_json, [])),
      JSON.stringify(Array.isArray(b.syllabus) ? b.syllabus : safeJsonParse(existing.syllabus_json, [])),
      JSON.stringify(Array.isArray(b.skills) ? b.skills : safeJsonParse(existing.skills_json, [])),
      b.practical_learning ?? existing.practical_learning,
      b.duration ?? existing.duration,
      b.mode ?? existing.mode,
      b.fees ?? existing.fees,
      JSON.stringify(Array.isArray(b.faqs) ? b.faqs : safeJsonParse(existing.faqs_json, [])),
      b.image_url ?? existing.image_url,
      b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
      b.is_featured !== undefined ? (b.is_featured ? 1 : 0) : existing.is_featured,
      b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
      b.seo_title ?? existing.seo_title,
      b.seo_description ?? existing.seo_description,
      id
    );
    const updated = formatCourse(db.prepare('SELECT * FROM courses WHERE id = ?').get(id));
    logActivity({ userId: req.user.id, userName: req.user.name, action: 'UPDATE', entityType: 'course', entityId: id, summary: `Updated course "${title}"` });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

admin.delete('/courses/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM courses WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Course not found.' });
  db.prepare('DELETE FROM courses WHERE id = ?').run(id);
  logActivity({ userId: req.user.id, userName: req.user.name, action: 'DELETE', entityType: 'course', entityId: id, summary: `Deleted course "${existing.title}"` });
  res.json({ success: true });
});

// ---- INTERNSHIP DOMAINS & APPLICATIONS ----
admin.get('/internship-domains', (_req, res) => {
  const rows = db.prepare('SELECT * FROM internship_domains ORDER BY sort_order ASC, id ASC').all().map(formatDomain);
  res.json(rows);
});

admin.post('/internship-domains', (req, res) => {
  const b = req.body || {};
  const title = String(b.title || '').trim();
  const slug = slugify(b.slug || title);
  if (!title || !slug) return res.status(400).json({ error: 'Domain title is required.' });
  try {
    const result = db
      .prepare(`
        INSERT INTO internship_domains (slug, title, summary, skills_json, duration, mode, eligibility, sort_order, is_published)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        slug,
        title,
        b.summary || '',
        JSON.stringify(Array.isArray(b.skills) ? b.skills : []),
        b.duration || '',
        b.mode || '',
        b.eligibility || '',
        Number(b.sort_order) || 0,
        b.is_published === false ? 0 : 1
      );
    const created = formatDomain(db.prepare('SELECT * FROM internship_domains WHERE id = ?').get(result.lastInsertRowid));
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

admin.put('/internship-domains/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM internship_domains WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Domain not found.' });
  const b = req.body || {};
  db.prepare(`
    UPDATE internship_domains SET
      slug=?, title=?, summary=?, skills_json=?, duration=?, mode=?, eligibility=?, sort_order=?, is_published=?,
      updated_at=datetime('now')
    WHERE id=?
  `).run(
    b.slug ? slugify(b.slug) : existing.slug,
    b.title ?? existing.title,
    b.summary ?? existing.summary,
    JSON.stringify(Array.isArray(b.skills) ? b.skills : safeJsonParse(existing.skills_json, [])),
    b.duration ?? existing.duration,
    b.mode ?? existing.mode,
    b.eligibility ?? existing.eligibility,
    b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
    b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
    id
  );
  res.json(formatDomain(db.prepare('SELECT * FROM internship_domains WHERE id = ?').get(id)));
});

admin.delete('/internship-domains/:id', (req, res) => {
  db.prepare('DELETE FROM internship_domains WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

admin.get('/internship-applications', (req, res) => {
  const { search = '', status = '', domain = '' } = req.query;
  const clauses = [];
  const params = [];
  if (search) {
    clauses.push('(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR college LIKE ?)');
    const like = `%${String(search).trim()}%`;
    params.push(like, like, like, like);
  }
  if (status && status !== 'All') {
    clauses.push('status = ?');
    params.push(String(status));
  }
  if (domain && domain !== 'All') {
    clauses.push('selected_domain = ?');
    params.push(String(domain));
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT * FROM internship_applications ${where} ORDER BY created_at DESC, id DESC`).all(...params);
  res.json(rows);
});

admin.get('/internship-applications/export', (_req, res) => {
  const rows = db.prepare('SELECT * FROM internship_applications ORDER BY created_at DESC, id DESC').all();
  const headers = ['ID', 'Full Name', 'Phone', 'Email', 'College', 'Domain', 'Preferred Duration', 'Status', 'Assigned To', 'Message', 'Internal Notes', 'Created At'];
  const lines = [headers.join(',')];
  for (const r of rows) {
    lines.push([r.id, r.full_name, r.phone, r.email, r.college, r.selected_domain, r.preferred_duration, r.status, r.assigned_to, r.message, r.internal_notes, r.created_at].map(escapeCsvCell).join(','));
  }
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="yugantar-internship-applications.csv"');
  res.send('\uFEFF' + lines.join('\r\n'));
});

admin.put('/internship-applications/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM internship_applications WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Application not found.' });
  const { status, internal_notes, assigned_to } = req.body || {};
  const valid = ['New', 'Contacted', 'Shortlisted', 'In Progress', 'Accepted', 'Rejected', 'Closed'];
  const nextStatus = status && valid.includes(status) ? status : existing.status;
  db.prepare(`
    UPDATE internship_applications SET status=?, internal_notes=?, assigned_to=?, updated_at=datetime('now') WHERE id=?
  `).run(nextStatus, internal_notes ?? existing.internal_notes, assigned_to ?? existing.assigned_to, id);

  // Keep linked unified inquiry row in sync
  if (existing.inquiry_id) {
    const mappedInquiryStatus =
      nextStatus === 'Accepted'
        ? 'Converted'
        : nextStatus === 'Rejected' || nextStatus === 'Closed'
        ? 'Closed'
        : nextStatus === 'Shortlisted' || nextStatus === 'In Progress'
        ? 'In Progress'
        : nextStatus === 'Contacted'
        ? 'Contacted'
        : 'New';
    db.prepare(`
      UPDATE inquiries SET status=?, internal_notes=?, assigned_to=?, updated_at=datetime('now') WHERE id=?
    `).run(mappedInquiryStatus, internal_notes ?? existing.internal_notes, assigned_to ?? existing.assigned_to, existing.inquiry_id);
  }
  logActivity({
    userId: req.user.id,
    userName: req.user.name,
    action: 'UPDATE',
    entityType: 'internship_application',
    entityId: id,
    summary: `Updated internship application #${id} (${existing.full_name}) to ${nextStatus}`,
  });
  res.json(db.prepare('SELECT * FROM internship_applications WHERE id = ?').get(id));
});

admin.delete('/internship-applications/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM internship_applications WHERE id = ?').get(id);
  db.prepare('DELETE FROM internship_applications WHERE id = ?').run(id);
  if (existing?.inquiry_id) {
    db.prepare('DELETE FROM inquiries WHERE id = ?').run(existing.inquiry_id);
  }
  if (existing) {
    logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'DELETE',
      entityType: 'internship_application',
      entityId: id,
      summary: `Deleted internship application #${id} (${existing.full_name})`,
    });
  }
  res.json({ success: true });
});

// ---- CLIENTS CRUD ----
admin.get('/clients', (_req, res) => {
  res.json(db.prepare('SELECT * FROM clients ORDER BY sort_order ASC, id ASC').all());
});

admin.post('/clients', (req, res) => {
  const b = req.body || {};
  if (!b.name) return res.status(400).json({ error: 'Client name is required.' });
  const result = db
    .prepare(`
      INSERT INTO clients (name, subtitle, category, branches_count, description, logo_url, website_url, sort_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      b.name,
      b.subtitle || '',
      b.category || 'Client',
      b.branches_count ? Number(b.branches_count) : null,
      b.description || '',
      b.logo_url || '',
      b.website_url || '',
      Number(b.sort_order) || 0,
      b.is_published === false ? 0 : 1
    );
  const created = db.prepare('SELECT * FROM clients WHERE id = ?').get(result.lastInsertRowid);
  logActivity({ userId: req.user.id, userName: req.user.name, action: 'CREATE', entityType: 'client', entityId: created.id, summary: `Added client "${b.name}"` });
  res.status(201).json(created);
});

admin.put('/clients/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM clients WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Client not found.' });
  const b = req.body || {};
  db.prepare(`
    UPDATE clients SET name=?, subtitle=?, category=?, branches_count=?, description=?, logo_url=?, website_url=?, sort_order=?, is_published=?, updated_at=datetime('now')
    WHERE id=?
  `).run(
    b.name ?? existing.name,
    b.subtitle ?? existing.subtitle,
    b.category ?? existing.category,
    b.branches_count !== undefined ? (b.branches_count === '' || b.branches_count === null ? null : Number(b.branches_count)) : existing.branches_count,
    b.description ?? existing.description,
    b.logo_url ?? existing.logo_url,
    b.website_url ?? existing.website_url,
    b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
    b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
    id
  );
  res.json(db.prepare('SELECT * FROM clients WHERE id = ?').get(id));
});

admin.delete('/clients/:id', (req, res) => {
  db.prepare('DELETE FROM clients WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// ---- PROJECTS CRUD ----
admin.get('/projects', (_req, res) => {
  res.json(db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, id DESC').all());
});

admin.post('/projects', (req, res) => {
  const b = req.body || {};
  if (!b.title) return res.status(400).json({ error: 'Project title is required.' });
  const result = db
    .prepare(`INSERT INTO projects (title, category, summary, client_name, image_url, project_url, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(b.title, b.category || 'Website Development', b.summary || '', b.client_name || '', b.image_url || '', b.project_url || '', Number(b.sort_order) || 0, b.is_published ? 1 : 0);
  res.status(201).json(db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid));
});

admin.put('/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Project not found.' });
  const b = req.body || {};
  db.prepare(`UPDATE projects SET title=?, category=?, summary=?, client_name=?, image_url=?, project_url=?, sort_order=?, is_published=?, updated_at=datetime('now') WHERE id=?`).run(
    b.title ?? existing.title,
    b.category ?? existing.category,
    b.summary ?? existing.summary,
    b.client_name ?? existing.client_name,
    b.image_url ?? existing.image_url,
    b.project_url ?? existing.project_url,
    b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
    b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
    id
  );
  res.json(db.prepare('SELECT * FROM projects WHERE id = ?').get(id));
});

admin.delete('/projects/:id', (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// ---- TESTIMONIALS CRUD ----
admin.get('/testimonials', (_req, res) => {
  res.json(db.prepare('SELECT * FROM testimonials ORDER BY sort_order ASC, id DESC').all());
});

admin.post('/testimonials', (req, res) => {
  const b = req.body || {};
  if (!b.author_name || !b.quote) return res.status(400).json({ error: 'Author name and quote are required.' });
  const result = db
    .prepare(`INSERT INTO testimonials (author_name, role, company, quote, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?)`)
    .run(b.author_name, b.role || '', b.company || '', b.quote, Number(b.sort_order) || 0, b.is_published ? 1 : 0);
  res.status(201).json(db.prepare('SELECT * FROM testimonials WHERE id = ?').get(result.lastInsertRowid));
});

admin.put('/testimonials/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Testimonial not found.' });
  const b = req.body || {};
  db.prepare(`UPDATE testimonials SET author_name=?, role=?, company=?, quote=?, sort_order=?, is_published=?, updated_at=datetime('now') WHERE id=?`).run(
    b.author_name ?? existing.author_name,
    b.role ?? existing.role,
    b.company ?? existing.company,
    b.quote ?? existing.quote,
    b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
    b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
    id
  );
  res.json(db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id));
});

admin.delete('/testimonials/:id', (req, res) => {
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// ---- BLOGS CRUD ----
admin.get('/blogs', (_req, res) => {
  res.json(db.prepare('SELECT * FROM blogs ORDER BY published_at DESC, id DESC').all());
});

admin.post('/blogs', (req, res) => {
  const b = req.body || {};
  const title = String(b.title || '').trim();
  const slug = slugify(b.slug || title);
  if (!title || !slug) return res.status(400).json({ error: 'Blog title is required.' });
  try {
    const result = db
      .prepare(`
        INSERT INTO blogs (slug, title, category, excerpt, content_html, featured_image, author_name, read_time, is_published, seo_title, seo_description, og_image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        slug,
        title,
        b.category || 'Digital Strategy',
        b.excerpt || '',
        b.content_html || '',
        b.featured_image || '',
        b.author_name || req.user.name || 'Yugantar Editorial Team',
        b.read_time || '5 min read',
        b.is_published === false ? 0 : 1,
        b.seo_title || `${title} | Yugantar Technologies`,
        b.seo_description || b.excerpt || '',
        b.og_image || b.featured_image || ''
      );
    const created = db.prepare('SELECT * FROM blogs WHERE id = ?').get(result.lastInsertRowid);
    logActivity({ userId: req.user.id, userName: req.user.name, action: 'CREATE', entityType: 'blog', entityId: created.id, summary: `Created blog "${title}"` });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message.includes('UNIQUE') ? 'An article with this slug already exists.' : err.message });
  }
});

admin.put('/blogs/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM blogs WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Article not found.' });
  const b = req.body || {};
  const title = b.title !== undefined ? String(b.title).trim() : existing.title;
  const slug = b.slug !== undefined ? slugify(b.slug || title) : existing.slug;
  db.prepare(`
    UPDATE blogs SET slug=?, title=?, category=?, excerpt=?, content_html=?, featured_image=?, author_name=?, read_time=?, is_published=?, seo_title=?, seo_description=?, og_image=?, updated_at=datetime('now')
    WHERE id=?
  `).run(
    slug,
    title,
    b.category ?? existing.category,
    b.excerpt ?? existing.excerpt,
    b.content_html ?? existing.content_html,
    b.featured_image ?? existing.featured_image,
    b.author_name ?? existing.author_name,
    b.read_time ?? existing.read_time,
    b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
    b.seo_title ?? existing.seo_title,
    b.seo_description ?? existing.seo_description,
    b.og_image ?? existing.og_image,
    id
  );
  res.json(db.prepare('SELECT * FROM blogs WHERE id = ?').get(id));
});

admin.delete('/blogs/:id', (req, res) => {
  db.prepare('DELETE FROM blogs WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// ---- FAQS CRUD ----
admin.get('/faqs', (_req, res) => {
  res.json(db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC').all());
});

admin.post('/faqs', (req, res) => {
  const b = req.body || {};
  if (!b.question || !b.answer) return res.status(400).json({ error: 'Question and answer are required.' });
  const result = db
    .prepare('INSERT INTO faqs (category, question, answer, sort_order, is_published) VALUES (?, ?, ?, ?, ?)')
    .run(b.category || 'General', b.question, b.answer, Number(b.sort_order) || 0, b.is_published === false ? 0 : 1);
  res.status(201).json(db.prepare('SELECT * FROM faqs WHERE id = ?').get(result.lastInsertRowid));
});

admin.put('/faqs/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM faqs WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'FAQ not found.' });
  const b = req.body || {};
  db.prepare(`UPDATE faqs SET category=?, question=?, answer=?, sort_order=?, is_published=?, updated_at=datetime('now') WHERE id=?`).run(
    b.category ?? existing.category,
    b.question ?? existing.question,
    b.answer ?? existing.answer,
    b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
    b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
    id
  );
  res.json(db.prepare('SELECT * FROM faqs WHERE id = ?').get(id));
});

admin.delete('/faqs/:id', (req, res) => {
  db.prepare('DELETE FROM faqs WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// ---- SITE SETTINGS (CMS) ----
admin.get('/settings', (_req, res) => {
  res.json(getAllSettings());
});

admin.put('/settings/:key', (req, res) => {
  const key = req.params.key;
  const val = req.body;
  if (!val || typeof val !== 'object') {
    return res.status(400).json({ error: 'Settings payload must be a JSON object.' });
  }
  db.prepare(`
    INSERT INTO site_settings (key, value_json, updated_at) VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')
  `).run(key, JSON.stringify(val));
  logActivity({
    userId: req.user.id,
    userName: req.user.name,
    action: 'UPDATE',
    entityType: 'settings',
    entityId: key,
    summary: `Updated website content section "${key}"`,
  });
  res.json({ key, value: val });
});

// ---- SEO META CRUD & AUDIT ----
admin.get('/seo', (_req, res) => {
  res.json(db.prepare('SELECT * FROM seo_meta ORDER BY route_path ASC').all());
});

admin.get('/seo/audit', (_req, res) => {
  const routes = db.prepare('SELECT route_path, page_title, meta_description, robots FROM seo_meta').all();
  const services = db.prepare('SELECT slug, title, seo_title, seo_description FROM services WHERE is_published = 1').all();
  const courses = db.prepare('SELECT slug, title, seo_title, seo_description FROM courses WHERE is_published = 1').all();
  const blogs = db.prepare('SELECT slug, title, seo_title, seo_description FROM blogs WHERE is_published = 1').all();

  const entries = [
    ...routes.map((r) => ({ path: r.route_path, title: r.page_title, description: r.meta_description, robots: r.robots })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.seo_title || s.title, description: s.seo_description || '', robots: 'index, follow' })),
    ...courses.map((c) => ({ path: `/courses/${c.slug}`, title: c.seo_title || c.title, description: c.seo_description || '', robots: 'index, follow' })),
    ...blogs.map((b) => ({ path: `/blog/${b.slug}`, title: b.seo_title || b.title, description: b.seo_description || '', robots: 'index, follow' })),
  ];

  const titleCounts = {};
  const descCounts = {};
  for (const e of entries) {
    const tk = (e.title || '').trim().toLowerCase();
    const dk = (e.description || '').trim().toLowerCase();
    if (tk) titleCounts[tk] = (titleCounts[tk] || 0) + 1;
    if (dk) descCounts[dk] = (descCounts[dk] || 0) + 1;
  }

  const issues = [];
  for (const e of entries) {
    const tLen = (e.title || '').trim().length;
    const dLen = (e.description || '').trim().length;
    if (tLen === 0) issues.push({ path: e.path, level: 'error', message: 'Missing meta title' });
    else if (tLen > 70) issues.push({ path: e.path, level: 'warn', message: `Title is ${tLen} chars (recommended <= 65)` });
    if (dLen === 0) issues.push({ path: e.path, level: 'error', message: 'Missing meta description' });
    else if (dLen < 110 || dLen > 165) issues.push({ path: e.path, level: 'warn', message: `Description is ${dLen} chars (recommended 120-160)` });
    if (titleCounts[(e.title || '').trim().toLowerCase()] > 1) {
      issues.push({ path: e.path, level: 'error', message: 'Duplicate meta title detected' });
    }
    if (descCounts[(e.description || '').trim().toLowerCase()] > 1) {
      issues.push({ path: e.path, level: 'error', message: 'Duplicate meta description detected' });
    }
  }

  res.json({ totalPages: entries.length, issues, entries });
});

admin.post('/seo', (req, res) => {
  const b = req.body || {};
  const routePath = String(b.route_path || '').trim();
  if (!routePath.startsWith('/')) return res.status(400).json({ error: 'Route path must start with /' });
  const title = String(b.page_title || '').trim();
  const desc = String(b.meta_description || '').trim();
  if (!title) return res.status(400).json({ error: 'Page SEO title is required.' });
  if (title.length > 90) return res.status(400).json({ error: 'Page SEO title must be 90 characters or fewer.' });
  if (!desc) return res.status(400).json({ error: 'Meta description is required.' });
  if (desc.length > 220) return res.status(400).json({ error: 'Meta description must be 220 characters or fewer.' });

  // Prevent duplicate title on another route
  const dupTitle = db
    .prepare('SELECT route_path FROM seo_meta WHERE lower(trim(page_title)) = lower(trim(?)) AND route_path != ?')
    .get(title, routePath);
  if (dupTitle) {
    return res.status(400).json({ error: `Duplicate title already used on "${dupTitle.route_path}". Each page must have a unique SEO title.` });
  }

  db.prepare(`
    INSERT INTO seo_meta (route_path, page_title, meta_description, canonical_url, og_title, og_description, og_image, image_alt, robots, schema_type, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(route_path) DO UPDATE SET
      page_title=excluded.page_title,
      meta_description=excluded.meta_description,
      canonical_url=excluded.canonical_url,
      og_title=excluded.og_title,
      og_description=excluded.og_description,
      og_image=excluded.og_image,
      image_alt=excluded.image_alt,
      robots=excluded.robots,
      schema_type=excluded.schema_type,
      updated_at=datetime('now')
  `).run(
    routePath,
    title,
    desc,
    b.canonical_url || `${SITE_URL}${routePath}`,
    b.og_title || '',
    b.og_description || '',
    b.og_image || '',
    b.image_alt || '',
    b.robots || 'index, follow',
    b.schema_type || 'WebPage'
  );
  logActivity({
    userId: req.user.id,
    userName: req.user.name,
    action: 'UPDATE',
    entityType: 'seo',
    entityId: routePath,
    summary: `Updated SEO metadata for ${routePath}`,
  });
  res.json(db.prepare('SELECT * FROM seo_meta WHERE route_path = ?').get(routePath));
});

admin.delete('/seo/:id', (req, res) => {
  db.prepare('DELETE FROM seo_meta WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// ---- ADMIN USERS (RBAC: super_admin only for mutating users) ----
admin.get('/users', (_req, res) => {
  res.json(db.prepare('SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY id ASC').all());
});

admin.post('/users', requireRole('super_admin'), async (req, res) => {
  const { name, email, password, role = 'editor' } = req.body || {};
  if (!name || !email || !password || String(password).length < 8) {
    return res.status(400).json({ error: 'Name, valid email, and password (8+ chars) are required.' });
  }
  if (!['super_admin', 'editor'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role.' });
  }
  try {
    const hash = await hashPassword(String(password));
    const result = db
      .prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
      .run(String(name).trim(), String(email).trim().toLowerCase(), hash, role);
    const created = db.prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
    logActivity({ userId: req.user.id, userName: req.user.name, action: 'CREATE', entityType: 'user', entityId: created.id, summary: `Created admin user ${created.email} (${role})` });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message.includes('UNIQUE') ? 'An admin user with this email already exists.' : err.message });
  }
});

admin.delete('/users/:id', requireRole('super_admin'), (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) {
    return res.status(400).json({ error: 'You cannot delete your own active account.' });
  }
  const target = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  if (!target) return res.status(404).json({ error: 'User not found.' });
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  logActivity({ userId: req.user.id, userName: req.user.name, action: 'DELETE', entityType: 'user', entityId: id, summary: `Removed admin user ${target.email}` });
  res.json({ success: true });
});

admin.get('/activity', (_req, res) => {
  res.json(db.prepare('SELECT * FROM activity_logs ORDER BY created_at DESC, id DESC LIMIT 100').all());
});

app.use('/api/admin', admin);

// Multer & API error handler
app.use('/api', (err, _req, res, _next) => {
  console.error('API error:', err.message);
  res.status(err.status || 400).json({ error: err.message || 'Request failed.' });
});

// =========================================================
// Serve Production React SPA with 301 Redirects, Real 404 & SSR SEO + Schema
// =========================================================
const LEGACY_REDIRECTS = {
  '/home': '/',
  '/services/web-development': '/services/website-development',
  '/services/smm': '/services/social-media-marketing',
  '/services/seo-services': '/services/seo',
  '/services/gbp': '/services/google-business-profile',
  '/services/google-business-profile-management': '/services/google-business-profile',
  '/services/event-shoots-videography': '/services/event-shoots',
  '/services/creative-content-branding': '/services/creative-content',
  '/services/ecommerce': '/services/ecommerce-solutions',
  '/courses/mern': '/courses/mern-stack-development',
  '/courses/python': '/courses/python-development',
  '/courses/java': '/courses/java-full-stack',
  '/internships': '/internship',
  '/blogs': '/blog',
  '/contact-us': '/contact',
  '/about-us': '/about',
  '/portfolio': '/services',
};

const KNOWN_STATIC_ROUTES = new Set([
  '/',
  '/about',
  '/services',
  '/courses',
  '/internship',
  '/blog',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
]);

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { index: false, maxAge: '7d' }));

  app.get('*', (req, res) => {
    // 1. Production HTTPS & preferred host enforcement (skip localhost / dev)
    const host = (req.headers.host || '').toLowerCase();
    const isLocal = host.includes('localhost') || host.includes('127.0.0.1');
    if (!isLocal && process.env.NODE_ENV === 'production' && SITE_URL.startsWith('https://')) {
      const targetHost = new URL(SITE_URL).host.toLowerCase();
      const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').toString().split(',')[0].trim();
      if (proto !== 'https' || (targetHost && host !== targetHost && host.replace(/^www\./, '') === targetHost.replace(/^www\./, ''))) {
        return res.redirect(301, `${SITE_URL}${req.originalUrl}`);
      }
    }

    // 2. Trailing slash canonicalization (301) for non-root paths
    if (req.path.length > 1 && req.path.endsWith('/')) {
      const cleanPath = req.path.replace(/\/+$/, '');
      const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
      return res.redirect(301, `${cleanPath}${qs}`);
    }

    const reqPath = req.path === '/' ? '/' : req.path.replace(/\/$/, '');

    // 3. Legacy URL 301 redirects
    if (LEGACY_REDIRECTS[reqPath]) {
      return res.redirect(301, LEGACY_REDIRECTS[reqPath]);
    }

    const indexPath = path.join(DIST_DIR, 'index.html');
    if (!fs.existsSync(indexPath)) return res.status(404).send('Frontend build not found.');

    let html = fs.readFileSync(indexPath, 'utf-8');

    // Determine whether this is a real known route or an authentic 404
    let isKnownRoute = KNOWN_STATIC_ROUTES.has(reqPath) || reqPath === '/admin' || reqPath.startsWith('/admin/');
    let title = '';
    let description = '';
    let ogTitle = '';
    let ogDescription = '';
    let canonical = `${SITE_URL}${reqPath}`;
    let ogImage = `${SITE_URL}/images/hero-agency.jpg`;
    let robots = reqPath.startsWith('/admin') ? 'noindex, nofollow' : 'index, follow';

    const settings = getAllSettings();
    const contact = settings.contact || {};
    const orgAddress = {
      '@type': 'PostalAddress',
      streetAddress: 'A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    };
    const baseOrgSchema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: contact.companyName || 'Yugantar Technologies',
      url: SITE_URL,
      logo: `${SITE_URL}/images/yugantar-logo-dark.png`,
      image: `${SITE_URL}/images/hero-agency.jpg`,
      email: contact.email || 'info@yugantartechnologies.com',
      telephone: '+91-9054372690',
      address: orgAddress,
      areaServed: { '@type': 'City', name: 'Ahmedabad' },
      contactPoint: [
        { '@type': 'ContactPoint', telephone: '+91-9054372690', contactType: 'customer service', areaServed: 'IN' },
        { '@type': 'ContactPoint', telephone: '+91-7859982605', contactType: 'sales', areaServed: 'IN' },
      ],
    };

    const jsonLdBlocks = [];
    const routeSeo = db.prepare('SELECT * FROM seo_meta WHERE route_path = ?').get(reqPath);
    if (routeSeo) {
      isKnownRoute = true;
      title = routeSeo.page_title;
      description = routeSeo.meta_description;
      ogTitle = routeSeo.og_title || title;
      ogDescription = routeSeo.og_description || description;
      canonical = routeSeo.canonical_url || canonical;
      if (routeSeo.og_image) ogImage = routeSeo.og_image.startsWith('http') ? routeSeo.og_image : `${SITE_URL}${routeSeo.og_image}`;
      robots = routeSeo.robots || robots;
    }

    if (reqPath === '/') {
      jsonLdBlocks.push(baseOrgSchema);
      jsonLdBlocks.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Yugantar Technologies',
        url: SITE_URL,
      });
    } else if (reqPath.startsWith('/services/')) {
      const slug = reqPath.replace('/services/', '');
      const svc = db.prepare('SELECT title, short_desc, seo_title, seo_description, og_image, image_url FROM services WHERE slug = ? AND is_published = 1').get(slug);
      if (svc) {
        isKnownRoute = true;
        title = title || svc.seo_title || `${svc.title} in Ahmedabad | Yugantar Technologies`;
        description = description || svc.seo_description || svc.short_desc;
        ogTitle = ogTitle || title;
        ogDescription = ogDescription || description;
        const img = svc.og_image || svc.image_url;
        if (img) ogImage = img.startsWith('http') ? img : `${SITE_URL}${img}`;
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: svc.title,
          description: description,
          provider: { '@type': 'ProfessionalService', name: 'Yugantar Technologies', url: SITE_URL },
          areaServed: { '@type': 'City', name: 'Ahmedabad' },
          url: canonical,
        });
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
            { '@type': 'ListItem', position: 3, name: svc.title, item: canonical },
          ],
        });
      }
    } else if (reqPath.startsWith('/courses/')) {
      const slug = reqPath.replace('/courses/', '');
      const crs = db.prepare('SELECT title, short_desc, seo_title, seo_description, image_url FROM courses WHERE slug = ? AND is_published = 1').get(slug);
      if (crs) {
        isKnownRoute = true;
        title = title || crs.seo_title || `${crs.title} in Ahmedabad | Yugantar Technologies`;
        description = description || crs.seo_description || crs.short_desc;
        ogTitle = ogTitle || title;
        ogDescription = ogDescription || description;
        if (crs.image_url) ogImage = crs.image_url.startsWith('http') ? crs.image_url : `${SITE_URL}${crs.image_url}`;
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: crs.title,
          description: description,
          provider: { '@type': 'Organization', name: 'Yugantar Technologies', sameAs: SITE_URL },
        });
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE_URL}/courses` },
            { '@type': 'ListItem', position: 3, name: crs.title, item: canonical },
          ],
        });
      }
    } else if (reqPath.startsWith('/blog/')) {
      const slug = reqPath.replace('/blog/', '');
      const blg = db.prepare('SELECT title, excerpt, seo_title, seo_description, og_image, featured_image, author_name, published_at, updated_at FROM blogs WHERE slug = ? AND is_published = 1').get(slug);
      if (blg) {
        isKnownRoute = true;
        title = title || blg.seo_title || `${blg.title} | Yugantar Technologies`;
        description = description || blg.seo_description || blg.excerpt;
        ogTitle = ogTitle || title;
        ogDescription = ogDescription || description;
        const img = blg.og_image || blg.featured_image;
        if (img) ogImage = img.startsWith('http') ? img : `${SITE_URL}${img}`;
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: blg.title,
          description: description,
          image: ogImage,
          author: { '@type': 'Organization', name: blg.author_name || 'Yugantar Technologies' },
          publisher: { '@type': 'Organization', name: 'Yugantar Technologies', logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/yugantar-logo-dark.png` } },
          datePublished: (blg.published_at || '').slice(0, 10),
          dateModified: (blg.updated_at || blg.published_at || '').slice(0, 10),
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        });
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: blg.title, item: canonical },
          ],
        });
      }
    } else if (reqPath === '/about' || reqPath === '/services' || reqPath === '/courses' || reqPath === '/internship' || reqPath === '/blog' || reqPath === '/contact') {
      const labelMap = {
        '/about': 'About',
        '/services': 'Services',
        '/courses': 'Courses',
        '/internship': 'Internship',
        '/blog': 'Blog',
        '/contact': 'Contact',
      };
      jsonLdBlocks.push(baseOrgSchema);
      jsonLdBlocks.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: labelMap[reqPath], item: canonical },
        ],
      });
    }

    if (!isKnownRoute) {
      res.status(404);
      title = 'Page Not Found (404) | Yugantar Technologies';
      description = 'The page you requested could not be found on Yugantar Technologies.';
      ogTitle = title;
      ogDescription = description;
      robots = 'noindex, nofollow';
    }

    if (title) {
      html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtmlAttr(title)}</title>`);
      html = html.replace(/<meta property="og:title" content=".*?"\s*\/>/i, `<meta property="og:title" content="${escapeHtmlAttr(ogTitle || title)}" />`);
    }
    if (description) {
      html = html.replace(/<meta\s+name="description"\s+content=".*?"\s*\/>/i, `<meta name="description" content="${escapeHtmlAttr(description)}" />`);
      html = html.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/>/i, `<meta property="og:description" content="${escapeHtmlAttr(ogDescription || description)}" />`);
    }
    html = html.replace(/<link rel="canonical" href=".*?"\s*\/>/i, `<link rel="canonical" href="${escapeHtmlAttr(canonical)}" />`);
    html = html.replace(/<meta name="robots" content=".*?"\s*\/>/i, `<meta name="robots" content="${escapeHtmlAttr(robots)}" />`);
    html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/i, `<meta property="og:url" content="${escapeHtmlAttr(canonical)}" />`);

    const extraHeadTags = [];
    if (!html.includes('og:image')) {
      extraHeadTags.push(`<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`);
    }
    if (!html.includes('twitter:card')) {
      extraHeadTags.push(`<meta name="twitter:card" content="summary_large_image" />`);
      extraHeadTags.push(`<meta name="twitter:title" content="${escapeHtmlAttr(ogTitle || title || 'Yugantar Technologies')}" />`);
      extraHeadTags.push(`<meta name="twitter:description" content="${escapeHtmlAttr(ogDescription || description)}" />`);
      extraHeadTags.push(`<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`);
    }
    for (const block of jsonLdBlocks) {
      extraHeadTags.push(`<script type="application/ld+json">${JSON.stringify(block)}</script>`);
    }
    if (extraHeadTags.length > 0) {
      html = html.replace('</head>', `  ${extraHeadTags.join('\n  ')}\n  </head>`);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  });
}

app.listen(PORT, () => {
  console.log(`Yugantar Technologies server running on http://localhost:${PORT}`);
  console.log(`Database file: ${DB_FILE_PATH}`);
});

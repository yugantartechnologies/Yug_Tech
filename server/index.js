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
import {
  pool,
  query,
  verifyConnection,
  initSchema,
  closeDatabase,
  logActivity,
  safeJsonParse,
  DB_TARGET,
  DB_SSL_ENABLED,
} from './db.js';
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

// Verify Neon PostgreSQL connectivity, initialize schema & run idempotent seed
try {
  await verifyConnection();
  await initSchema();
  await seedDatabase();
} catch (err) {
  console.error('Database startup failed:', err.message);
  process.exit(1);
}

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const SITE_URL = (process.env.SITE_URL || 'https://www.yugantartechnologies.com').replace(/\/$/, '');
const UPLOAD_DIR = process.env.UPLOAD_DIR
  ? path.resolve(process.env.UPLOAD_DIR)
  : path.resolve(process.cwd(), 'server', 'uploads');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.set('trust proxy', 1);

// Wrap async Express 4 route handlers so rejected promises reach the error middleware
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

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

async function getAllSettings() {
  const { rows } = await query('SELECT key, value_json FROM site_settings');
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

function toIsoDate(value, fallback) {
  if (!value) return fallback;
  const str = value instanceof Date ? value.toISOString() : String(value);
  return str.slice(0, 10) || fallback;
}

// =========================================================
// Health Check
// =========================================================
app.get('/api/health', async (_req, res) => {
  try {
    const dbCheck = await query('SELECT 1 AS ok');
    res.json({
      status: 'ok',
      database: dbCheck.rows[0]?.ok === 1 ? 'connected' : 'error',
      provider: 'postgresql',
      ssl: DB_SSL_ENABLED,
      dbHost: DB_TARGET,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Health check database error:', err.message);
    res.status(500).json({ status: 'error', database: 'disconnected', error: 'Database connection error.' });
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

app.get(
  '/sitemap.xml',
  asyncHandler(async (_req, res) => {
    // Respect any route marked noindex in seo_meta
    const [noindexRes, servicesRes, coursesRes, blogsRes] = await Promise.all([
      query(`SELECT route_path FROM seo_meta WHERE lower(robots) LIKE '%noindex%'`),
      query('SELECT slug, updated_at FROM services WHERE is_published = 1'),
      query('SELECT slug, updated_at FROM courses WHERE is_published = 1'),
      query('SELECT slug, updated_at FROM blogs WHERE is_published = 1'),
    ]);
    const noindexSet = new Set(noindexRes.rows.map((r) => r.route_path));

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

    const urls = [];
    const today = new Date().toISOString().slice(0, 10);

    for (const s of staticPaths) {
      if (noindexSet.has(s.path)) continue;
      urls.push(
        `  <url>\n    <loc>${SITE_URL}${s.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${s.changefreq}</changefreq>\n    <priority>${s.priority}</priority>\n  </url>`
      );
    }
    for (const s of servicesRes.rows) {
      const p = `/services/${s.slug}`;
      if (noindexSet.has(p)) continue;
      const mod = toIsoDate(s.updated_at, today);
      urls.push(
        `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
      );
    }
    for (const c of coursesRes.rows) {
      const p = `/courses/${c.slug}`;
      if (noindexSet.has(p)) continue;
      const mod = toIsoDate(c.updated_at, today);
      urls.push(
        `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
      );
    }
    for (const b of blogsRes.rows) {
      const p = `/blog/${b.slug}`;
      if (noindexSet.has(p)) continue;
      const mod = toIsoDate(b.updated_at, today);
      urls.push(
        `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
      );
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  })
);

// =========================================================
// Public API Routes
// =========================================================
app.get('/api/public/bootstrap', async (_req, res) => {
  try {
    const [
      settings,
      servicesRes,
      coursesRes,
      domainsRes,
      clientsRes,
      projectsRes,
      testimonialsRes,
      faqsRes,
      blogsRes,
      seoRes,
    ] = await Promise.all([
      getAllSettings(),
      query('SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query('SELECT * FROM courses WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query('SELECT * FROM internship_domains WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query('SELECT * FROM clients WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query('SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query('SELECT * FROM testimonials WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query('SELECT * FROM faqs WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      query(
        'SELECT id, slug, title, category, excerpt, featured_image, author_name, read_time, published_at FROM blogs WHERE is_published = 1 ORDER BY published_at DESC, id DESC LIMIT 6'
      ),
      query('SELECT * FROM seo_meta'),
    ]);

    res.json({
      settings,
      services: servicesRes.rows.map(formatService),
      courses: coursesRes.rows.map(formatCourse),
      domains: domainsRes.rows.map(formatDomain),
      clients: clientsRes.rows,
      projects: projectsRes.rows,
      testimonials: testimonialsRes.rows,
      faqs: faqsRes.rows,
      blogs: blogsRes.rows,
      seo: seoRes.rows,
    });
  } catch (err) {
    console.error('Bootstrap error:', err);
    res.status(500).json({ error: 'Unable to load website content.' });
  }
});

app.get(
  '/api/public/services',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC');
    res.json(rows.map(formatService));
  })
);

app.get(
  '/api/public/services/:slug',
  asyncHandler(async (req, res) => {
    const { rows } = await query('SELECT * FROM services WHERE slug = $1 AND is_published = 1', [req.params.slug]);
    if (!rows[0]) return res.status(404).json({ error: 'Service not found.' });
    res.json(formatService(rows[0]));
  })
);

app.get(
  '/api/public/courses',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM courses WHERE is_published = 1 ORDER BY sort_order ASC, id ASC');
    res.json(rows.map(formatCourse));
  })
);

app.get(
  '/api/public/courses/:slug',
  asyncHandler(async (req, res) => {
    const { rows } = await query('SELECT * FROM courses WHERE slug = $1 AND is_published = 1', [req.params.slug]);
    if (!rows[0]) return res.status(404).json({ error: 'Course not found.' });
    res.json(formatCourse(rows[0]));
  })
);

app.get(
  '/api/public/internship',
  asyncHandler(async (_req, res) => {
    const [domainsRes, settings] = await Promise.all([
      query('SELECT * FROM internship_domains WHERE is_published = 1 ORDER BY sort_order ASC, id ASC'),
      getAllSettings(),
    ]);
    res.json({ internship: settings.internship || {}, domains: domainsRes.rows.map(formatDomain) });
  })
);

app.get(
  '/api/public/blogs',
  asyncHandler(async (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    let result;
    if (category && category !== 'All') {
      result = await query(
        'SELECT * FROM blogs WHERE is_published = 1 AND category = $1 ORDER BY published_at DESC, id DESC',
        [category]
      );
    } else {
      result = await query('SELECT * FROM blogs WHERE is_published = 1 ORDER BY published_at DESC, id DESC');
    }
    res.json(result.rows);
  })
);

app.get(
  '/api/public/blogs/:slug',
  asyncHandler(async (req, res) => {
    const { rows } = await query('SELECT * FROM blogs WHERE slug = $1 AND is_published = 1', [req.params.slug]);
    if (!rows[0]) return res.status(404).json({ error: 'Article not found.' });
    res.json(rows[0]);
  })
);

// =========================================================
// Public Form Submissions (Persisted in PostgreSQL + Visible in Admin!)
// =========================================================
const inquirySchema = z.object({
  type: z.enum(['contact', 'service', 'course', 'internship']).default('contact'),
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(25),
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

app.post('/api/inquiries', publicFormLimiter, async (req, res) => {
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
    const result = await query(
      `
        INSERT INTO inquiries (
          type, name, email, phone, company, college,
          service_slug, service_name, course_slug, course_name,
          domain, preferred_duration, message, status, source_page
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, 'New', $14)
        RETURNING id
      `,
      [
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
        d.source_page,
      ]
    );
    const createdId = Number(result.rows[0].id);

    await logActivity({
      action: 'CREATE',
      entityType: 'inquiry',
      entityId: createdId,
      summary: `New ${d.type} inquiry from ${d.name}${d.service_name ? ` (${d.service_name})` : ''}${d.course_name ? ` (${d.course_name})` : ''}`,
    });

    res.status(201).json({
      success: true,
      id: createdId,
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

app.post('/api/internship-applications', publicFormLimiter, async (req, res) => {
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
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Mirror cleanly into unified inquiries table so admin sees all leads in one place
    const inqResult = await client.query(
      `
        INSERT INTO inquiries (
          type, name, email, phone, college, domain, preferred_duration, message, status, source_page
        ) VALUES ('internship', $1, $2, $3, $4, $5, $6, $7, 'New', '/internship')
        RETURNING id
      `,
      [d.full_name, d.email, d.phone, d.college, d.selected_domain, d.preferred_duration, d.message]
    );

    const appResult = await client.query(
      `
        INSERT INTO internship_applications (
          inquiry_id, full_name, phone, email, college, selected_domain, preferred_duration, message, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'New')
        RETURNING id
      `,
      [
        inqResult.rows[0].id,
        d.full_name,
        d.phone,
        d.email,
        d.college,
        d.selected_domain,
        d.preferred_duration,
        d.message,
      ]
    );

    await client.query('COMMIT');
    const createdId = Number(appResult.rows[0].id);

    await logActivity({
      action: 'CREATE',
      entityType: 'internship_application',
      entityId: createdId,
      summary: `New internship application from ${d.full_name} for ${d.selected_domain}`,
    });

    res.status(201).json({
      success: true,
      id: createdId,
      message: 'Your internship application has been submitted successfully. Our team will contact you with next steps.',
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('Internship application error:', err);
    res.status(500).json({ error: 'Unable to submit your application right now. Please try again.' });
  } finally {
    client.release();
  }
});

// =========================================================
// Auth Routes
// =========================================================
app.post(
  '/api/auth/login',
  authLimiter,
  asyncHandler(async (req, res) => {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const { rows } = await query('SELECT * FROM users WHERE email = $1', [email]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const ok = await comparePassword(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signToken(user);
    setAuthCookie(res, token);
    await logActivity({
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
  })
);

app.post('/api/auth/logout', (_req, res) => {
  clearAuthCookie(res);
  res.json({ success: true });
});

app.get(
  '/api/auth/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { rows } = await query('SELECT id, name, email, role, created_at FROM users WHERE id = $1', [req.user.id]);
    if (!rows[0]) return res.status(401).json({ error: 'User not found.' });
    res.json({ user: rows[0] });
  })
);

app.post(
  '/api/auth/change-password',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
    }
    const { rows } = await query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: 'User not found.' });
    }
    const ok = await comparePassword(currentPassword, user.password_hash);
    if (!ok) {
      return res.status(400).json({ error: 'Current password is incorrect.' });
    }
    const newHash = await hashPassword(String(newPassword));
    await query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [newHash, user.id]);
    await logActivity({
      userId: user.id,
      userName: user.name,
      action: 'UPDATE',
      entityType: 'user',
      entityId: user.id,
      summary: `${user.name} updated their password`,
    });
    res.json({ success: true, message: 'Password updated successfully.' });
  })
);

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
admin.post(
  '/upload',
  upload.single('file'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided.' });
    }
    const url = `/uploads/${req.file.filename}`;
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'UPLOAD',
      entityType: 'media',
      summary: `Uploaded media file ${req.file.filename}`,
    });
    res.json({ url, filename: req.file.filename });
  })
);

// Dashboard stats (100% real database counts!)
admin.get(
  '/dashboard',
  asyncHandler(async (_req, res) => {
    const [inqStatsRes, internStatsRes, contentStatsRes, recentInquiriesRes, recentActivityRes] = await Promise.all([
      query(`
        SELECT
          COUNT(*)::int AS total_inquiries,
          COUNT(*) FILTER (WHERE status = 'New')::int AS new_inquiries,
          COUNT(*) FILTER (WHERE status = 'Contacted')::int AS contacted_inquiries,
          COUNT(*) FILTER (WHERE status = 'In Progress')::int AS in_progress_inquiries,
          COUNT(*) FILTER (WHERE status = 'Converted')::int AS converted_inquiries,
          COUNT(*) FILTER (WHERE status = 'Closed')::int AS closed_inquiries,
          COUNT(*) FILTER (WHERE type = 'course')::int AS course_inquiries,
          COUNT(*) FILTER (WHERE type = 'service')::int AS service_inquiries,
          COUNT(*) FILTER (WHERE type = 'contact')::int AS contact_inquiries
        FROM inquiries
      `),
      query(`
        SELECT
          COUNT(*)::int AS internship_applications,
          COUNT(*) FILTER (WHERE status = 'New')::int AS new_internship_apps
        FROM internship_applications
      `),
      query(`
        SELECT
          (SELECT COUNT(*)::int FROM services WHERE is_published = 1) AS published_services,
          (SELECT COUNT(*)::int FROM courses WHERE is_published = 1) AS published_courses,
          (SELECT COUNT(*)::int FROM blogs WHERE is_published = 1) AS published_blogs,
          (SELECT COUNT(*)::int FROM clients WHERE is_published = 1) AS published_clients
      `),
      query('SELECT * FROM inquiries ORDER BY created_at DESC, id DESC LIMIT 8'),
      query('SELECT * FROM activity_logs ORDER BY created_at DESC, id DESC LIMIT 12'),
    ]);

    const i = inqStatsRes.rows[0] || {};
    const ia = internStatsRes.rows[0] || {};
    const cs = contentStatsRes.rows[0] || {};

    res.json({
      stats: {
        totalInquiries: i.total_inquiries ?? 0,
        newInquiries: i.new_inquiries ?? 0,
        contactedInquiries: i.contacted_inquiries ?? 0,
        inProgressInquiries: i.in_progress_inquiries ?? 0,
        convertedInquiries: i.converted_inquiries ?? 0,
        closedInquiries: i.closed_inquiries ?? 0,
        courseInquiries: i.course_inquiries ?? 0,
        serviceInquiries: i.service_inquiries ?? 0,
        contactInquiries: i.contact_inquiries ?? 0,
        internshipApplications: ia.internship_applications ?? 0,
        newInternshipApps: ia.new_internship_apps ?? 0,
        publishedServices: cs.published_services ?? 0,
        publishedCourses: cs.published_courses ?? 0,
        publishedBlogs: cs.published_blogs ?? 0,
        publishedClients: cs.published_clients ?? 0,
      },
      recentInquiries: recentInquiriesRes.rows,
      recentActivity: recentActivityRes.rows,
    });
  })
);

// ---- INQUIRIES CRUD + EXPORT ----
admin.get(
  '/inquiries',
  asyncHandler(async (req, res) => {
    const { search = '', status = '', type = '', service = '', from = '', to = '' } = req.query;
    const clauses = [];
    const params = [];

    if (search) {
      params.push(`%${String(search).trim()}%`);
      const p = `$${params.length}`;
      clauses.push(
        `(name ILIKE ${p} OR email ILIKE ${p} OR phone ILIKE ${p} OR message ILIKE ${p} OR service_name ILIKE ${p} OR course_name ILIKE ${p} OR domain ILIKE ${p})`
      );
    }
    if (status && status !== 'All') {
      params.push(String(status));
      clauses.push(`status = $${params.length}`);
    }
    if (type && type !== 'All') {
      params.push(String(type));
      clauses.push(`type = $${params.length}`);
    }
    if (service && service !== 'All') {
      params.push(String(service));
      const p = `$${params.length}`;
      clauses.push(`(service_slug = ${p} OR service_name = ${p})`);
    }
    if (from) {
      params.push(String(from));
      clauses.push(`created_at::date >= $${params.length}::date`);
    }
    if (to) {
      params.push(String(to));
      clauses.push(`created_at::date <= $${params.length}::date`);
    }

    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const { rows } = await query(`SELECT * FROM inquiries ${where} ORDER BY created_at DESC, id DESC`, params);
    res.json(rows);
  })
);

admin.get(
  '/inquiries/summary',
  asyncHandler(async (_req, res) => {
    const { rows } = await query(`
      SELECT
        COUNT(*) FILTER (WHERE status = 'New')::int AS new_inquiries,
        COUNT(*)::int AS total_inquiries
      FROM inquiries
    `);
    res.json({
      newInquiries: rows[0]?.new_inquiries ?? 0,
      totalInquiries: rows[0]?.total_inquiries ?? 0,
    });
  })
);

admin.get(
  '/inquiries/export',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM inquiries ORDER BY created_at DESC, id DESC');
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
  })
);

admin.put(
  '/inquiries/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM inquiries WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Inquiry not found.' });

    const { status, follow_up_date, internal_notes, assigned_to } = req.body || {};
    const validStatuses = ['New', 'Contacted', 'In Progress', 'Converted', 'Closed'];
    const nextStatus = status && validStatuses.includes(status) ? status : existing.status;

    const updatedRes = await query(
      `
        UPDATE inquiries
        SET status = $1, follow_up_date = $2, internal_notes = $3, assigned_to = $4, updated_at = NOW()
        WHERE id = $5
        RETURNING *
      `,
      [
        nextStatus,
        follow_up_date !== undefined ? follow_up_date : existing.follow_up_date,
        internal_notes !== undefined ? internal_notes : existing.internal_notes,
        assigned_to !== undefined ? assigned_to : existing.assigned_to,
        id,
      ]
    );

    const updated = updatedRes.rows[0];
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'UPDATE',
      entityType: 'inquiry',
      entityId: id,
      summary: `Updated inquiry #${id} (${existing.name}) status to ${nextStatus}`,
    });
    res.json(updated);
  })
);

admin.delete(
  '/inquiries/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM inquiries WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Inquiry not found.' });
    await query('DELETE FROM inquiries WHERE id = $1', [id]);
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'DELETE',
      entityType: 'inquiry',
      entityId: id,
      summary: `Deleted inquiry #${id} (${existing.name})`,
    });
    res.json({ success: true });
  })
);

// ---- SERVICES CRUD ----
admin.get(
  '/services',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM services ORDER BY sort_order ASC, id ASC');
    res.json(rows.map(formatService));
  })
);

admin.post(
  '/services',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    const slug = slugify(b.slug || title);
    if (!title || !slug) return res.status(400).json({ error: 'Service title is required.' });
    try {
      const result = await query(
        `
          INSERT INTO services (
            slug, title, short_desc, hero_subtitle, introduction, category, icon_key, image_url,
            offers_json, features_json, benefits_json, process_json, faqs_json,
            sort_order, is_featured, is_published, seo_title, seo_description, og_image
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
          RETURNING *
        `,
        [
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
          b.og_image || b.image_url || '',
        ]
      );
      const created = formatService(result.rows[0]);
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'CREATE',
        entityType: 'service',
        entityId: created.id,
        summary: `Created service "${title}"`,
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'A service with this slug already exists.' : err.message,
      });
    }
  })
);

admin.put(
  '/services/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM services WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Service not found.' });
    const b = req.body || {};
    const title = b.title !== undefined ? String(b.title).trim() : existing.title;
    const slug = b.slug !== undefined ? slugify(b.slug || title) : existing.slug;
    try {
      const updatedRes = await query(
        `
          UPDATE services SET
            slug=$1, title=$2, short_desc=$3, hero_subtitle=$4, introduction=$5, category=$6, icon_key=$7, image_url=$8,
            offers_json=$9, features_json=$10, benefits_json=$11, process_json=$12, faqs_json=$13,
            sort_order=$14, is_featured=$15, is_published=$16, seo_title=$17, seo_description=$18, og_image=$19,
            updated_at=NOW()
          WHERE id=$20
          RETURNING *
        `,
        [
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
          id,
        ]
      );
      const updated = formatService(updatedRes.rows[0]);
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'UPDATE',
        entityType: 'service',
        entityId: id,
        summary: `Updated service "${title}"`,
      });
      res.json(updated);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'A service with this slug already exists.' : err.message,
      });
    }
  })
);

admin.delete(
  '/services/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM services WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Service not found.' });
    await query('DELETE FROM services WHERE id = $1', [id]);
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'DELETE',
      entityType: 'service',
      entityId: id,
      summary: `Deleted service "${existing.title}"`,
    });
    res.json({ success: true });
  })
);

// ---- COURSES CRUD ----
admin.get(
  '/courses',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM courses ORDER BY sort_order ASC, id ASC');
    res.json(rows.map(formatCourse));
  })
);

admin.post(
  '/courses',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    const slug = slugify(b.slug || title);
    if (!title || !slug) return res.status(400).json({ error: 'Course title is required.' });
    try {
      const result = await query(
        `
          INSERT INTO courses (
            slug, title, category, short_desc, introduction,
            what_you_learn_json, syllabus_json, skills_json, practical_learning,
            duration, mode, fees, faqs_json, image_url, sort_order, is_featured, is_published,
            seo_title, seo_description
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
          RETURNING *
        `,
        [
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
          b.seo_description || b.short_desc || '',
        ]
      );
      const created = formatCourse(result.rows[0]);
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'CREATE',
        entityType: 'course',
        entityId: created.id,
        summary: `Created course "${title}"`,
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'A course with this slug already exists.' : err.message,
      });
    }
  })
);

admin.put(
  '/courses/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM courses WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Course not found.' });
    const b = req.body || {};
    const title = b.title !== undefined ? String(b.title).trim() : existing.title;
    const slug = b.slug !== undefined ? slugify(b.slug || title) : existing.slug;
    try {
      const updatedRes = await query(
        `
          UPDATE courses SET
            slug=$1, title=$2, category=$3, short_desc=$4, introduction=$5,
            what_you_learn_json=$6, syllabus_json=$7, skills_json=$8, practical_learning=$9,
            duration=$10, mode=$11, fees=$12, faqs_json=$13, image_url=$14, sort_order=$15, is_featured=$16, is_published=$17,
            seo_title=$18, seo_description=$19, updated_at=NOW()
          WHERE id=$20
          RETURNING *
        `,
        [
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
          id,
        ]
      );
      const updated = formatCourse(updatedRes.rows[0]);
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'UPDATE',
        entityType: 'course',
        entityId: id,
        summary: `Updated course "${title}"`,
      });
      res.json(updated);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'A course with this slug already exists.' : err.message,
      });
    }
  })
);

admin.delete(
  '/courses/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM courses WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Course not found.' });
    await query('DELETE FROM courses WHERE id = $1', [id]);
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'DELETE',
      entityType: 'course',
      entityId: id,
      summary: `Deleted course "${existing.title}"`,
    });
    res.json({ success: true });
  })
);

// ---- INTERNSHIP DOMAINS & APPLICATIONS ----
admin.get(
  '/internship-domains',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM internship_domains ORDER BY sort_order ASC, id ASC');
    res.json(rows.map(formatDomain));
  })
);

admin.post(
  '/internship-domains',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    const slug = slugify(b.slug || title);
    if (!title || !slug) return res.status(400).json({ error: 'Domain title is required.' });
    try {
      const result = await query(
        `
          INSERT INTO internship_domains (slug, title, summary, skills_json, duration, mode, eligibility, sort_order, is_published)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
          RETURNING *
        `,
        [
          slug,
          title,
          b.summary || '',
          JSON.stringify(Array.isArray(b.skills) ? b.skills : []),
          b.duration || '',
          b.mode || '',
          b.eligibility || '',
          Number(b.sort_order) || 0,
          b.is_published === false ? 0 : 1,
        ]
      );
      res.status(201).json(formatDomain(result.rows[0]));
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'A domain with this slug already exists.' : err.message,
      });
    }
  })
);

admin.put(
  '/internship-domains/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM internship_domains WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Domain not found.' });
    const b = req.body || {};
    try {
      const updatedRes = await query(
        `
          UPDATE internship_domains SET
            slug=$1, title=$2, summary=$3, skills_json=$4, duration=$5, mode=$6, eligibility=$7, sort_order=$8, is_published=$9,
            updated_at=NOW()
          WHERE id=$10
          RETURNING *
        `,
        [
          b.slug ? slugify(b.slug) : existing.slug,
          b.title ?? existing.title,
          b.summary ?? existing.summary,
          JSON.stringify(Array.isArray(b.skills) ? b.skills : safeJsonParse(existing.skills_json, [])),
          b.duration ?? existing.duration,
          b.mode ?? existing.mode,
          b.eligibility ?? existing.eligibility,
          b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
          b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
          id,
        ]
      );
      res.json(formatDomain(updatedRes.rows[0]));
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'A domain with this slug already exists.' : err.message,
      });
    }
  })
);

admin.delete(
  '/internship-domains/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM internship_domains WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

admin.get(
  '/internship-applications',
  asyncHandler(async (req, res) => {
    const { search = '', status = '', domain = '' } = req.query;
    const clauses = [];
    const params = [];
    if (search) {
      params.push(`%${String(search).trim()}%`);
      const p = `$${params.length}`;
      clauses.push(`(full_name ILIKE ${p} OR email ILIKE ${p} OR phone ILIKE ${p} OR college ILIKE ${p})`);
    }
    if (status && status !== 'All') {
      params.push(String(status));
      clauses.push(`status = $${params.length}`);
    }
    if (domain && domain !== 'All') {
      params.push(String(domain));
      clauses.push(`selected_domain = $${params.length}`);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const { rows } = await query(
      `SELECT * FROM internship_applications ${where} ORDER BY created_at DESC, id DESC`,
      params
    );
    res.json(rows);
  })
);

admin.get(
  '/internship-applications/export',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM internship_applications ORDER BY created_at DESC, id DESC');
    const headers = [
      'ID',
      'Full Name',
      'Phone',
      'Email',
      'College',
      'Domain',
      'Preferred Duration',
      'Status',
      'Assigned To',
      'Message',
      'Internal Notes',
      'Created At',
    ];
    const lines = [headers.join(',')];
    for (const r of rows) {
      lines.push(
        [
          r.id,
          r.full_name,
          r.phone,
          r.email,
          r.college,
          r.selected_domain,
          r.preferred_duration,
          r.status,
          r.assigned_to,
          r.message,
          r.internal_notes,
          r.created_at,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="yugantar-internship-applications.csv"');
    res.send('\uFEFF' + lines.join('\r\n'));
  })
);

admin.put(
  '/internship-applications/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM internship_applications WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Application not found.' });
    const { status, internal_notes, assigned_to } = req.body || {};
    const valid = ['New', 'Contacted', 'Shortlisted', 'In Progress', 'Accepted', 'Rejected', 'Closed'];
    const nextStatus = status && valid.includes(status) ? status : existing.status;

    const updatedRes = await query(
      `
        UPDATE internship_applications
        SET status=$1, internal_notes=$2, assigned_to=$3, updated_at=NOW()
        WHERE id=$4
        RETURNING *
      `,
      [nextStatus, internal_notes ?? existing.internal_notes, assigned_to ?? existing.assigned_to, id]
    );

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
      await query(
        `
          UPDATE inquiries SET status=$1, internal_notes=$2, assigned_to=$3, updated_at=NOW() WHERE id=$4
        `,
        [mappedInquiryStatus, internal_notes ?? existing.internal_notes, assigned_to ?? existing.assigned_to, existing.inquiry_id]
      );
    }
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'UPDATE',
      entityType: 'internship_application',
      entityId: id,
      summary: `Updated internship application #${id} (${existing.full_name}) to ${nextStatus}`,
    });
    res.json(updatedRes.rows[0]);
  })
);

admin.delete(
  '/internship-applications/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM internship_applications WHERE id = $1', [id]);
    const existing = rows[0];
    await query('DELETE FROM internship_applications WHERE id = $1', [id]);
    if (existing?.inquiry_id) {
      await query('DELETE FROM inquiries WHERE id = $1', [existing.inquiry_id]);
    }
    if (existing) {
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'DELETE',
        entityType: 'internship_application',
        entityId: id,
        summary: `Deleted internship application #${id} (${existing.full_name})`,
      });
    }
    res.json({ success: true });
  })
);

// ---- CLIENTS CRUD ----
admin.get(
  '/clients',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM clients ORDER BY sort_order ASC, id ASC');
    res.json(rows);
  })
);

admin.post(
  '/clients',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    if (!b.name) return res.status(400).json({ error: 'Client name is required.' });
    const result = await query(
      `
        INSERT INTO clients (name, subtitle, category, branches_count, description, logo_url, website_url, sort_order, is_published)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `,
      [
        b.name,
        b.subtitle || '',
        b.category || 'Client',
        b.branches_count ? Number(b.branches_count) : null,
        b.description || '',
        b.logo_url || '',
        b.website_url || '',
        Number(b.sort_order) || 0,
        b.is_published === false ? 0 : 1,
      ]
    );
    const created = result.rows[0];
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'CREATE',
      entityType: 'client',
      entityId: created.id,
      summary: `Added client "${b.name}"`,
    });
    res.status(201).json(created);
  })
);

admin.put(
  '/clients/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM clients WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Client not found.' });
    const b = req.body || {};
    const updatedRes = await query(
      `
        UPDATE clients
        SET name=$1, subtitle=$2, category=$3, branches_count=$4, description=$5, logo_url=$6, website_url=$7, sort_order=$8, is_published=$9, updated_at=NOW()
        WHERE id=$10
        RETURNING *
      `,
      [
        b.name ?? existing.name,
        b.subtitle ?? existing.subtitle,
        b.category ?? existing.category,
        b.branches_count !== undefined
          ? b.branches_count === '' || b.branches_count === null
            ? null
            : Number(b.branches_count)
          : existing.branches_count,
        b.description ?? existing.description,
        b.logo_url ?? existing.logo_url,
        b.website_url ?? existing.website_url,
        b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
        id,
      ]
    );
    res.json(updatedRes.rows[0]);
  })
);

admin.delete(
  '/clients/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM clients WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

// ---- PROJECTS CRUD ----
admin.get(
  '/projects',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM projects ORDER BY sort_order ASC, id DESC');
    res.json(rows);
  })
);

admin.post(
  '/projects',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    if (!b.title) return res.status(400).json({ error: 'Project title is required.' });
    const result = await query(
      `
        INSERT INTO projects (title, category, summary, client_name, image_url, project_url, sort_order, is_published)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `,
      [
        b.title,
        b.category || 'Website Development',
        b.summary || '',
        b.client_name || '',
        b.image_url || '',
        b.project_url || '',
        Number(b.sort_order) || 0,
        b.is_published ? 1 : 0,
      ]
    );
    res.status(201).json(result.rows[0]);
  })
);

admin.put(
  '/projects/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM projects WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Project not found.' });
    const b = req.body || {};
    const updatedRes = await query(
      `
        UPDATE projects
        SET title=$1, category=$2, summary=$3, client_name=$4, image_url=$5, project_url=$6, sort_order=$7, is_published=$8, updated_at=NOW()
        WHERE id=$9
        RETURNING *
      `,
      [
        b.title ?? existing.title,
        b.category ?? existing.category,
        b.summary ?? existing.summary,
        b.client_name ?? existing.client_name,
        b.image_url ?? existing.image_url,
        b.project_url ?? existing.project_url,
        b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
        id,
      ]
    );
    res.json(updatedRes.rows[0]);
  })
);

admin.delete(
  '/projects/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM projects WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

// ---- TESTIMONIALS CRUD ----
admin.get(
  '/testimonials',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM testimonials ORDER BY sort_order ASC, id DESC');
    res.json(rows);
  })
);

admin.post(
  '/testimonials',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    if (!b.author_name || !b.quote) return res.status(400).json({ error: 'Author name and quote are required.' });
    const result = await query(
      `
        INSERT INTO testimonials (author_name, role, company, quote, sort_order, is_published)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `,
      [b.author_name, b.role || '', b.company || '', b.quote, Number(b.sort_order) || 0, b.is_published ? 1 : 0]
    );
    res.status(201).json(result.rows[0]);
  })
);

admin.put(
  '/testimonials/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM testimonials WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Testimonial not found.' });
    const b = req.body || {};
    const updatedRes = await query(
      `
        UPDATE testimonials
        SET author_name=$1, role=$2, company=$3, quote=$4, sort_order=$5, is_published=$6, updated_at=NOW()
        WHERE id=$7
        RETURNING *
      `,
      [
        b.author_name ?? existing.author_name,
        b.role ?? existing.role,
        b.company ?? existing.company,
        b.quote ?? existing.quote,
        b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
        id,
      ]
    );
    res.json(updatedRes.rows[0]);
  })
);

admin.delete(
  '/testimonials/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM testimonials WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

// ---- BLOGS CRUD ----
admin.get(
  '/blogs',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM blogs ORDER BY published_at DESC, id DESC');
    res.json(rows);
  })
);

admin.post(
  '/blogs',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    const slug = slugify(b.slug || title);
    if (!title || !slug) return res.status(400).json({ error: 'Blog title is required.' });
    try {
      const result = await query(
        `
          INSERT INTO blogs (slug, title, category, excerpt, content_html, featured_image, author_name, read_time, is_published, seo_title, seo_description, og_image)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
          RETURNING *
        `,
        [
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
          b.og_image || b.featured_image || '',
        ]
      );
      const created = result.rows[0];
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'CREATE',
        entityType: 'blog',
        entityId: created.id,
        summary: `Created blog "${title}"`,
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'An article with this slug already exists.' : err.message,
      });
    }
  })
);

admin.put(
  '/blogs/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM blogs WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'Article not found.' });
    const b = req.body || {};
    const title = b.title !== undefined ? String(b.title).trim() : existing.title;
    const slug = b.slug !== undefined ? slugify(b.slug || title) : existing.slug;
    try {
      const updatedRes = await query(
        `
          UPDATE blogs
          SET slug=$1, title=$2, category=$3, excerpt=$4, content_html=$5, featured_image=$6, author_name=$7, read_time=$8, is_published=$9, seo_title=$10, seo_description=$11, og_image=$12, updated_at=NOW()
          WHERE id=$13
          RETURNING *
        `,
        [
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
          id,
        ]
      );
      res.json(updatedRes.rows[0]);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'An article with this slug already exists.' : err.message,
      });
    }
  })
);

admin.delete(
  '/blogs/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM blogs WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

// ---- FAQS CRUD ----
admin.get(
  '/faqs',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC');
    res.json(rows);
  })
);

admin.post(
  '/faqs',
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    if (!b.question || !b.answer) return res.status(400).json({ error: 'Question and answer are required.' });
    const result = await query(
      `
        INSERT INTO faqs (category, question, answer, sort_order, is_published)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `,
      [b.category || 'General', b.question, b.answer, Number(b.sort_order) || 0, b.is_published === false ? 0 : 1]
    );
    res.status(201).json(result.rows[0]);
  })
);

admin.put(
  '/faqs/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { rows } = await query('SELECT * FROM faqs WHERE id = $1', [id]);
    const existing = rows[0];
    if (!existing) return res.status(404).json({ error: 'FAQ not found.' });
    const b = req.body || {};
    const updatedRes = await query(
      `
        UPDATE faqs
        SET category=$1, question=$2, answer=$3, sort_order=$4, is_published=$5, updated_at=NOW()
        WHERE id=$6
        RETURNING *
      `,
      [
        b.category ?? existing.category,
        b.question ?? existing.question,
        b.answer ?? existing.answer,
        b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : existing.is_published,
        id,
      ]
    );
    res.json(updatedRes.rows[0]);
  })
);

admin.delete(
  '/faqs/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM faqs WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

// ---- SITE SETTINGS (CMS) ----
admin.get(
  '/settings',
  asyncHandler(async (_req, res) => {
    res.json(await getAllSettings());
  })
);

admin.put(
  '/settings/:key',
  asyncHandler(async (req, res) => {
    const key = req.params.key;
    const val = req.body;
    if (!val || typeof val !== 'object') {
      return res.status(400).json({ error: 'Settings payload must be a JSON object.' });
    }
    await query(
      `
        INSERT INTO site_settings (key, value_json, updated_at) VALUES ($1, $2, NOW())
        ON CONFLICT (key) DO UPDATE SET value_json = EXCLUDED.value_json, updated_at = NOW()
      `,
      [key, JSON.stringify(val)]
    );
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'UPDATE',
      entityType: 'settings',
      entityId: key,
      summary: `Updated website content section "${key}"`,
    });
    res.json({ key, value: val });
  })
);

// ---- SEO META CRUD & AUDIT ----
admin.get(
  '/seo',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM seo_meta ORDER BY route_path ASC');
    res.json(rows);
  })
);

admin.get(
  '/seo/audit',
  asyncHandler(async (_req, res) => {
    const [routesRes, servicesRes, coursesRes, blogsRes] = await Promise.all([
      query('SELECT route_path, page_title, meta_description, robots FROM seo_meta'),
      query('SELECT slug, title, seo_title, seo_description FROM services WHERE is_published = 1'),
      query('SELECT slug, title, seo_title, seo_description FROM courses WHERE is_published = 1'),
      query('SELECT slug, title, seo_title, seo_description FROM blogs WHERE is_published = 1'),
    ]);

    const entries = [
      ...routesRes.rows.map((r) => ({ path: r.route_path, title: r.page_title, description: r.meta_description, robots: r.robots })),
      ...servicesRes.rows.map((s) => ({ path: `/services/${s.slug}`, title: s.seo_title || s.title, description: s.seo_description || '', robots: 'index, follow' })),
      ...coursesRes.rows.map((c) => ({ path: `/courses/${c.slug}`, title: c.seo_title || c.title, description: c.seo_description || '', robots: 'index, follow' })),
      ...blogsRes.rows.map((b) => ({ path: `/blog/${b.slug}`, title: b.seo_title || b.title, description: b.seo_description || '', robots: 'index, follow' })),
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
  })
);

admin.post(
  '/seo',
  asyncHandler(async (req, res) => {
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
    const dupRes = await query(
      'SELECT route_path FROM seo_meta WHERE lower(trim(page_title)) = lower(trim($1)) AND route_path != $2',
      [title, routePath]
    );
    const dupTitle = dupRes.rows[0];
    if (dupTitle) {
      return res.status(400).json({
        error: `Duplicate title already used on "${dupTitle.route_path}". Each page must have a unique SEO title.`,
      });
    }

    const upsertRes = await query(
      `
        INSERT INTO seo_meta (route_path, page_title, meta_description, canonical_url, og_title, og_description, og_image, image_alt, robots, schema_type, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
        ON CONFLICT (route_path) DO UPDATE SET
          page_title=EXCLUDED.page_title,
          meta_description=EXCLUDED.meta_description,
          canonical_url=EXCLUDED.canonical_url,
          og_title=EXCLUDED.og_title,
          og_description=EXCLUDED.og_description,
          og_image=EXCLUDED.og_image,
          image_alt=EXCLUDED.image_alt,
          robots=EXCLUDED.robots,
          schema_type=EXCLUDED.schema_type,
          updated_at=NOW()
        RETURNING *
      `,
      [
        routePath,
        title,
        desc,
        b.canonical_url || `${SITE_URL}${routePath}`,
        b.og_title || '',
        b.og_description || '',
        b.og_image || '',
        b.image_alt || '',
        b.robots || 'index, follow',
        b.schema_type || 'WebPage',
      ]
    );
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'UPDATE',
      entityType: 'seo',
      entityId: routePath,
      summary: `Updated SEO metadata for ${routePath}`,
    });
    res.json(upsertRes.rows[0]);
  })
);

admin.delete(
  '/seo/:id',
  asyncHandler(async (req, res) => {
    await query('DELETE FROM seo_meta WHERE id = $1', [Number(req.params.id)]);
    res.json({ success: true });
  })
);

// ---- ADMIN USERS (RBAC: super_admin only for mutating users) ----
admin.get(
  '/users',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY id ASC');
    res.json(rows);
  })
);

admin.post(
  '/users',
  requireRole('super_admin'),
  asyncHandler(async (req, res) => {
    const { name, email, password, role = 'editor' } = req.body || {};
    if (!name || !email || !password || String(password).length < 8) {
      return res.status(400).json({ error: 'Name, valid email, and password (8+ chars) are required.' });
    }
    if (!['super_admin', 'editor'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role.' });
    }
    try {
      const hash = await hashPassword(String(password));
      const result = await query(
        'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at',
        [String(name).trim(), String(email).trim().toLowerCase(), hash, role]
      );
      const created = result.rows[0];
      await logActivity({
        userId: req.user.id,
        userName: req.user.name,
        action: 'CREATE',
        entityType: 'user',
        entityId: created.id,
        summary: `Created admin user ${created.email} (${role})`,
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({
        error: err.code === '23505' ? 'An admin user with this email already exists.' : err.message,
      });
    }
  })
);

admin.delete(
  '/users/:id',
  requireRole('super_admin'),
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (id === req.user.id) {
      return res.status(400).json({ error: 'You cannot delete your own active account.' });
    }
    const { rows } = await query('SELECT * FROM users WHERE id = $1', [id]);
    const target = rows[0];
    if (!target) return res.status(404).json({ error: 'User not found.' });
    await query('DELETE FROM users WHERE id = $1', [id]);
    await logActivity({
      userId: req.user.id,
      userName: req.user.name,
      action: 'DELETE',
      entityType: 'user',
      entityId: id,
      summary: `Removed admin user ${target.email}`,
    });
    res.json({ success: true });
  })
);

admin.get(
  '/activity',
  asyncHandler(async (_req, res) => {
    const { rows } = await query('SELECT * FROM activity_logs ORDER BY created_at DESC, id DESC LIMIT 100');
    res.json(rows);
  })
);

app.use('/api/admin', admin);

// Multer & API error handler
app.use('/api', (err, _req, res, _next) => {
  console.error('API error:', err.message);
  if (err.code === '22P02') {
    return res.status(400).json({ error: 'Invalid identifier format.' });
  }
  if (err.code === '23505') {
    return res.status(409).json({ error: 'A record with this unique value already exists.' });
  }
  if (['ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND', '57P01', '57P03'].includes(err.code)) {
    return res.status(503).json({ error: 'Database is temporarily unavailable. Please try again shortly.' });
  }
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

  app.get(
    '*',
    asyncHandler(async (req, res) => {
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

      const [settings, routeSeoRes] = await Promise.all([
        getAllSettings(),
        query('SELECT * FROM seo_meta WHERE route_path = $1', [reqPath]),
      ]);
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
      const routeSeo = routeSeoRes.rows[0];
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
        const svcRes = await query(
          'SELECT title, short_desc, seo_title, seo_description, og_image, image_url FROM services WHERE slug = $1 AND is_published = 1',
          [slug]
        );
        const svc = svcRes.rows[0];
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
        const crsRes = await query(
          'SELECT title, short_desc, seo_title, seo_description, image_url FROM courses WHERE slug = $1 AND is_published = 1',
          [slug]
        );
        const crs = crsRes.rows[0];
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
        const blgRes = await query(
          'SELECT title, excerpt, seo_title, seo_description, og_image, featured_image, author_name, published_at, updated_at FROM blogs WHERE slug = $1 AND is_published = 1',
          [slug]
        );
        const blg = blgRes.rows[0];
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
            datePublished: toIsoDate(blg.published_at, ''),
            dateModified: toIsoDate(blg.updated_at || blg.published_at, ''),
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
    })
  );
}

const server = app.listen(PORT, () => {
  console.log(`Yugantar Technologies server running on http://localhost:${PORT}`);
  console.log(`Database connected: PostgreSQL (${DB_TARGET}, SSL=${DB_SSL_ENABLED})`);
});

// Graceful shutdown
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    console.log(`${signal} received, shutting down gracefully...`);
    server.close(async () => {
      try {
        await closeDatabase();
      } catch (err) {
        console.error('Error closing PostgreSQL pool:', err.message);
      }
      process.exit(0);
    });
  });
}

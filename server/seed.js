import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { query, logActivity } from './db.js';
import { hashPassword } from './auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const snapshotPath = path.join(__dirname, 'seed-snapshot.json');

function toUtcIsoTimestamp(raw) {
  if (!raw) return new Date().toISOString();
  const str = String(raw).trim();
  if (!str) return new Date().toISOString();
  if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(str)) {
    const d = new Date(str);
    return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
  }
  const normalized = str.includes('T') ? `${str}Z` : `${str.replace(' ', 'T')}Z`;
  const d = new Date(normalized);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

async function getCount(tableName) {
  const res = await query(`SELECT COUNT(*)::int AS c FROM ${tableName}`);
  return res.rows[0]?.c ?? 0;
}

export async function seedDatabase() {
  // 1. Ensure default admin user exists (never overwrites existing users)
  const adminCount = await getCount('users');
  if (adminCount === 0) {
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@yugantartechnologies.com').toLowerCase().trim();
    const isProduction = process.env.NODE_ENV === 'production';
    const configuredAdminPassword = process.env.ADMIN_PASSWORD;
    if (isProduction && (!configuredAdminPassword || !configuredAdminPassword.trim())) {
      throw new Error(
        'ADMIN_PASSWORD environment variable must be explicitly configured in production when no admin users exist.'
      );
    }
    const adminPassword =
      configuredAdminPassword && configuredAdminPassword.trim()
        ? configuredAdminPassword
        : 'Yugantar@Admin2026';
    const adminName = process.env.ADMIN_NAME || 'Yugantar Administrator';
    const hash = await hashPassword(adminPassword);
    await query(
      'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      [adminName, adminEmail, hash, 'super_admin']
    );
    await logActivity({
      action: 'SEED',
      entityType: 'user',
      summary: `Initial administrator account provisioned (${adminEmail})`,
    });
  }

  // Load verified public content snapshot (ZERO users, ZERO passwords, ZERO inquiries)
  const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));

  // 2. Site Settings (idempotent per key — never overwrites admin edits)
  for (const row of snapshot.site_settings || []) {
    await query(
      'INSERT INTO site_settings (key, value_json) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING',
      [row.key, row.value_json]
    );
  }

  // 3. Services (12 official services, 100% unique images, NO Email Marketing)
  if ((await getCount('services')) === 0) {
    for (const s of snapshot.services || []) {
      await query(
        `
          INSERT INTO services (
            slug, title, short_desc, hero_subtitle, introduction, category, icon_key, image_url,
            offers_json, features_json, benefits_json, process_json, faqs_json,
            sort_order, is_featured, is_published, seo_title, seo_description, og_image
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
        `,
        [
          s.slug, s.title, s.short_desc, s.hero_subtitle || '', s.introduction,
          s.category, s.icon_key, s.image_url, s.offers_json, s.features_json,
          s.benefits_json, s.process_json, s.faqs_json, s.sort_order,
          s.is_featured, s.is_published, s.seo_title || '', s.seo_description || '', s.og_image || '',
        ]
      );
    }
  }

  // 4. Courses (6 courses, topic-matched images, blank unverified fees)
  if ((await getCount('courses')) === 0) {
    for (const c of snapshot.courses || []) {
      await query(
        `
          INSERT INTO courses (
            slug, title, category, short_desc, introduction,
            what_you_learn_json, syllabus_json, skills_json, practical_learning,
            duration, mode, fees, faqs_json, image_url,
            sort_order, is_featured, is_published, seo_title, seo_description
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
        `,
        [
          c.slug, c.title, c.category, c.short_desc, c.introduction,
          c.what_you_learn_json, c.syllabus_json, c.skills_json, c.practical_learning || '',
          c.duration || '', c.mode || '', c.fees || '', c.faqs_json, c.image_url || '',
          c.sort_order, c.is_featured, c.is_published, c.seo_title || '', c.seo_description || '',
        ]
      );
    }
  }

  // 5. Internship Domains (all 16 tracks)
  if ((await getCount('internship_domains')) === 0) {
    for (const d of snapshot.internship_domains || []) {
      await query(
        `
          INSERT INTO internship_domains (
            slug, title, summary, skills_json, duration, mode, eligibility, sort_order, is_published
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `,
        [
          d.slug, d.title, d.summary, d.skills_json, d.duration || '',
          d.mode || '', d.eligibility || '', d.sort_order, d.is_published,
        ]
      );
    }
  }

  // 6. Verified Clients ONLY
  if ((await getCount('clients')) === 0) {
    for (const cl of snapshot.clients || []) {
      await query(
        `
          INSERT INTO clients (
            name, subtitle, category, branches_count, description, logo_url, website_url, sort_order, is_published
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `,
        [
          cl.name, cl.subtitle || '', cl.category || '', cl.branches_count || 0,
          cl.description || '', cl.logo_url || '', cl.website_url || '', cl.sort_order, cl.is_published,
        ]
      );
    }
  }

  // 7. Projects & Testimonials (kept empty until verified items are added via Admin Panel)
  if ((await getCount('projects')) === 0) {
    for (const p of snapshot.projects || []) {
      await query(
        `
          INSERT INTO projects (title, category, client_name, summary, image_url, project_url, sort_order, is_published)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `,
        [
          p.title, p.category || '', p.client_name || '', p.summary || '',
          p.image_url || '', p.project_url || '', p.sort_order || 0, p.is_published ?? 1,
        ]
      );
    }
  }

  if ((await getCount('testimonials')) === 0) {
    for (const t of snapshot.testimonials || []) {
      await query(
        `
          INSERT INTO testimonials (author_name, role, company, quote, sort_order, is_published)
          VALUES ($1, $2, $3, $4, $5, $6)
        `,
        [
          t.author_name, t.role || '', t.company || '', t.quote,
          t.sort_order || 0, t.is_published ?? 1,
        ]
      );
    }
  }

  // 8. FAQs
  if ((await getCount('faqs')) === 0) {
    for (const f of snapshot.faqs || []) {
      await query(
        `
          INSERT INTO faqs (category, question, answer, sort_order, is_published)
          VALUES ($1, $2, $3, $4, $5)
        `,
        [
          f.category || 'General', f.question, f.answer, f.sort_order || 0, f.is_published ?? 1,
        ]
      );
    }
  }

  // 9. SEO Blog Articles (all 6 original Ahmedabad guides)
  if ((await getCount('blogs')) === 0) {
    for (const b of snapshot.blogs || []) {
      await query(
        `
          INSERT INTO blogs (
            slug, title, category, excerpt, content_html, featured_image, author_name,
            read_time, seo_title, seo_description, is_published, published_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        `,
        [
          b.slug, b.title, b.category || 'Digital Growth', b.excerpt || '', b.content_html || '',
          b.featured_image || '', b.author_name || 'Yugantar Technologies Team', b.read_time || '5 min read',
          b.seo_title || b.title, b.seo_description || b.excerpt || '', b.is_published ?? 1,
          toUtcIsoTimestamp(b.published_at),
        ]
      );
    }
  }

  // 10. SEO Meta Defaults (all 9 static routes with OG title/desc/alt)
  const baseUrl = (process.env.SITE_URL || 'https://www.yugantartechnologies.com').replace(/\/$/, '');
  for (const r of snapshot.seo_meta || []) {
    await query(
      `
        INSERT INTO seo_meta (
          route_path, page_title, meta_description, canonical_url, og_image, og_title, og_description, image_alt, robots, schema_type
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        ON CONFLICT (route_path) DO NOTHING
      `,
      [
        r.route_path,
        r.page_title,
        r.meta_description,
        r.canonical_url || `${baseUrl}${r.route_path}`,
        r.og_image || '/images/hero-agency.jpg',
        r.og_title || '',
        r.og_description || '',
        r.image_alt || '',
        r.robots || 'index, follow',
        r.schema_type || 'WebPage',
      ]
    );
  }
}

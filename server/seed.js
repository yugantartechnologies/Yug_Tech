import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, logActivity } from './db.js';
import { hashPassword } from './auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const snapshotPath = path.join(__dirname, 'seed-snapshot.json');

export async function seedDatabase() {
  // 1. Ensure default admin user exists (never overwrites existing users)
  const adminCount = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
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
    db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)').run(
      adminName,
      adminEmail,
      hash,
      'super_admin'
    );
    logActivity({
      action: 'SEED',
      entityType: 'user',
      summary: `Initial administrator account provisioned (${adminEmail})`,
    });
  }

  // Load verified public content snapshot (ZERO users, ZERO passwords, ZERO inquiries)
  const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));

  // 2. Site Settings (idempotent per key — never overwrites admin edits)
  const insertSetting = db.prepare('INSERT OR IGNORE INTO site_settings (key, value_json) VALUES (?, ?)');
  for (const row of snapshot.site_settings || []) {
    insertSetting.run(row.key, row.value_json);
  }

  // 3. Services (12 official services, 100% unique images, NO Email Marketing)
  if (db.prepare('SELECT COUNT(*) as c FROM services').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO services (
        slug, title, short_desc, hero_subtitle, introduction, category, icon_key, image_url,
        offers_json, features_json, benefits_json, process_json, faqs_json,
        sort_order, is_featured, is_published, seo_title, seo_description, og_image
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of snapshot.services || []) {
      stmt.run(
        s.slug, s.title, s.short_desc, s.hero_subtitle || '', s.introduction,
        s.category, s.icon_key, s.image_url, s.offers_json, s.features_json,
        s.benefits_json, s.process_json, s.faqs_json, s.sort_order,
        s.is_featured, s.is_published, s.seo_title || '', s.seo_description || '', s.og_image || ''
      );
    }
  }

  // 4. Courses (6 courses, topic-matched images, blank unverified fees)
  if (db.prepare('SELECT COUNT(*) as c FROM courses').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO courses (
        slug, title, category, short_desc, introduction,
        what_you_learn_json, syllabus_json, skills_json, practical_learning,
        duration, mode, fees, faqs_json, image_url,
        sort_order, is_featured, is_published, seo_title, seo_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of snapshot.courses || []) {
      stmt.run(
        c.slug, c.title, c.category, c.short_desc, c.introduction,
        c.what_you_learn_json, c.syllabus_json, c.skills_json, c.practical_learning || '',
        c.duration || '', c.mode || '', c.fees || '', c.faqs_json, c.image_url || '',
        c.sort_order, c.is_featured, c.is_published, c.seo_title || '', c.seo_description || ''
      );
    }
  }

  // 5. Internship Domains (all 16 tracks)
  if (db.prepare('SELECT COUNT(*) as c FROM internship_domains').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO internship_domains (
        slug, title, summary, skills_json, duration, mode, eligibility, sort_order, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const d of snapshot.internship_domains || []) {
      stmt.run(
        d.slug, d.title, d.summary, d.skills_json, d.duration || '',
        d.mode || '', d.eligibility || '', d.sort_order, d.is_published
      );
    }
  }

  // 6. Verified Clients ONLY
  if (db.prepare('SELECT COUNT(*) as c FROM clients').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO clients (
        name, subtitle, category, branches_count, description, logo_url, website_url, sort_order, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const cl of snapshot.clients || []) {
      stmt.run(
        cl.name, cl.subtitle || '', cl.category || '', cl.branches_count || 0,
        cl.description || '', cl.logo_url || '', cl.website_url || '', cl.sort_order, cl.is_published
      );
    }
  }

  // 7. Projects & Testimonials (kept empty until verified items are added via Admin Panel)
  if (db.prepare('SELECT COUNT(*) as c FROM projects').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO projects (title, category, client_name, summary, image_url, project_url, sort_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of snapshot.projects || []) {
      stmt.run(p.title, p.category || '', p.client_name || '', p.summary || '', p.image_url || '', p.project_url || '', p.sort_order || 0, p.is_published ?? 1);
    }
  }

  if (db.prepare('SELECT COUNT(*) as c FROM testimonials').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO testimonials (author_name, role, company, quote, sort_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const t of snapshot.testimonials || []) {
      stmt.run(t.author_name, t.role || '', t.company || '', t.quote, t.sort_order || 0, t.is_published ?? 1);
    }
  }

  // 8. FAQs
  if (db.prepare('SELECT COUNT(*) as c FROM faqs').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO faqs (category, question, answer, sort_order, is_published)
      VALUES (?, ?, ?, ?, ?)
    `);
    for (const f of snapshot.faqs || []) {
      stmt.run(f.category || 'General', f.question, f.answer, f.sort_order || 0, f.is_published ?? 1);
    }
  }

  // 9. SEO Blog Articles (all 6 original Ahmedabad guides)
  if (db.prepare('SELECT COUNT(*) as c FROM blogs').get().c === 0) {
    const stmt = db.prepare(`
      INSERT INTO blogs (
        slug, title, category, excerpt, content_html, featured_image, author_name,
        read_time, seo_title, seo_description, is_published, published_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const b of snapshot.blogs || []) {
      stmt.run(
        b.slug, b.title, b.category || 'Digital Growth', b.excerpt || '', b.content_html || '',
        b.featured_image || '', b.author_name || 'Yugantar Technologies Team', b.read_time || '5 min read',
        b.seo_title || b.title, b.seo_description || b.excerpt || '', b.is_published ?? 1, b.published_at || new Date().toISOString()
      );
    }
  }

  // 10. SEO Meta Defaults (all 9 static routes with OG title/desc/alt)
  const baseUrl = (process.env.SITE_URL || 'https://www.yugantartechnologies.com').replace(/\/$/, '');
  const insertSeo = db.prepare(`
    INSERT OR IGNORE INTO seo_meta (
      route_path, page_title, meta_description, canonical_url, og_image, og_title, og_description, image_alt, robots, schema_type
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const r of snapshot.seo_meta || []) {
    insertSeo.run(
      r.route_path,
      r.page_title,
      r.meta_description,
      r.canonical_url || `${baseUrl}${r.route_path}`,
      r.og_image || '/images/hero-agency.jpg',
      r.og_title || '',
      r.og_description || '',
      r.image_alt || '',
      r.robots || 'index, follow',
      r.schema_type || 'WebPage'
    );
  }
}

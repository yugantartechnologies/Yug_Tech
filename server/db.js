import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const defaultDbPath = path.resolve(process.cwd(), 'server', 'data', 'yugantar.db');
const dbPath = process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : defaultDbPath;

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
export const DB_FILE_PATH = dbPath;

// Enable WAL and foreign keys for reliable persistence and concurrency
db.exec(`PRAGMA journal_mode = WAL;`);
db.exec(`PRAGMA foreign_keys = ON;`);

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor' CHECK(role IN ('super_admin', 'editor')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'contact' CHECK(type IN ('contact', 'service', 'course', 'internship')),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      company TEXT,
      college TEXT,
      service_slug TEXT,
      service_name TEXT,
      course_slug TEXT,
      course_name TEXT,
      domain TEXT,
      preferred_duration TEXT,
      message TEXT,
      status TEXT NOT NULL DEFAULT 'New' CHECK(status IN ('New', 'Contacted', 'In Progress', 'Converted', 'Closed')),
      follow_up_date TEXT,
      internal_notes TEXT DEFAULT '',
      assigned_to TEXT DEFAULT '',
      source_page TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_desc TEXT NOT NULL,
      hero_subtitle TEXT DEFAULT '',
      introduction TEXT NOT NULL,
      category TEXT DEFAULT 'Digital Growth',
      icon_key TEXT DEFAULT 'Layers',
      image_url TEXT DEFAULT '',
      offers_json TEXT DEFAULT '[]',
      features_json TEXT DEFAULT '[]',
      benefits_json TEXT DEFAULT '[]',
      process_json TEXT DEFAULT '[]',
      faqs_json TEXT DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 1,
      is_published INTEGER NOT NULL DEFAULT 1,
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      og_image TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT DEFAULT 'Development',
      short_desc TEXT NOT NULL,
      introduction TEXT NOT NULL,
      what_you_learn_json TEXT DEFAULT '[]',
      syllabus_json TEXT DEFAULT '[]',
      skills_json TEXT DEFAULT '[]',
      practical_learning TEXT DEFAULT '',
      duration TEXT DEFAULT '',
      mode TEXT DEFAULT '',
      fees TEXT DEFAULT '',
      faqs_json TEXT DEFAULT '[]',
      image_url TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 1,
      is_published INTEGER NOT NULL DEFAULT 1,
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS internship_domains (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      skills_json TEXT DEFAULT '[]',
      duration TEXT DEFAULT '',
      mode TEXT DEFAULT '',
      eligibility TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS internship_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      inquiry_id INTEGER,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      college TEXT NOT NULL,
      selected_domain TEXT NOT NULL,
      preferred_duration TEXT DEFAULT '',
      message TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New' CHECK(status IN ('New', 'Contacted', 'Shortlisted', 'In Progress', 'Accepted', 'Rejected', 'Closed')),
      internal_notes TEXT DEFAULT '',
      assigned_to TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (inquiry_id) REFERENCES inquiries(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      category TEXT DEFAULT 'Education',
      branches_count INTEGER,
      description TEXT DEFAULT '',
      logo_url TEXT DEFAULT '',
      website_url TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Website Development',
      summary TEXT NOT NULL,
      client_name TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      project_url TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      role TEXT DEFAULT '',
      company TEXT DEFAULT '',
      quote TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT DEFAULT 'Digital Strategy',
      excerpt TEXT NOT NULL,
      content_html TEXT NOT NULL,
      featured_image TEXT DEFAULT '',
      author_name TEXT DEFAULT 'Yugantar Editorial Team',
      read_time TEXT DEFAULT '5 min read',
      is_published INTEGER NOT NULL DEFAULT 1,
      published_at TEXT NOT NULL DEFAULT (datetime('now')),
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      og_image TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL DEFAULT 'General',
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS seo_meta (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      route_path TEXT NOT NULL UNIQUE,
      page_title TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      canonical_url TEXT DEFAULT '',
      og_title TEXT DEFAULT '',
      og_description TEXT DEFAULT '',
      og_image TEXT DEFAULT '',
      image_alt TEXT DEFAULT '',
      robots TEXT DEFAULT 'index, follow',
      schema_type TEXT DEFAULT 'WebPage',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_name TEXT DEFAULT 'System',
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT DEFAULT '',
      summary TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_type ON inquiries(type);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
    CREATE INDEX IF NOT EXISTS idx_courses_slug ON courses(slug);
    CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
  `);

  // Safe non-destructive migrations for existing SQLite databases
  const seoCols = db.prepare(`PRAGMA table_info(seo_meta)`).all().map((c) => c.name);
  if (!seoCols.includes('og_title')) {
    db.exec(`ALTER TABLE seo_meta ADD COLUMN og_title TEXT DEFAULT '';`);
  }
  if (!seoCols.includes('og_description')) {
    db.exec(`ALTER TABLE seo_meta ADD COLUMN og_description TEXT DEFAULT '';`);
  }
  if (!seoCols.includes('image_alt')) {
    db.exec(`ALTER TABLE seo_meta ADD COLUMN image_alt TEXT DEFAULT '';`);
  }
}

export function logActivity({ userId = null, userName = 'System', action, entityType, entityId = '', summary }) {
  try {
    db.prepare(
      `INSERT INTO activity_logs (user_id, user_name, action, entity_type, entity_id, summary) VALUES (?, ?, ?, ?, ?, ?)`
    ).run(userId, userName, action, entityType, String(entityId), summary);
  } catch (err) {
    console.error('Failed to log activity:', err.message);
  }
}

export function safeJsonParse(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

import 'dotenv/config';
import pg from 'pg';

const { Pool, types } = pg;

// Return TIMESTAMPTZ (1184) and TIMESTAMP (1114) as ISO strings to match existing API contracts
types.setTypeParser(1184, (val) => (val ? new Date(val).toISOString() : val));
types.setTypeParser(1114, (val) => (val ? new Date(`${val.replace(' ', 'T')}Z`).toISOString() : val));

function buildDatabaseConfig() {
  const rawUrl = process.env.DATABASE_URL?.trim();
  if (!rawUrl) {
    throw new Error(
      'DATABASE_URL environment variable is required to connect to Neon PostgreSQL. Please configure DATABASE_URL in your environment or .env file.'
    );
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    throw new Error('DATABASE_URL is not a valid PostgreSQL connection URL.');
  }

  if (!['postgres:', 'postgresql:'].includes(parsedUrl.protocol)) {
    throw new Error('DATABASE_URL must use the postgres:// or postgresql:// protocol.');
  }

  const isLocalHost = ['localhost', '127.0.0.1', '::1'].includes(parsedUrl.hostname);
  const sslMode = (parsedUrl.searchParams.get('sslmode') || '').toLowerCase();
  const useSsl = !isLocalHost || (sslMode !== '' && sslMode !== 'disable');

  // Remove sslmode from connectionString so explicit ssl config controls TLS cleanly without pg-connection-string overriding it
  if (parsedUrl.searchParams.has('sslmode')) {
    parsedUrl.searchParams.delete('sslmode');
  }

  const safeTarget = `${parsedUrl.hostname}${parsedUrl.pathname || ''}`;

  return {
    connectionString: parsedUrl.toString(),
    ssl: useSsl ? { rejectUnauthorized: true } : false,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000,
    safeTarget,
    useSsl,
  };
}

const dbConfig = buildDatabaseConfig();

export const DB_TARGET = dbConfig.safeTarget;
export const DB_SSL_ENABLED = dbConfig.useSsl;

export const pool = new Pool({
  connectionString: dbConfig.connectionString,
  ssl: dbConfig.ssl,
  max: dbConfig.max,
  idleTimeoutMillis: dbConfig.idleTimeoutMillis,
  connectionTimeoutMillis: dbConfig.connectionTimeoutMillis,
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err.message);
});

export async function query(text, params = []) {
  return pool.query(text, params);
}

export async function verifyConnection() {
  try {
    const res = await pool.query('SELECT 1 AS ok');
    if (res.rows[0]?.ok !== 1) {
      throw new Error('Unexpected database health check response.');
    }
  } catch (err) {
    throw new Error(`Failed to connect to PostgreSQL (${DB_TARGET}): ${err.message}`);
  }
}

export async function closeDatabase() {
  await pool.end();
}

export async function initSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor' CHECK(role IN ('super_admin', 'editor')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id SERIAL PRIMARY KEY,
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
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS services (
      id SERIAL PRIMARY KEY,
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
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS courses (
      id SERIAL PRIMARY KEY,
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
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS internship_domains (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      skills_json TEXT DEFAULT '[]',
      duration TEXT DEFAULT '',
      mode TEXT DEFAULT '',
      eligibility TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS internship_applications (
      id SERIAL PRIMARY KEY,
      inquiry_id INTEGER REFERENCES inquiries(id) ON DELETE SET NULL,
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
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS clients (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      category TEXT DEFAULT 'Education',
      branches_count INTEGER,
      description TEXT DEFAULT '',
      logo_url TEXT DEFAULT '',
      website_url TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Website Development',
      summary TEXT NOT NULL,
      client_name TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      project_url TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id SERIAL PRIMARY KEY,
      author_name TEXT NOT NULL,
      role TEXT DEFAULT '',
      company TEXT DEFAULT '',
      quote TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT DEFAULT 'Digital Strategy',
      excerpt TEXT NOT NULL,
      content_html TEXT NOT NULL,
      featured_image TEXT DEFAULT '',
      author_name TEXT DEFAULT 'Yugantar Editorial Team',
      read_time TEXT DEFAULT '5 min read',
      is_published INTEGER NOT NULL DEFAULT 1,
      published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      og_image TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id SERIAL PRIMARY KEY,
      category TEXT NOT NULL DEFAULT 'General',
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS seo_meta (
      id SERIAL PRIMARY KEY,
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
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id SERIAL PRIMARY KEY,
      user_id INTEGER,
      user_name TEXT DEFAULT 'System',
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT DEFAULT '',
      summary TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_type ON inquiries(type);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
    CREATE INDEX IF NOT EXISTS idx_courses_slug ON courses(slug);
    CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);

    ALTER TABLE seo_meta ADD COLUMN IF NOT EXISTS og_title TEXT DEFAULT '';
    ALTER TABLE seo_meta ADD COLUMN IF NOT EXISTS og_description TEXT DEFAULT '';
    ALTER TABLE seo_meta ADD COLUMN IF NOT EXISTS image_alt TEXT DEFAULT '';
  `);
}

export async function logActivity({ userId = null, userName = 'System', action, entityType, entityId = '', summary }) {
  try {
    await pool.query(
      `INSERT INTO activity_logs (user_id, user_name, action, entity_type, entity_id, summary) VALUES ($1, $2, $3, $4, $5, $6)`,
      [userId, userName, action, entityType, String(entityId), summary]
    );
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

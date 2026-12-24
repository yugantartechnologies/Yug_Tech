import React, { useEffect, useState } from 'react';
import { Save, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useSite } from '../../context/SiteContext';
import type { SiteSettings, FaqItem, ProjectItem, TestimonialItem } from '../../types';
import { ImageUploader, StringListEditor, inputCls, labelCls, btnPrimary, btnSecondary } from './AdminWidgets';

type SubTab = 'hero' | 'about' | 'contact' | 'footer' | 'faqs' | 'projects' | 'testimonials' | 'brand' | 'analytics';

export const ContentTab: React.FC = () => {
  const { refresh } = useSite();
  const [sub, setSub] = useState<SubTab>('hero');
  const [settings, setSettings] = useState<SiteSettings>({});
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [toast, setToast] = useState('');

  const [newFaq, setNewFaq] = useState({ category: 'General', question: '', answer: '' });
  const [newProj, setNewProj] = useState({ title: '', category: 'Website Development', summary: '', client_name: '', image_url: '', project_url: '', is_published: true });
  const [newTest, setNewTest] = useState({ author_name: '', role: '', company: '', quote: '', is_published: false });

  const load = async () => {
    const [s, f, p, t] = await Promise.all([
      apiFetch<SiteSettings>('/api/admin/settings'),
      apiFetch<FaqItem[]>('/api/admin/faqs'),
      apiFetch<ProjectItem[]>('/api/admin/projects'),
      apiFetch<TestimonialItem[]>('/api/admin/testimonials'),
    ]);
    setSettings(s);
    setFaqs(f);
    setProjects(p);
    setTestimonials(t);
  };

  useEffect(() => { load(); }, []);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const saveKey = async (key: keyof SiteSettings) => {
    await apiFetch(`/api/admin/settings/${key}`, {
      method: 'PUT',
      body: JSON.stringify(settings[key] || {}),
    });
    await refresh();
    flash(`Saved "${key}" changes to database.`);
  };

  const tabs: Array<{ key: SubTab; label: string }> = [
    { key: 'hero', label: 'Hero & Intro' },
    { key: 'about', label: 'About & Team' },
    { key: 'contact', label: 'Contact Info' },
    { key: 'footer', label: 'Footer & Social' },
    { key: 'faqs', label: `FAQs (${faqs.length})` },
    { key: 'projects', label: `Projects (${projects.length})` },
    { key: 'testimonials', label: `Testimonials (${testimonials.length})` },
    { key: 'brand', label: 'Brand Logos & Legal' },
    { key: 'analytics', label: 'Analytics & GSC' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setSub(t.key)}
            className={`px-3.5 py-2 text-xs font-semibold border transition-colors ${
              sub === t.key
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-600 border-slate-300 hover:border-navy-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {toast && (
        <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      {/* HERO & INTRO */}
      {sub === 'hero' && settings.hero && settings.intro && (
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-900">Homepage Hero Section</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Eyebrow Label</label>
                <input value={settings.hero.eyebrow} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero!, eyebrow: e.target.value } })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Primary CTA Label</label>
                <input value={settings.hero.primaryCtaLabel} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero!, primaryCtaLabel: e.target.value } })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Hero Headline</label>
              <input value={settings.hero.headline} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero!, headline: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Supporting Description</label>
              <textarea rows={3} value={settings.hero.description} onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero!, description: e.target.value } })} className={inputCls} />
            </div>
            <ImageUploader label="Hero Visual" value={settings.hero.imageUrl} onChange={(imageUrl) => setSettings({ ...settings, hero: { ...settings.hero!, imageUrl } })} />
            <button type="button" onClick={() => saveKey('hero')} className={btnPrimary}><Save className="w-4 h-4" /> Save Hero</button>
          </div>

          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-900">Homepage Introduction</h3>
            <div>
              <label className={labelCls}>Headline</label>
              <input value={settings.intro.headline} onChange={(e) => setSettings({ ...settings, intro: { ...settings.intro!, headline: e.target.value } })} className={inputCls} />
            </div>
            <StringListEditor label="Paragraphs" items={settings.intro.paragraphs || []} onChange={(paragraphs) => setSettings({ ...settings, intro: { ...settings.intro!, paragraphs } })} />
            <ImageUploader label="Intro Image" value={settings.intro.imageUrl} onChange={(imageUrl) => setSettings({ ...settings, intro: { ...settings.intro!, imageUrl } })} />
            <button type="button" onClick={() => saveKey('intro')} className={btnPrimary}><Save className="w-4 h-4" /> Save Introduction</button>
          </div>
        </div>
      )}

      {/* ABOUT & TEAM */}
      {sub === 'about' && settings.about && (
        <div className="bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-navy-900">About Page Content</h3>
          <div>
            <label className={labelCls}>Hero Headline</label>
            <input value={settings.about.heroHeadline} onChange={(e) => setSettings({ ...settings, about: { ...settings.about!, heroHeadline: e.target.value } })} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Hero Subtitle</label>
            <textarea rows={2} value={settings.about.heroSubtitle} onChange={(e) => setSettings({ ...settings, about: { ...settings.about!, heroSubtitle: e.target.value } })} className={inputCls} />
          </div>
          <StringListEditor label="Our Story Paragraphs" items={settings.about.storyParagraphs || []} onChange={(storyParagraphs) => setSettings({ ...settings, about: { ...settings.about!, storyParagraphs } })} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Vision</label>
              <textarea rows={3} value={settings.about.visionText} onChange={(e) => setSettings({ ...settings, about: { ...settings.about!, visionText: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Mission</label>
              <textarea rows={3} value={settings.about.missionText} onChange={(e) => setSettings({ ...settings, about: { ...settings.about!, missionText: e.target.value } })} className={inputCls} />
            </div>
          </div>
          <button type="button" onClick={() => saveKey('about')} className={btnPrimary}><Save className="w-4 h-4" /> Save About Page</button>
        </div>
      )}

      {/* CONTACT */}
      {sub === 'contact' && settings.contact && (
        <div className="bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-navy-900">Company Contact Information</h3>
          <div>
            <label className={labelCls}>Office Address</label>
            <textarea rows={2} value={settings.contact.address} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact!, address: e.target.value } })} className={inputCls} />
          </div>
          <StringListEditor label="Phone Numbers" items={settings.contact.phones || []} onChange={(phones) => setSettings({ ...settings, contact: { ...settings.contact!, phones } })} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Email</label>
              <input value={settings.contact.email} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact!, email: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>WhatsApp Number (with country code)</label>
              <input value={settings.contact.whatsappNumber} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact!, whatsappNumber: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Office Hours</label>
              <input value={settings.contact.officeHours} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact!, officeHours: e.target.value } })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Google Map Embed URL</label>
              <input value={settings.contact.mapEmbedUrl} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact!, mapEmbedUrl: e.target.value } })} className={inputCls} />
            </div>
          </div>
          <button type="button" onClick={() => saveKey('contact')} className={btnPrimary}><Save className="w-4 h-4" /> Save Contact Info</button>
        </div>
      )}

      {/* FOOTER & SOCIAL */}
      {sub === 'footer' && settings.footer && (
        <div className="bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-navy-900">Footer & Social Links</h3>
          <div>
            <label className={labelCls}>Company Intro</label>
            <textarea rows={3} value={settings.footer.description} onChange={(e) => setSettings({ ...settings, footer: { ...settings.footer!, description: e.target.value } })} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Copyright Text</label>
            <input value={settings.footer.copyrightText} onChange={(e) => setSettings({ ...settings, footer: { ...settings.footer!, copyrightText: e.target.value } })} className={inputCls} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(['instagram', 'facebook', 'linkedin', 'youtube'] as const).map((k) => (
              <div key={k}>
                <label className={labelCls}>{k} URL</label>
                <input
                  value={settings.footer?.socialLinks?.[k] || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footer: {
                        ...settings.footer!,
                        socialLinks: { ...(settings.footer?.socialLinks || {}), [k]: e.target.value },
                      },
                    })
                  }
                  placeholder={`https://${k}.com/...`}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
          <button type="button" onClick={() => saveKey('footer')} className={btnPrimary}><Save className="w-4 h-4" /> Save Footer</button>
        </div>
      )}

      {/* FAQS CRUD */}
      {sub === 'faqs' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-900">Add New FAQ</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input value={newFaq.category} onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })} placeholder="Category" className={inputCls} />
              <input value={newFaq.question} onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })} placeholder="Question" className={`${inputCls} sm:col-span-2`} />
            </div>
            <textarea rows={2} value={newFaq.answer} onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })} placeholder="Answer" className={inputCls} />
            <button
              type="button"
              onClick={async () => {
                if (!newFaq.question || !newFaq.answer) return;
                await apiFetch('/api/admin/faqs', { method: 'POST', body: JSON.stringify(newFaq) });
                setNewFaq({ category: 'General', question: '', answer: '' });
                await load();
                refresh();
                flash('FAQ added.');
              }}
              className={btnPrimary}
            >
              <Plus className="w-4 h-4" /> Add FAQ
            </button>
          </div>
          <div className="bg-white border border-slate-200 divide-y divide-slate-100">
            {faqs.map((f) => (
              <div key={f.id} className="p-5 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">{f.category}</span>
                  <p className="font-semibold text-navy-900 text-sm mt-0.5">{f.question}</p>
                  <p className="text-xs text-slate-600 mt-1">{f.answer}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await apiFetch(`/api/admin/faqs/${f.id}`, { method: 'DELETE' });
                    await load();
                    refresh();
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SELECTED PROJECTS CRUD */}
      {sub === 'projects' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-900">Add Genuine Selected Project</h3>
              <p className="text-xs text-slate-500 mt-1">
                Only genuine completed projects appear on the homepage. When none are published, the section stays hidden automatically.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input value={newProj.title} onChange={(e) => setNewProj({ ...newProj, title: e.target.value })} placeholder="Project Title" className={inputCls} />
              <select value={newProj.category} onChange={(e) => setNewProj({ ...newProj, category: e.target.value })} className={inputCls}>
                <option>Website Development</option>
                <option>Digital Marketing</option>
                <option>Creative Content</option>
                <option>Software Solutions</option>
              </select>
              <input value={newProj.client_name} onChange={(e) => setNewProj({ ...newProj, client_name: e.target.value })} placeholder="Client Name (optional)" className={inputCls} />
              <input value={newProj.project_url} onChange={(e) => setNewProj({ ...newProj, project_url: e.target.value })} placeholder="Live URL (optional)" className={inputCls} />
            </div>
            <ImageUploader label="Project Image" value={newProj.image_url} onChange={(image_url) => setNewProj({ ...newProj, image_url })} />
            <textarea rows={2} value={newProj.summary} onChange={(e) => setNewProj({ ...newProj, summary: e.target.value })} placeholder="Concise factual summary" className={inputCls} />
            <button
              type="button"
              onClick={async () => {
                if (!newProj.title) return;
                await apiFetch('/api/admin/projects', { method: 'POST', body: JSON.stringify(newProj) });
                setNewProj({ title: '', category: 'Website Development', summary: '', client_name: '', image_url: '', project_url: '', is_published: true });
                await load();
                refresh();
                flash('Project added.');
              }}
              className={btnPrimary}
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>
          <div className="bg-white border border-slate-200 divide-y divide-slate-100">
            {projects.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">No projects published yet (hidden on homepage).</p>
            ) : (
              projects.map((p) => (
                <div key={p.id} className="p-5 flex justify-between items-center gap-4">
                  <div>
                    <p className="font-semibold text-navy-900">{p.title}</p>
                    <p className="text-xs text-slate-500">{p.category} {p.client_name ? `· ${p.client_name}` : ''}</p>
                  </div>
                  <button onClick={async () => { await apiFetch(`/api/admin/projects/${p.id}`, { method: 'DELETE' }); await load(); refresh(); }} className="p-1.5 text-slate-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TESTIMONIALS CRUD */}
      {sub === 'testimonials' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-900">Verified Client Testimonials</h3>
              <p className="text-xs text-slate-500 mt-1">
                Strictly unpublished until genuine client feedback is added and marked published.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input value={newTest.author_name} onChange={(e) => setNewTest({ ...newTest, author_name: e.target.value })} placeholder="Author Name" className={inputCls} />
              <input value={newTest.role} onChange={(e) => setNewTest({ ...newTest, role: e.target.value })} placeholder="Role / Title" className={inputCls} />
              <input value={newTest.company} onChange={(e) => setNewTest({ ...newTest, company: e.target.value })} placeholder="Company" className={inputCls} />
            </div>
            <textarea rows={3} value={newTest.quote} onChange={(e) => setNewTest({ ...newTest, quote: e.target.value })} placeholder="Verified client quote..." className={inputCls} />
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={newTest.is_published} onChange={(e) => setNewTest({ ...newTest, is_published: e.target.checked })} />
              Publish on homepage
            </label>
            <div>
              <button
                type="button"
                onClick={async () => {
                  if (!newTest.author_name || !newTest.quote) return;
                  await apiFetch('/api/admin/testimonials', { method: 'POST', body: JSON.stringify(newTest) });
                  setNewTest({ author_name: '', role: '', company: '', quote: '', is_published: false });
                  await load();
                  refresh();
                  flash('Testimonial saved.');
                }}
                className={btnPrimary}
              >
                <Plus className="w-4 h-4" /> Save Testimonial
              </button>
            </div>
          </div>
          <div className="bg-white border border-slate-200 divide-y divide-slate-100">
            {testimonials.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">No testimonials added yet. Homepage section remains hidden.</p>
            ) : (
              testimonials.map((t) => (
                <div key={t.id} className="p-5 flex justify-between items-start gap-4">
                  <div>
                    <p className="font-semibold text-navy-900">{t.author_name} <span className="text-xs font-normal text-slate-500">({t.company})</span></p>
                    <p className="text-xs text-slate-600 mt-1">“{t.quote}”</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={async () => {
                        await apiFetch(`/api/admin/testimonials/${t.id}`, { method: 'PUT', body: JSON.stringify({ is_published: !t.is_published }) });
                        await load();
                        refresh();
                      }}
                      className={btnSecondary + ' py-1 px-2.5 text-xs'}
                    >
                      {t.is_published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button onClick={async () => { await apiFetch(`/api/admin/testimonials/${t.id}`, { method: 'DELETE' }); await load(); refresh(); }} className="p-1.5 text-slate-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* BRAND LOGOS & LEGAL */}
      {sub === 'brand' && settings.brand && settings.legal && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-900">Yugantar Technologies Brand Logos</h3>
            <ImageUploader label="Primary Dark Logo (for light header)" value={settings.brand.logoUrl} onChange={(logoUrl) => setSettings({ ...settings, brand: { ...settings.brand!, logoUrl } })} />
            <ImageUploader label="Light / White Logo (for dark hero & footer)" value={settings.brand.logoLightUrl} onChange={(logoLightUrl) => setSettings({ ...settings, brand: { ...settings.brand!, logoLightUrl } })} />
            <button type="button" onClick={() => saveKey('brand')} className={btnPrimary}><Save className="w-4 h-4" /> Save Logos</button>
          </div>
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-900">Legal Pages (HTML)</h3>
            <div>
              <label className={labelCls}>Privacy Policy</label>
              <textarea rows={6} value={settings.legal.privacyPolicy} onChange={(e) => setSettings({ ...settings, legal: { ...settings.legal!, privacyPolicy: e.target.value } })} className={`${inputCls} font-mono text-xs`} />
            </div>
            <div>
              <label className={labelCls}>Terms & Conditions</label>
              <textarea rows={6} value={settings.legal.termsAndConditions} onChange={(e) => setSettings({ ...settings, legal: { ...settings.legal!, termsAndConditions: e.target.value } })} className={`${inputCls} font-mono text-xs`} />
            </div>
            <button type="button" onClick={() => saveKey('legal')} className={btnPrimary}><Save className="w-4 h-4" /> Save Legal Pages</button>
          </div>
        </div>
      )}

      {/* ANALYTICS & GSC */}
      {sub === 'analytics' && settings.analytics && (
        <div className="bg-white border border-slate-200 p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-navy-900">Google Analytics 4, Tag Manager & Search Console</h3>
          <p className="text-xs text-slate-500">
            Configure your official IDs below. Conversion events (`contact_inquiry_submit`, `service_inquiry_submit`, `course_inquiry_submit`, `internship_application_submit`) fire automatically once GA4 or GTM is active.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>GA4 Measurement ID</label>
              <input value={settings.analytics.ga4MeasurementId || ''} onChange={(e) => setSettings({ ...settings, analytics: { ...settings.analytics!, ga4MeasurementId: e.target.value } })} placeholder="G-XXXXXXXXXX" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>GTM Container ID</label>
              <input value={settings.analytics.gtmContainerId || ''} onChange={(e) => setSettings({ ...settings, analytics: { ...settings.analytics!, gtmContainerId: e.target.value } })} placeholder="GTM-XXXXXXX" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>GSC Verification Code</label>
              <input value={settings.analytics.gscVerificationMeta || ''} onChange={(e) => setSettings({ ...settings, analytics: { ...settings.analytics!, gscVerificationMeta: e.target.value } })} placeholder="google-site-verification token" className={inputCls} />
            </div>
          </div>
          <button type="button" onClick={() => saveKey('analytics')} className={btnPrimary}><Save className="w-4 h-4" /> Save Analytics Config</button>
        </div>
      )}
    </div>
  );
};

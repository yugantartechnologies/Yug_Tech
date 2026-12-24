import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSite } from '../context/SiteContext';

export const Footer: React.FC = () => {
  const { data } = useSite();
  const contact = data?.settings?.contact;
  const footer = data?.settings?.footer;
  const social = footer?.socialLinks || {};
  const services = (data?.services || []).slice(0, 8);
  const courses = (data?.courses || []).slice(0, 5);

  const phones = contact?.phones || ['9054372690', '7859982605'];
  const email = contact?.email || 'info@yugantartechnologies.com';
  const address =
    contact?.address ||
    'A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat, India';

  const socialItems = [
    { key: 'instagram', href: social.instagram, label: 'Instagram', Icon: Instagram },
    { key: 'facebook', href: social.facebook, label: 'Facebook', Icon: Facebook },
    { key: 'linkedin', href: social.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { key: 'youtube', href: social.youtube, label: 'YouTube', Icon: Youtube },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="relative border-t border-[#032249]/10 bg-white text-[#334B6B] pt-14 sm:pt-20 pb-8 overflow-hidden">
      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-12 pb-12 sm:pb-16 border-b border-[#032249]/10">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm leading-relaxed text-[#4A6280] max-w-sm">
              {footer?.description ||
                'A digital marketing agency, software development company, and practical IT training institute helping businesses and aspiring professionals grow in Ahmedabad and beyond.'}
            </p>
            {socialItems.length > 0 && (
              <div className="flex items-center gap-2.5 pt-2">
                {socialItems.map(({ key, href, label, Icon }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-[#032249]/15 text-[#032249] hover:border-[#F29619] hover:bg-[#F29619] hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F29619]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/services', label: 'Services' },
                { to: '/courses', label: 'Courses' },
                { to: '/internship', label: 'Internship' },
                { to: '/blog', label: 'Blog' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[#032249]/80 hover:text-[#0679CE] font-medium transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F29619]">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-[#032249]/80 hover:text-[#0679CE] transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F29619]">
                Courses
              </h4>
              <ul className="space-y-2 text-sm">
                {courses.slice(0, 4).map((c) => (
                  <li key={c.slug}>
                    <Link to={`/courses/${c.slug}`} className="text-[#032249]/80 hover:text-[#0679CE] transition-colors">
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#032249]/10 text-sm">
              <p className="flex items-start gap-2.5 text-[#334B6B] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#F29619] shrink-0 mt-1" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-[#032249] font-medium">
                <Phone className="w-4 h-4 text-[#0679CE] shrink-0" />
                <span>
                  {phones.map((p, i) => (
                    <React.Fragment key={p}>
                      {i > 0 && ' / '}
                      <a href={`tel:${p}`} className="hover:text-[#0679CE] transition-colors">
                        {p}
                      </a>
                    </React.Fragment>
                  ))}
                </span>
              </p>
              <p className="flex items-center gap-2.5 text-[#032249]">
                <Mail className="w-4 h-4 text-[#0679CE] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-[#0679CE] transition-colors break-all">
                  {email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A7290]">
          <p>{footer?.copyrightText || '© 2026 Yugantar Technologies. All rights reserved.'}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#032249] transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-[#032249] transition-colors">Terms &amp; Conditions</Link>
            <Link to="/admin" className="hover:text-[#0679CE] font-medium transition-colors">Admin</Link>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.9, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 select-none overflow-hidden text-center leading-none"
        >
          <span className="font-display font-bold tracking-[-0.05em] text-[clamp(2.6rem,14.5vw,13.5rem)] text-[#032249]/[0.05] whitespace-nowrap block">
            YUGANTAR
          </span>
        </motion.div>
      </div>
    </footer>
  );
};

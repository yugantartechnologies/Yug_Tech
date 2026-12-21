import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, Instagram, Facebook, Linkedin, Clock, MapPin } from "lucide-react";
import { LogoMark } from "./ui";
import SITE_CONFIG from "../config/siteConfig";

const GRADIENT_BAR = "bg-gradient-to-r from-[#03224B] via-[#0862B1] to-[#EF8921]";
const GRADIENT_TRACK = "bg-gradient-to-r from-[#CBDCEE] via-[#EAF2FB] to-transparent";

function FooterGradientLink({ to, label, active, onSelect }) {
  return (
    <Link
      to={to}
      onClick={() => onSelect?.(to)}
      className={`group relative inline-block pb-1.5 transition-colors duration-200 ${
        active
          ? "text-[#03224B] font-semibold"
          : "text-[#4A627D] hover:text-[#03224B] active:text-[#03224B]"
      }`}
    >
      <span>{label}</span>
      {/* Subtle baseline gradient under every link */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full rounded-full ${GRADIENT_TRACK}`}
      />
      {/* Active / hover / click bold gradient underline */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 bottom-0 h-[2px] rounded-full ${GRADIENT_BAR} transition-all duration-300 ${
          active
            ? "w-full opacity-100"
            : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-focus-visible:w-full group-focus-visible:opacity-100 group-active:w-full group-active:opacity-100"
        }`}
      />
    </Link>
  );
}

function FooterColumnHeading({ children }) {
  return (
    <div className="space-y-1.5">
      <h3 className="font-display text-sm font-bold text-[#03224B]">
        {children}
      </h3>
      <div
        aria-hidden
        className={`h-[2px] w-14 rounded-full ${GRADIENT_BAR}`}
      />
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const [clickedPath, setClickedPath] = useState(null);

  const companyLinks = [
    { label: "About Us", path: "/about" },
    { label: "Our Services", path: "/services" },
    { label: "Tech Courses", path: "/courses" },
    { label: "IT Internships", path: "/it-internship-ahmedabad" },
    { label: "Blog & Guides", path: "/blog" },
    { label: "Contact Us", path: "/contact" },
  ];

  const trainingLinks = [
    { label: "MERN Stack Development", path: "/courses/full-stack-mern" },
    { label: "Python Development", path: "/courses/python-development" },
    { label: "Java Full Stack", path: "/courses/java-full-stack" },
    { label: "UI/UX Design", path: "/courses/ui-ux-design" },
    { label: "Data Science & AI/ML", path: "/courses/data-science-ai-ml" },
    { label: "Digital Marketing Training", path: "/courses/digital-marketing" },
  ];

  const solutionLinks = [
    { label: "Website Development", path: "/website-development-ahmedabad" },
    { label: "SEO Services", path: "/seo-services-ahmedabad" },
    { label: "Social Media Marketing Agency", path: "/social-media-marketing-ahmedabad" },
    { label: "CRM Software Development", path: "/crm-development-ahmedabad" },
    { label: "ERP Software Development", path: "/erp-development-ahmedabad" },
    { label: "Performance Marketing", path: "/performance-marketing-ahmedabad" },
    { label: "Google Ads Management", path: "/google-ads-management-ahmedabad" },
    { label: "Meta Ads Management", path: "/meta-ads-management-ahmedabad" },
    { label: "E-Commerce Development", path: "/ecommerce-development-ahmedabad" },
    { label: "Mobile App Development", path: "/mobile-app-development-ahmedabad" },
    { label: "Google Business Profile", path: "/google-business-profile-management-ahmedabad" },
  ];

  const socialLinks = [
    {
      href: "https://www.facebook.com/share/16Ao4uJg7S/",
      icon: Facebook,
      label: "Facebook",
    },
    {
      href: "https://www.instagram.com/yugantar_technologies?igsh=Z2Q5cXMxaXg2dm93",
      icon: Instagram,
      label: "Instagram",
    },
    {
      href: "https://www.linkedin.com/company/yugantartechnologies",
      icon: Linkedin,
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="w-full bg-white text-[#4A627D] border-t border-[#CBDCEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4 lg:pr-6">
            <LogoMark size="lg" variant="light" />

            <p className="text-xs sm:text-sm text-[#4A627D] leading-relaxed">
              Social media marketing agency, SEO, custom web platforms, and
              CRM/ERP software company in Memnagar, Ahmedabad.
            </p>

            <div className="space-y-2 text-sm text-[#4A627D] pt-1">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#03224B] shrink-0 mt-1" />
                <span>{SITE_CONFIG.address.fullDisplay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#03224B] shrink-0" />
                <span>
                  <strong className="text-[#03224B] font-semibold">Hours:</strong>{" "}
                  9:30 AM – 6:30 PM, Mon – Sat
                </span>
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs font-bold text-[#03224B] uppercase tracking-wider mb-2.5">
                Follow Us
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-[6px] border border-[#CBDCEE] bg-[#F5F8FC] text-[#03224B] flex items-center justify-center transition-colors hover:bg-[#03224B] hover:text-[#F7A414] hover:border-[#03224B]"
                      aria-label={item.label}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <FooterColumnHeading>Company</FooterColumnHeading>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <FooterGradientLink
                    to={item.path}
                    label={item.label}
                    active={pathname === item.path || clickedPath === item.path}
                    onSelect={setClickedPath}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <FooterColumnHeading>Training &amp; Internships</FooterColumnHeading>
            <ul className="space-y-2.5 text-sm">
              {trainingLinks.map((item) => (
                <li key={item.label}>
                  <FooterGradientLink
                    to={item.path}
                    label={item.label}
                    active={pathname === item.path || clickedPath === item.path}
                    onSelect={setClickedPath}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <FooterColumnHeading>We Offer &amp; Contact</FooterColumnHeading>
            <ul className="space-y-2.5 text-sm">
              {solutionLinks.map((item) => (
                <li key={item.label}>
                  <FooterGradientLink
                    to={item.path}
                    label={item.label}
                    active={pathname === item.path || clickedPath === item.path}
                    onSelect={setClickedPath}
                  />
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-[#E6EEF7] space-y-2.5 text-xs">
              <div>
                <a
                  href="tel:+919054372690"
                  onClick={() => setClickedPath("tel:+919054372690")}
                  className="group relative inline-flex items-center gap-2 pb-1.5 font-bold text-[#03224B] hover:text-[#0862B1]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>+91 9054372690 / +91 7859982605</span>
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full rounded-full ${GRADIENT_TRACK}`}
                  />
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-0 bottom-0 h-[2px] rounded-full ${GRADIENT_BAR} transition-all duration-300 ${
                      clickedPath === "tel:+919054372690"
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-active:w-full group-active:opacity-100 group-focus-visible:w-full group-focus-visible:opacity-100"
                    }`}
                  />
                </a>
              </div>
              <div>
                <a
                  href="mailto:info@yugantartechnologies.com"
                  onClick={() => setClickedPath("mailto:info@yugantartechnologies.com")}
                  className="group relative inline-flex items-center gap-2 pb-1.5 text-[#4A627D] hover:text-[#03224B]"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>info@yugantartechnologies.com</span>
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full rounded-full ${GRADIENT_TRACK}`}
                  />
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-0 bottom-0 h-[2px] rounded-full ${GRADIENT_BAR} transition-all duration-300 ${
                      clickedPath === "mailto:info@yugantartechnologies.com"
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-active:w-full group-active:opacity-100 group-focus-visible:w-full group-focus-visible:opacity-100"
                    }`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F8FC] border-t border-[#CBDCEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A627D]">
          <div className="flex flex-wrap items-center gap-5">
            {[
              { to: "/about", label: "About" },
              { to: "/services", label: "Services" },
              { to: "/contact", label: "Contact" },
              { to: "/admin/login", label: "Admin Portal" },
            ].map((item) => (
              <FooterGradientLink
                key={item.to}
                to={item.to}
                label={item.label}
                active={pathname === item.to || clickedPath === item.to}
                onSelect={setClickedPath}
              />
            ))}
          </div>
          <p>
            Copyright © {currentYear} Yugantar Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

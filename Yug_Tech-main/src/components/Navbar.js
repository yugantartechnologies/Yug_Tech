import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { LogoMark, Button } from "./ui";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Courses", path: "/courses" },
    { name: "Internship", path: "/it-internship-ahmedabad" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled
          ? "border-b border-[#CBDCEE] shadow-[0_4px_20px_rgba(3,34,75,0.06)]"
          : "border-b border-[#E6EEF7]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
        <LogoMark size="md" variant="light" />

        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-150 relative py-1 ${
                  active
                    ? "text-[#03224B] font-bold"
                    : "text-[#2F4866] hover:text-[#03224B]"
                }`}
              >
                {item.name}
                {active && (
                  reduceMotion ? (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0862B1] to-[#EF8921] rounded-full" />
                  ) : (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0862B1] to-[#EF8921] rounded-full"
                    />
                  )
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:9054372690"
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A627D] hover:text-[#03224B] transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#0862B1]" aria-hidden />
            +91 9054372690
          </a>

          <Button href="/#consultation-form" variant="primary" size="sm">
            Get Quote
          </Button>
        </div>

        <div className="flex lg:hidden items-center flex-shrink-0">
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="min-w-[44px] min-h-[44px] p-2.5 inline-flex items-center justify-center text-[#03224B] bg-[#EAF2FB] rounded-[6px] border border-[#CBDCEE] transition hover:bg-[#CBDCEE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03224B]"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-[#CBDCEE] shadow-xl max-h-[calc(100vh-65px)] overflow-y-auto"
        >
          <nav className="flex flex-col p-4 gap-1" aria-label="Mobile">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-[6px] font-medium transition duration-150 flex items-center justify-between ${
                    active
                      ? "text-[#03224B] bg-[#EAF2FB] border border-[#CBDCEE] font-bold"
                      : "text-[#2F4866] hover:text-[#03224B] hover:bg-[#F5F8FC]"
                  }`}
                >
                  <span className="text-sm font-semibold">{item.name}</span>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF8921]" />
                  )}
                </Link>
              );
            })}

            <div className="mt-3 pt-3 border-t border-[#CBDCEE] space-y-2.5">
              <Button
                href="/#consultation-form"
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setIsOpen(false)}
              >
                Get Quote
              </Button>
              <a
                href="tel:9054372690"
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#F5F8FC] hover:bg-[#EAF2FB] border border-[#CBDCEE] rounded-[6px] text-xs text-[#03224B] font-semibold text-center transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#0862B1]" aria-hidden />
                <span>Call: +91 9054372690</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

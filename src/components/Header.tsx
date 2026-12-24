import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useSite } from '../context/SiteContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/courses', label: 'Courses' },
  { to: '/internship', label: 'Internship' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const { data } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const primaryPhone = data?.settings?.contact?.phones?.[0] || '9054372690';

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0.9 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-xl border-b ${
          scrolled
            ? 'border-[#032249]/15 shadow-[0_12px_36px_-12px_rgba(2,18,38,0.18)]'
            : 'border-[#032249]/10'
        }`}
      >
        <div className="site-container h-[66px] lg:h-[78px] flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0 focus:outline-none py-1 transition-transform duration-300 hover:scale-[1.03]" aria-label="Yugantar Technologies Home">
            <BrandLogo size="header" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[13.5px] font-semibold tracking-wide transition-colors ${
                    isActive ? 'text-[#0679CE]' : 'text-[#032249]/80 hover:text-[#032249]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="yt-active-nav-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-0.5 inset-x-0 h-[2px] bg-[#F29619] rounded-full"
                      />
                    ) : (
                      <span className="absolute bottom-0.5 left-0 h-[2px] w-0 bg-[#F29619] rounded-full transition-all duration-300 group-hover:w-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="yt-btn-shine group inline-flex items-center gap-1.5 rounded-full bg-[#032249] text-white px-6 py-2.5 text-[13px] font-semibold tracking-wide transition-colors duration-300 hover:bg-[#F29619] hover:text-[#021226] shadow-[0_10px_24px_-8px_rgba(3,34,73,0.3)]"
              >
                Get Started
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden shrink-0 p-2.5 rounded-full border border-[#032249]/20 text-[#032249] hover:bg-[#032249]/5 transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[66px] lg:top-[78px] bottom-0 z-40 bg-[#021226]/98 backdrop-blur-2xl text-white overflow-y-auto lg:hidden"
          >
            <div className="px-5 pt-6 pb-10 flex flex-col justify-between min-h-full">
              <nav className="divide-y divide-white/10 border-t border-b border-white/10">
                {navLinks.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `py-4 flex items-center justify-between text-xl font-display font-medium transition-colors ${
                          isActive ? 'text-[#F29619]' : 'text-white hover:text-[#2898EC]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-white/35">0{idx + 1}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="pt-8 space-y-4">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 bg-[#F29619] text-[#021226] text-sm font-bold tracking-wide hover:bg-white transition-colors"
                >
                  Get Started
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <div className="text-xs text-white/55 space-y-1 text-center pt-2">
                  <p>A-604, Sanskrit Galleria, Gurukul Road, Memnagar, Ahmedabad</p>
                  <p>
                    <a href={`tel:${primaryPhone}`} className="text-white hover:underline">{primaryPhone}</a>
                    {' · '}
                    <a href={`mailto:${data?.settings?.contact?.email || 'info@yugantartechnologies.com'}`} className="text-white hover:underline">
                      {data?.settings?.contact?.email || 'info@yugantartechnologies.com'}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

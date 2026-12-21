import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Briefcase,
  CalendarCheck,
  PhoneCall,
  Award,
  HelpCircle,
  LogOut,
  Shield,
  ExternalLink,
  X,
} from 'lucide-react';
import { getCurrentAdmin } from './adminAuth';

export default function AdminSidebar({
  sidebarOpen,
  setSidebarOpen,
  onLogout,
  counts = null,
  syncStatus = null,
}) {
  const location = useLocation();
  const currentAdmin = getCurrentAdmin();

  const navGroups = [
    {
      heading: 'Overview',
      items: [
        {
          label: 'Dashboard Overview',
          path: '/admin',
          icon: LayoutDashboard,
          countKey: 'total',
        },
      ],
    },
    {
      heading: 'Inquiries & Leads',
      items: [
        {
          label: 'Service Requests',
          path: '/admin/service-inquiries',
          icon: Briefcase,
          countKey: 'service',
        },
        {
          label: 'Free Consultations',
          path: '/admin/free-consultations',
          icon: CalendarCheck,
          countKey: 'freeConsult',
        },
        {
          label: 'Team Callbacks',
          path: '/admin/team-consultations',
          icon: PhoneCall,
          countKey: 'teamConsult',
        },
        {
          label: 'General Contact',
          path: '/admin/general-inquiries',
          icon: MessageSquare,
          countKey: 'contact',
        },
        {
          label: 'Course Inquiries',
          path: '/admin/course-inquiries',
          icon: BookOpen,
          countKey: 'course',
        },
        {
          label: 'Internships',
          path: '/admin/internships',
          icon: Award,
          countKey: 'internship',
        },
      ],
    },
    {
      heading: 'Website Content',
      items: [
        {
          label: 'Manage FAQs',
          path: '/admin/Fqa',
          icon: HelpCircle,
        },
      ],
    },
  ];

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/55 z-30 md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-[#03224B] border-r border-white/10 text-white transform transition-transform duration-300 ease-in-out flex flex-col justify-between shrink-0 ${
          sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        } md:translate-x-0 md:sticky md:top-0 md:h-screen md:flex`}
      >
        {/* Top Brand Card */}
        <div className="p-4 border-b border-white/10 bg-[#021B3D]">
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/admin"
              onClick={() => setSidebarOpen(false)}
              className="flex-1 bg-white rounded-xl px-3 py-2 flex items-center justify-center shadow-2xs hover:opacity-95 transition"
            >
              <img
                src="/yugantar-logo.jpg"
                alt="Yugantar Technologies"
                className="h-10 w-auto object-contain"
                width={560}
                height={398}
              />
            </Link>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="md:hidden min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white/85 truncate flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  syncStatus?.serverOnline === true
                    ? 'bg-emerald-400'
                    : syncStatus?.serverOnline === false
                      ? 'bg-amber-400'
                      : 'bg-sky-300'
                }`}
                title={
                  syncStatus?.serverOnline === true
                    ? 'Shared database connected across all devices & Gmail profiles'
                    : syncStatus?.serverOnline === false
                      ? 'Offline — local browser fallback only'
                      : 'Checking database connection'
                }
              />
              <span className="truncate">{currentAdmin?.user?.name || 'Super Admin'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F7A414] text-[#03224B] shrink-0">
              <Shield className="w-2.5 h-2.5" />
              <span>Super Admin</span>
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Admin Navigation"
          className="p-3.5 space-y-5 overflow-y-auto flex-1"
          onClick={() => setSidebarOpen(false)}
        >
          {navGroups.map((group) => (
            <div key={group.heading}>
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#EAF2FB]/60">
                {group.heading}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  const badgeVal =
                    counts && item.countKey && typeof counts[item.countKey] === 'number'
                      ? counts[item.countKey]
                      : null;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`min-h-[42px] flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-[13px] transition-all ${
                        active
                          ? 'bg-white text-[#03224B] font-bold shadow-xs'
                          : 'text-white/85 hover:text-white hover:bg-white/10 font-medium'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#03224B]' : 'text-[#EAF2FB]/80'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>

                      {badgeVal !== null && badgeVal > 0 && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold shrink-0 ${
                            active
                              ? 'bg-[#EAF2FB] text-[#03224B]'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {badgeVal}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3.5 border-t border-white/10 bg-[#021B3D] space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[40px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white/90 text-xs font-semibold transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Website</span>
          </a>

          <button
            type="button"
            onClick={onLogout}
            className="w-full min-h-[42px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-100 border border-red-400/25 text-xs font-bold transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

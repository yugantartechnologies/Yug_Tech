import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  BookOpen,
  GraduationCap,
  Building2,
  FileText,
  Sliders,
  Search,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../../components/BrandLogo';

export type AdminTabKey =
  | 'dashboard'
  | 'inquiries'
  | 'services'
  | 'courses'
  | 'internships'
  | 'clients'
  | 'blogs'
  | 'content'
  | 'seo'
  | 'users';

const navItems: Array<{ key: AdminTabKey; label: string; Icon: React.ComponentType<any> }> = [
  { key: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { key: 'inquiries', label: 'Inquiries', Icon: Inbox },
  { key: 'services', label: 'Services', Icon: Briefcase },
  { key: 'courses', label: 'Courses', Icon: BookOpen },
  { key: 'internships', label: 'Internships', Icon: GraduationCap },
  { key: 'clients', label: 'Clients', Icon: Building2 },
  { key: 'blogs', label: 'Blog Articles', Icon: FileText },
  { key: 'content', label: 'Site Content', Icon: Sliders },
  { key: 'seo', label: 'SEO Manager', Icon: Search },
  { key: 'users', label: 'Admin Users', Icon: Users },
];

export const AdminLayout: React.FC<{
  activeTab: AdminTabKey;
  onSelectTab: (tab: AdminTabKey) => void;
  newInquiriesCount?: number;
  children: React.ReactNode;
}> = ({ activeTab, onSelectTab, newInquiriesCount = 0, children }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-navy-950 text-slate-300">
      <div className="h-20 px-5 flex items-center justify-between border-b border-white/10">
        <BrandLogo compact framed />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map(({ key, label, Icon }) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                onSelectTab(key);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                active
                  ? 'bg-accent text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </span>
              {key === 'inquiries' && newInquiriesCount > 0 && (
                <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full ${active ? 'bg-white text-accent' : 'bg-blue-500 text-white'}`}>
                  {newInquiriesCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-3">
        <Link
          to="/"
          target="_blank"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-200 border border-white/15 hover:bg-white/10 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" /> View Live Website
        </Link>
        <div className="px-2 pt-1 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-400 truncate uppercase font-mono">{user?.role}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            title="Sign out"
            className="p-2 text-slate-400 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const activeLabel = navItems.find((n) => n.key === activeTab)?.label || 'Dashboard';

  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-800">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full shrink-0">{sidebarContent}</div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 border border-slate-200 text-navy-900"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-navy-900">{activeLabel}</h1>
          </div>
          <div className="text-xs font-mono text-slate-500 hidden sm:block">
            Yugantar Technologies · Admin Console
          </div>
        </header>
        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};

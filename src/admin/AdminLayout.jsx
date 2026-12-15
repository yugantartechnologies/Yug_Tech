import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, CheckCircle, Shield } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import AdminLogin from './AdminLogin';
import { AUTH_EVENT_NAME, getCurrentAdmin, logoutAdmin } from './adminAuth';

export default function AdminLayout({
  title = 'Admin Control Center',
  toastMsg = '',
  sidebarCounts = null,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminState, setAdminState] = useState(() => getCurrentAdmin());
  const navigate = useNavigate();

  useEffect(() => {
    const syncAuth = () => setAdminState(getCurrentAdmin());
    syncAuth();
    window.addEventListener(AUTH_EVENT_NAME, syncAuth);
    return () => window.removeEventListener(AUTH_EVENT_NAME, syncAuth);
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out of the admin panel?')) {
      logoutAdmin();
      navigate('/admin/login');
    }
  };

  if (!adminState?.isLoggedIn) {
    return <AdminLogin onLoginSuccess={() => setAdminState(getCurrentAdmin())} />;
  }

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-slate-800 flex flex-col md:flex-row font-sans">
      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={handleLogout}
        counts={sidebarCounts}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Responsive Mobile Header */}
        <header className="md:hidden sticky top-0 z-20 bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="min-h-[42px] min-w-[42px] rounded-xl bg-[#F4F7F6] hover:bg-slate-200/70 border border-slate-200 text-slate-800 flex items-center justify-center transition cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <img
              src="/yugantar-logo.jpg"
              alt="Yugantar Technologies"
              className="h-8 w-auto object-contain shrink-0 rounded"
              width={560}
              height={398}
            />
            <span className="text-sm font-bold text-slate-900 truncate">
              {title}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#E0F1F4] text-[#024430] border border-[#024430]/15 shrink-0">
            <Shield className="w-3 h-3" />
            <span>{adminState?.roleDefinition?.badge || 'Admin'}</span>
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {toastMsg && (
            <div
              role="status"
              className="mb-5 p-3.5 rounded-xl bg-[#E0F1F4] border border-[#024430]/20 text-[#024430] text-xs font-bold flex items-center gap-2.5 shadow-2xs"
            >
              <CheckCircle className="w-4 h-4 text-[#024430] shrink-0" />
              <span>{toastMsg}</span>
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
}

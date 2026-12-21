import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, CheckCircle, Shield, AlertTriangle, RefreshCw, Database } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import AdminLogin from './AdminLogin';
import { AUTH_EVENT_NAME, getCurrentAdmin, logoutAdmin } from './adminAuth';
import {
  getSyncStatus,
  inquiryService,
  subscribeToSyncStatus,
} from '../services/inquiryService';

export default function AdminLayout({
  title = 'Super Admin Control Center',
  toastMsg = '',
  sidebarCounts = null,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminState, setAdminState] = useState(() => getCurrentAdmin());
  const [syncStatus, setSyncStatus] = useState(() => getSyncStatus());
  const [isPushingLocal, setIsPushingLocal] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const syncAuth = () => setAdminState(getCurrentAdmin());
    syncAuth();
    window.addEventListener(AUTH_EVENT_NAME, syncAuth);
    return () => window.removeEventListener(AUTH_EVENT_NAME, syncAuth);
  }, []);

  useEffect(() => {
    const unsub = subscribeToSyncStatus((next) => setSyncStatus(next));
    inquiryService.checkHealth();
    return unsub;
  }, []);

  const handleRetrySync = useCallback(async (includeAllLocal = false) => {
    setIsPushingLocal(true);
    setSyncFeedback('');
    try {
      const res = await inquiryService.syncPendingToServer(includeAllLocal);
      if (res.success) {
        setSyncFeedback(
          res.pushed > 0
            ? `Synced ${res.pushed} browser record(s) to the shared database.`
            : 'Shared server database connected across all devices & Gmail profiles.'
        );
      } else {
        setSyncFeedback('Backend API still unreachable. Verify server.js is running and REACT_APP_API_URL is set.');
      }
      setTimeout(() => setSyncFeedback(''), 5000);
    } finally {
      setIsPushingLocal(false);
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out of the Super Admin panel?')) {
      logoutAdmin();
      navigate('/admin/login');
    }
  };

  if (!adminState?.isLoggedIn) {
    return <AdminLogin onLoginSuccess={() => setAdminState(getCurrentAdmin())} />;
  }

  return (
    <div className="min-h-screen bg-[#F3F7FC] text-slate-800 flex flex-col md:flex-row font-sans">
      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={handleLogout}
        counts={sidebarCounts}
        syncStatus={syncStatus}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Responsive Mobile Header */}
        <header className="md:hidden sticky top-0 z-20 bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="min-h-[42px] min-w-[42px] rounded-xl bg-[#F3F7FC] hover:bg-slate-200/70 border border-slate-200 text-slate-800 flex items-center justify-center transition cursor-pointer shrink-0"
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

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#EAF2FB] text-[#03224B] border border-[#03224B]/15 shrink-0">
            <Shield className="w-3 h-3" />
            <span>{adminState?.roleDefinition?.badge || 'Super Admin'}</span>
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {/* Honest Shared Database Sync Banner */}
          {syncStatus.serverOnline === false && (
            <div
              role="alert"
              className="mb-5 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5 leading-relaxed">
                  <p className="font-bold text-amber-950">
                    Local Browser Mode Only — Shared Backend API Unreachable ({syncStatus.apiUrl})
                  </p>
                  <p className="text-amber-900/85">
                    Abhi sirf is browser/Gmail profile ki local inquiries dikh rahi hain. Sabhi Gmail profiles, browsers aur devices par same inquiries dekhne ke liye backend server (<code>server.js</code>) deploy karein aur <code>REACT_APP_API_URL</code> set karein.
                    {syncStatus.pendingCount > 0 && (
                      <strong className="ml-1">
                        ({syncStatus.pendingCount} pending local record(s) queued for sync.)
                      </strong>
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRetrySync(true)}
                disabled={isPushingLocal}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-70"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isPushingLocal ? 'animate-spin' : ''}`} />
                <span>{isPushingLocal ? 'Checking...' : 'Retry Server Sync'}</span>
              </button>
            </div>
          )}

          {syncStatus.serverOnline === true && syncStatus.pendingCount > 0 && (
            <div
              role="status"
              className="mb-5 p-3.5 rounded-2xl bg-[#EAF2FB] border border-[#0862B1]/30 text-[#03224B] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#0862B1] shrink-0" />
                <span className="font-semibold">
                  {syncStatus.pendingCount} browser-saved inquiry record(s) ready to push into the shared database.
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRetrySync(false)}
                disabled={isPushingLocal}
                className="min-h-[34px] px-3 py-1.5 rounded-lg bg-[#03224B] hover:bg-[#0862B1] text-white font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${isPushingLocal ? 'animate-spin' : ''}`} />
                <span>Sync to All Devices</span>
              </button>
            </div>
          )}

          {(toastMsg || syncFeedback) && (
            <div
              role="status"
              className="mb-5 p-3.5 rounded-xl bg-[#EAF2FB] border border-[#03224B]/20 text-[#03224B] text-xs font-bold flex items-center gap-2.5 shadow-2xs"
            >
              <CheckCircle className="w-4 h-4 text-[#0862B1] shrink-0" />
              <span>{toastMsg || syncFeedback}</span>
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
}

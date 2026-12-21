import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifySuperAdminLogin } from './adminAuth';
import { User, Lock, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';

const AdminLogin = ({ onLoginSuccess }) => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await verifySuperAdminLogin(adminId, password);
    setIsLoading(false);

    if (result.success) {
      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        navigate('/admin');
      }
    } else {
      setError(result.error || 'Invalid Super Admin ID or Password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F7FC] text-slate-900 font-sans p-4 sm:p-6">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-7">
          <div className="inline-flex h-20 rounded-2xl bg-white px-5 py-2.5 shadow-sm border border-slate-200/90 items-center justify-center mb-3">
            <img
              src="/yugantar-logo.jpg"
              alt="Yugantar Technologies Logo"
              className="h-full w-auto object-contain"
              width={560}
              height={398}
            />
          </div>
          <h1 className="sr-only">Yugantar Technologies Super Admin Portal</h1>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#03224B] font-bold">
            Shared Super Admin & Lead Portal
          </p>
        </div>

        {/* Shared Super Admin Login Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0862B1]" />
              <span>Super Admin Sign In</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Access all website inquiries, consultations, internships, and FAQs in one shared database from any browser, Gmail profile, or device.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-login-id"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Super Admin ID / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-login-id"
                  type="text"
                  required
                  autoFocus
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="Enter Super Admin ID or Email"
                  className="w-full min-h-[44px] bg-slate-50 border border-slate-300 focus:border-[#03224B] focus:bg-white focus:ring-2 focus:ring-[#EAF2FB] rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-login-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full min-h-[44px] bg-slate-50 border border-slate-300 focus:border-[#03224B] focus:bg-white focus:ring-2 focus:ring-[#EAF2FB] rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[46px] mt-2 bg-[#03224B] hover:bg-[#021B3D] text-white font-bold py-3 px-4 rounded-xl shadow-xs transition flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-70"
            >
              <span>{isLoading ? 'Verifying Credentials...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <a
            href="/"
            className="text-xs text-slate-600 hover:text-[#03224B] transition inline-flex items-center gap-1.5 font-semibold"
          >
            <span>Return to Yugantar Technologies Website</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

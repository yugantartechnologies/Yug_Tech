import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAs } from './adminAuth';
import { User, Lock, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';

const AdminLogin = ({ onLoginSuccess }) => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const cleanId = adminId.trim();
    const cleanPass = password.trim();

    // Verify single Admin credentials
    const isIdValid =
      cleanId.toUpperCase() === 'RAM@YT2026' ||
      cleanId.toLowerCase() === 'admin@yugantartechnologies.com' ||
      cleanId.toLowerCase() === 'admin';

    const isPassValid =
      cleanPass === 'RAM@YT123' ||
      cleanPass.toLowerCase() === 'ram@yt123' ||
      cleanPass === 'admin123';

    if (isIdValid && isPassValid) {
      loginAs({
        name: 'Admin',
        email: cleanId
      });

      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        navigate('/admin');
      }
    } else {
      setIsLoading(false);
      setError('Invalid Admin ID or Password. Please enter the correct credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7F6] text-slate-900 font-sans p-4 sm:p-6">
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
          <h1 className="sr-only">Yugantar Technologies Admin Portal</h1>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#024430] font-bold">
            Operations & Lead Management Portal
          </p>
        </div>

        {/* Single-Admin Login Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#024430]" />
              <span>Admin Sign In</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Sign in with your Admin ID and Password to review website inquiries, consultations, and FAQs.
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
                Admin ID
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
                  placeholder="Enter Admin ID"
                  className="w-full min-h-[44px] bg-slate-50 border border-slate-300 focus:border-[#024430] focus:bg-white focus:ring-2 focus:ring-[#E0F1F4] rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition"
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
                  className="w-full min-h-[44px] bg-slate-50 border border-slate-300 focus:border-[#024430] focus:bg-white focus:ring-2 focus:ring-[#E0F1F4] rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[46px] mt-2 bg-[#024430] hover:bg-[#013324] text-[#FFE7BB] font-bold py-3 px-4 rounded-xl shadow-xs transition flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-70"
            >
              <span>{isLoading ? 'Verifying Credentials...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <a
            href="/"
            className="text-xs text-slate-600 hover:text-[#024430] transition inline-flex items-center gap-1.5 font-semibold"
          >
            <span>Return to Yugantar Technologies Website</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

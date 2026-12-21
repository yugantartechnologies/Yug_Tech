// Centralized Super Admin Authentication Management for Yugantar Technologies
// Every Super Admin session reads & writes the SAME shared server database across all Gmail profiles, browsers & devices.

import BASE_URL, { fetchJsonFast } from '../BASEURL';

export const SUPER_ADMIN_ROLE = {
  id: 'super_admin',
  name: 'Super Admin',
  badge: 'Super Admin',
  badgeColor: 'bg-[#EAF2FB] text-[#03224B] border-[#03224B]/20',
  description: 'Unrestricted shared access across all website inquiries, consultations, internships, FAQs, students, and records from any device.'
};

// Backwards-compatible alias
export const ADMIN_ROLE = SUPER_ADMIN_ROLE;

const AUTH_EVENT = 'yug_auth_updated';

const FALLBACK_IDS = [
  'ram@yt2026',
  'admin@yugantartechnologies.com',
  'superadmin@yugantartechnologies.com',
  'superadmin',
  'admin'
];

// Get current logged-in Super Admin state
export const getCurrentAdmin = () => {
  const defaultUser = {
    name: 'Super Admin',
    email: 'superadmin@yugantartechnologies.com',
    role: SUPER_ADMIN_ROLE.id
  };

  let user = defaultUser;
  try {
    const savedUser = localStorage.getItem('adminUser');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed && typeof parsed === 'object') {
        user = {
          ...defaultUser,
          ...parsed,
          name: parsed.name === 'Admin' ? 'Super Admin' : (parsed.name || 'Super Admin'),
          role: SUPER_ADMIN_ROLE.id
        };
      }
    }
  } catch (e) {}

  let isLoggedIn = false;
  try {
    isLoggedIn =
      sessionStorage.getItem('adminLoggedIn') === 'true' ||
      localStorage.getItem('adminLoggedIn') === 'true';
  } catch (e) {}

  return {
    isLoggedIn,
    role: SUPER_ADMIN_ROLE.id,
    roleDefinition: SUPER_ADMIN_ROLE,
    user
  };
};

// Super Admin has full access when logged in
export const hasPermission = () => {
  return getCurrentAdmin().isLoggedIn;
};

// Verify credentials via shared server API first (falls back locally if server is unreachable)
export const verifySuperAdminLogin = async (adminId, password) => {
  const cleanId = String(adminId || '').trim();
  const cleanPass = String(password || '').trim();

  if (!cleanId || !cleanPass) {
    return { success: false, error: 'Please enter both Super Admin ID and Password.' };
  }

  // Try authoritative server login
  try {
    const data = await fetchJsonFast(
      `${BASE_URL}/api/admin/login`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: cleanId, password: cleanPass })
      },
      4500
    );
    if (data && data.success) {
      loginAs(data.user || { name: 'Super Admin', email: cleanId });
      return { success: true, mode: 'server', user: data.user };
    }
    return { success: false, error: data?.error || 'Invalid Super Admin ID or Password.' };
  } catch (err) {
    // Only fall back locally when backend is unreachable / non-JSON (static hosting)
    if (String(err?.message || '').includes('HTTP 401')) {
      return { success: false, error: 'Invalid Super Admin ID or Password.' };
    }

    const isIdValid = FALLBACK_IDS.includes(cleanId.toLowerCase());
    const isPassValid =
      cleanPass === 'RAM@YT123' ||
      cleanPass.toLowerCase() === 'ram@yt123' ||
      cleanPass === 'admin123';

    if (isIdValid && isPassValid) {
      loginAs({ name: 'Super Admin', email: cleanId });
      return { success: true, mode: 'local-fallback' };
    }

    return {
      success: false,
      error: 'Invalid Super Admin ID or Password. Please enter the correct credentials.'
    };
  }
};

// Log in as Super Admin
export const loginAs = (roleOrDetails = {}, maybeDetails = {}) => {
  const userDetails =
    typeof roleOrDetails === 'object' && roleOrDetails !== null
      ? roleOrDetails
      : maybeDetails;

  try {
    localStorage.setItem('adminLoggedIn', 'true');
    sessionStorage.setItem('adminLoggedIn', 'true');
    localStorage.setItem('adminRole', SUPER_ADMIN_ROLE.id);
    const user = {
      name: userDetails?.name || 'Super Admin',
      email: userDetails?.email || 'superadmin@yugantartechnologies.com',
      role: SUPER_ADMIN_ROLE.id
    };
    localStorage.setItem('adminUser', JSON.stringify(user));
    window.dispatchEvent(new Event(AUTH_EVENT));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {}
};

// Logout Super Admin across storage
export const logoutAdmin = () => {
  try {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminRole');
    localStorage.removeItem('adminUser');
    sessionStorage.removeItem('adminLoggedIn');
    window.dispatchEvent(new Event(AUTH_EVENT));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {}
};

export const AUTH_EVENT_NAME = AUTH_EVENT;

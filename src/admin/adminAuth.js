// Single-Admin Authentication Management for Yugantar Technologies

export const ADMIN_ROLE = {
  id: 'admin',
  name: 'Admin',
  badge: 'Admin',
  badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  description: 'Full access to manage website inquiries, consultations, internships, FAQs, and records.'
};

const AUTH_EVENT = 'yug_auth_updated';

// Get current logged-in admin state
export const getCurrentAdmin = () => {
  const defaultUser = {
    name: 'Admin',
    email: 'admin@yugantartechnologies.com',
    role: ADMIN_ROLE.id
  };

  let user = defaultUser;
  try {
    const savedUser = localStorage.getItem('adminUser');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed && typeof parsed === 'object') {
        user = { ...defaultUser, ...parsed, role: ADMIN_ROLE.id };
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
    role: ADMIN_ROLE.id,
    roleDefinition: ADMIN_ROLE,
    user
  };
};

// Single Admin has full access when logged in
export const hasPermission = () => {
  return getCurrentAdmin().isLoggedIn;
};

// Log in as the single Admin
export const loginAs = (roleOrDetails = {}, maybeDetails = {}) => {
  const userDetails =
    typeof roleOrDetails === 'object' && roleOrDetails !== null
      ? roleOrDetails
      : maybeDetails;

  try {
    localStorage.setItem('adminLoggedIn', 'true');
    sessionStorage.setItem('adminLoggedIn', 'true');
    localStorage.setItem('adminRole', ADMIN_ROLE.id);
    const user = {
      name: userDetails?.name || 'Admin',
      email: userDetails?.email || 'admin@yugantartechnologies.com',
      role: ADMIN_ROLE.id
    };
    localStorage.setItem('adminUser', JSON.stringify(user));
    window.dispatchEvent(new Event(AUTH_EVENT));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {}
};

// Logout admin across storage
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

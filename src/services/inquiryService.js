// Unified Inquiry Synchronization Engine
// Handles Course Inquiries, General Contact, Service Bookings, Free & Team Consultations, and Internships.
// Uses backend API as authoritative source of truth with offline-pending fallback queue.

import BASE_URL, { fetchFast } from '../BASEURL';

export const INQUIRY_CATEGORIES = {
  COURSE: {
    storageKey: 'yug_course_inquiries',
    endpoint: '/api/course-inquiries',
    typeLabel: 'Course',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    linkPath: '/admin/course-inquiries'
  },
  CONTACT: {
    storageKey: 'yug_general_inquiries',
    endpoint: '/api/inquiries',
    typeLabel: 'Contact',
    badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    linkPath: '/admin/general-inquiries'
  },
  SERVICE: {
    storageKey: 'yug_service_bookings',
    endpoint: '/api/service-bookings',
    typeLabel: 'Service',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    linkPath: '/admin/service-inquiries'
  },
  FREE_CONSULT: {
    storageKey: 'yug_free_consultations',
    endpoint: '/api/free-consultations',
    typeLabel: 'Free Consult',
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    linkPath: '/admin/free-consultations'
  },
  TEAM_CONSULT: {
    storageKey: 'yug_team_consultations',
    endpoint: '/api/team-consultations',
    typeLabel: 'Team Consult',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    linkPath: '/admin/team-consultations'
  },
  INTERNSHIP: {
    storageKey: 'yug_internship_inquiries',
    endpoint: '/api/internship-inquiries',
    typeLabel: 'Internship',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    linkPath: '/admin/internships'
  }
};

const SAMPLE_ID_PREFIXES = ['seed_', 'fc_seed', 'tc_seed', 'std_seed'];
const CLEAN_MIGRATION_FLAG = 'yug_real_inquiries_clean_v1';

const isSampleRecord = (item) => {
  const id = String(item?._id || item?.id || '');
  return SAMPLE_ID_PREFIXES.some((prefix) => id.startsWith(prefix));
};

// One-time cleanup of legacy cached sample inquiries in browser localStorage
const ensureCleanLocalCache = () => {
  if (typeof window === 'undefined') return;
  try {
    if (localStorage.getItem(CLEAN_MIGRATION_FLAG) === 'true') return;
    Object.values(INQUIRY_CATEGORIES).forEach(({ storageKey }) => {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter((item) => !isSampleRecord(item));
        localStorage.setItem(storageKey, JSON.stringify(cleaned));
      }
    });
    localStorage.setItem(CLEAN_MIGRATION_FLAG, 'true');
  } catch (e) {}
};

ensureCleanLocalCache();

// Cross-tab real-time BroadcastChannel
let syncChannel = null;
try {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    syncChannel = new BroadcastChannel('yug_inquiries_broadcast');
  }
} catch (e) {}

const broadcastUpdate = (categoryKey, action = 'update', item = null) => {
  try {
    if (syncChannel) {
      syncChannel.postMessage({ categoryKey, action, item, timestamp: Date.now() });
    }
    window.dispatchEvent(new CustomEvent('yug_inquiry_submitted', { detail: { categoryKey, action, item } }));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {}
};

export const subscribeToInquiries = (callback) => {
  if (typeof window === 'undefined') return () => {};

  const handleCustom = (e) => callback(e.detail || {});
  const handleStorage = () => callback({ type: 'storage' });
  const handleBroadcast = (e) => callback(e.data || {});

  window.addEventListener('yug_inquiry_submitted', handleCustom);
  window.addEventListener('storage', handleStorage);
  if (syncChannel) {
    syncChannel.addEventListener('message', handleBroadcast);
  }

  return () => {
    window.removeEventListener('yug_inquiry_submitted', handleCustom);
    window.removeEventListener('storage', handleStorage);
    if (syncChannel) {
      syncChannel.removeEventListener('message', handleBroadcast);
    }
  };
};

const normalizeInquiry = (item, typeLabel, badgeColor, linkPath) => ({
  ...item,
  _type: typeLabel,
  _badgeColor: badgeColor,
  _linkPath: linkPath,
  _detail:
    item.course ||
    item.courseName ||
    item.service ||
    item.serviceName ||
    item.internship ||
    item.inquiryType ||
    item.topic ||
    item.message ||
    'General Inquiry',
  status: item.status || 'New'
});

export const inquiryService = {
  // Read locally cached inquiries (never seeds fake sample data)
  getLocal: (storageKey) => {
    ensureCleanLocalCache();
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((item) => !isSampleRecord(item)) : [];
    } catch (e) {
      console.error(`Error reading ${storageKey}:`, e);
      return [];
    }
  },

  setLocal: (storageKey, data) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      broadcastUpdate(storageKey, 'sync');
    } catch (e) {
      console.error(`Error saving ${storageKey}:`, e);
    }
  },

  // Fetch inquiries with backend API as authoritative source
  fetchCategory: async (storageKey, endpoint, typeLabel, badgeColor, linkPath) => {
    const localData = inquiryService.getLocal(storageKey);
    const pendingLocal = localData.filter((item) => item._offlinePending === true);

    let remoteData = null;
    try {
      const res = await fetchFast(`${BASE_URL}${endpoint}`, {}, 3000);
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) {
          remoteData = json.filter((item) => !isSampleRecord(item));
        }
      }
    } catch (e) {
      // Backend unreachable -> fall back to locally cached inquiries
    }

    // Flush any offline-queued inquiries once backend is reachable
    if (remoteData !== null && pendingLocal.length > 0) {
      for (const pendingItem of pendingLocal) {
        try {
          const { _offlinePending, ...cleanPayload } = pendingItem;
          const postRes = await fetchFast(
            `${BASE_URL}${endpoint}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(cleanPayload)
            },
            3000
          );
          if (postRes.ok) {
            const saved = await postRes.json();
            remoteData.unshift(saved);
          }
        } catch (err) {
          // Leave queued if POST still fails
        }
      }
    }

    const sourceList = remoteData !== null ? remoteData : localData;
    const seen = new Set();
    const normalized = [];

    sourceList.forEach((item) => {
      const key = item._id || item.id || `${item.email}_${item.createdAt || item.submittedAt}`;
      if (!seen.has(key)) {
        seen.add(key);
        normalized.push(normalizeInquiry(item, typeLabel, badgeColor, linkPath));
      }
    });

    normalized.sort((a, b) => {
      const timeA = new Date(a.createdAt || a.submittedAt || 0).getTime();
      const timeB = new Date(b.createdAt || b.submittedAt || 0).getTime();
      return timeB - timeA;
    });

    try {
      localStorage.setItem(storageKey, JSON.stringify(normalized));
    } catch (e) {}

    return normalized;
  },

  // Submit any real inquiry from website forms to backend & sync locally
  submitInquiry: async (storageKeyOrCategory, endpointOrData, maybeData) => {
    let storageKey = storageKeyOrCategory;
    let endpoint = endpointOrData;
    let rawData = maybeData;

    if (!maybeData && typeof endpointOrData === 'object' && endpointOrData !== null) {
      rawData = endpointOrData;
      const keyUpper = String(storageKeyOrCategory).toUpperCase();
      if (INQUIRY_CATEGORIES[keyUpper]) {
        storageKey = INQUIRY_CATEGORIES[keyUpper].storageKey;
        endpoint = INQUIRY_CATEGORIES[keyUpper].endpoint;
      } else if (storageKeyOrCategory === 'consultations' || storageKeyOrCategory === 'free_consultations') {
        storageKey = INQUIRY_CATEGORIES.FREE_CONSULT.storageKey;
        endpoint = INQUIRY_CATEGORIES.FREE_CONSULT.endpoint;
      } else {
        storageKey = storageKeyOrCategory || INQUIRY_CATEGORIES.FREE_CONSULT.storageKey;
        endpoint = INQUIRY_CATEGORIES.FREE_CONSULT.endpoint;
      }
    }

    rawData = rawData || {};
    const id = rawData.id || `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const nowIso = new Date().toISOString();
    const newInquiry = {
      ...rawData,
      id,
      _id: id,
      status: rawData.status || 'New',
      createdAt: rawData.createdAt || nowIso,
      submittedAt: rawData.submittedAt || nowIso
    };

    let savedRecord = newInquiry;
    let syncedToServer = false;

    try {
      if (endpoint) {
        const res = await fetchFast(
          `${BASE_URL}${endpoint}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newInquiry)
          },
          4000
        );
        if (res.ok) {
          savedRecord = await res.json();
          syncedToServer = true;
        }
      }
    } catch (error) {
      console.warn(`Backend API endpoint ${endpoint} unreachable; queued locally.`);
    }

    const recordToCache = syncedToServer
      ? savedRecord
      : { ...savedRecord, _offlinePending: true };

    try {
      const existing = inquiryService.getLocal(storageKey).filter(
        (item) => (item._id || item.id) !== (recordToCache._id || recordToCache.id)
      );
      existing.unshift(recordToCache);
      localStorage.setItem(storageKey, JSON.stringify(existing));
      broadcastUpdate(storageKey, 'create', recordToCache);
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }

    return savedRecord;
  },

  // Update status or notes for an inquiry
  updateStatus: async (storageKey, endpoint, idToUpdate, newStatus, extraData = {}) => {
    try {
      const existing = inquiryService.getLocal(storageKey);
      const updated = existing.map((item) =>
        (item._id || item.id) === idToUpdate
          ? { ...item, status: newStatus, ...extraData }
          : item
      );
      localStorage.setItem(storageKey, JSON.stringify(updated));
      broadcastUpdate(storageKey, 'update_status');
    } catch (e) {
      console.error('Status update error:', e);
    }

    try {
      await fetchFast(
        `${BASE_URL}${endpoint}/${idToUpdate}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus, ...extraData })
        },
        3000
      );
    } catch (e) {}
  },

  // Delete an inquiry record
  deleteInquiry: async (storageKey, endpoint, idToDelete) => {
    try {
      const existing = inquiryService.getLocal(storageKey);
      const updated = existing.filter((item) => (item._id || item.id) !== idToDelete);
      localStorage.setItem(storageKey, JSON.stringify(updated));
      broadcastUpdate(storageKey, 'delete');
    } catch (e) {
      console.error('Delete error:', e);
    }

    try {
      await fetchFast(
        `${BASE_URL}${endpoint}/${idToDelete}`,
        { method: 'DELETE' },
        3000
      );
    } catch (e) {}
  },

  // Export dataset to CSV
  exportToCSV: (items, filename = 'inquiries_export.csv') => {
    if (!items || items.length === 0) {
      alert('No records available to export.');
      return;
    }

    const headers = ['Type', 'Name', 'Email', 'Phone', 'Details / Course / Service', 'Status', 'Date Submitted'];
    const rows = items.map((i) => [
      `"${i._type || 'Inquiry'}"`,
      `"${i.name || ''}"`,
      `"${i.email || ''}"`,
      `"${i.phone || ''}"`,
      `"${(i._detail || i.course || i.courseName || i.service || i.serviceName || i.message || '').replace(/"/g, '""')}"`,
      `"${i.status || 'New'}"`,
      `"${new Date(i.createdAt || i.submittedAt || Date.now()).toLocaleString('en-IN')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export default inquiryService;

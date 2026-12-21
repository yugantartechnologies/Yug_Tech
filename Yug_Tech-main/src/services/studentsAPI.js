import BASE_URL, { fetchJsonFast } from '../BASEURL';

const STORAGE_KEY = 'yug_students';

const isSampleStudent = (s) => {
  const id = String(s?._id || s?.id || '');
  return id.startsWith('std_seed');
};

const getLocal = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => !isSampleStudent(s)) : [];
  } catch (e) {
    return [];
  }
};

const setLocal = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('yug_inquiry_submitted'));
  } catch (e) {}
};

const studentsAPI = {
  getAll: async () => {
    const local = getLocal();
    let remote = null;
    try {
      const json = await fetchJsonFast(`${BASE_URL}/api/students`, {}, 3500);
      if (Array.isArray(json)) {
        remote = json.filter((s) => !isSampleStudent(s));
      }
    } catch (e) {}

    const list = remote !== null ? remote : local;
    setLocal(list);
    return list;
  },

  create: async (studentData) => {
    const id = `std_${Date.now()}`;
    const newStudent = {
      _id: id,
      id,
      ...studentData,
      createdAt: new Date().toISOString()
    };

    try {
      const saved = await fetchJsonFast(`${BASE_URL}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      }, 4000);
      if (saved && (saved._id || saved.id)) {
        const local = getLocal();
        local.unshift(saved);
        setLocal(local);
        return saved;
      }
    } catch (e) {}

    const local = getLocal();
    local.unshift(newStudent);
    setLocal(local);
    return newStudent;
  },

  update: async (id, studentData) => {
    const local = getLocal();
    const updated = local.map((s) => (s._id === id || s.id === id ? { ...s, ...studentData } : s));
    setLocal(updated);

    try {
      const saved = await fetchJsonFast(`${BASE_URL}/api/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      }, 3500);
      if (saved) return saved;
    } catch (e) {}

    return { _id: id, ...studentData };
  },

  delete: async (id) => {
    const local = getLocal();
    const filtered = local.filter((s) => s._id !== id && s.id !== id);
    setLocal(filtered);

    try {
      await fetchJsonFast(`${BASE_URL}/api/students/${id}`, {
        method: 'DELETE'
      }, 3500);
    } catch (e) {}

    return { success: true };
  }
};

export { studentsAPI };

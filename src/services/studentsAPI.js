import BASE_URL, { fetchFast } from '../BASEURL';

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
      const response = await fetchFast(`${BASE_URL}/api/students`, {}, 2500);
      if (response.ok) {
        const json = await response.json();
        if (Array.isArray(json)) {
          remote = json.filter((s) => !isSampleStudent(s));
        }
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
      const response = await fetchFast(`${BASE_URL}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      }, 3000);
      if (response.ok) {
        const saved = await response.json();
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
      const response = await fetchFast(`${BASE_URL}/api/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      }, 2500);
      if (response.ok) {
        return await response.json();
      }
    } catch (e) {}

    return { _id: id, ...studentData };
  },

  delete: async (id) => {
    const local = getLocal();
    const filtered = local.filter((s) => s._id !== id && s.id !== id);
    setLocal(filtered);

    try {
      await fetchFast(`${BASE_URL}/api/students/${id}`, {
        method: 'DELETE'
      }, 2500);
    } catch (e) {}

    return { success: true };
  }
};

export { studentsAPI };

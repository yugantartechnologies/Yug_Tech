import BASE_URL, { fetchJsonFast } from "../BASEURL";
import { DEFAULT_FAQS_BY_CATEGORY, FAQ_CATEGORY_OPTIONS } from "../constants/faqDefaults";

const STORAGE_KEY = "admin_faqs_by_category_v1";

const buildSeedData = () => {
  const seeded = [];
  FAQ_CATEGORY_OPTIONS.forEach((category) => {
    const items = DEFAULT_FAQS_BY_CATEGORY[category] || [];
    items.forEach((item, index) => {
      seeded.push({
        id: `${category.toLowerCase()}-${index + 1}`,
        category,
        question: item.question,
        answer: item.answer,
      });
    });
  });
  return seeded;
};

const readLocalFaqs = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = buildSeedData();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    } catch {}
    return seeded;
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocalFaqs = (faqs) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(faqs));
  } catch {}
  return faqs;
};

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const faqAPI = {
  getAll: async () => {
    try {
      const remote = await fetchJsonFast(`${BASE_URL}/api/faqs`, {}, 3500);
      if (Array.isArray(remote)) {
        if (remote.length === 0) {
          const seeded = buildSeedData();
          try {
            const savedSeed = await fetchJsonFast(
              `${BASE_URL}/api/faqs/seed`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items: seeded }),
              },
              3500
            );
            if (Array.isArray(savedSeed) && savedSeed.length > 0) {
              writeLocalFaqs(savedSeed);
              return savedSeed;
            }
          } catch {}
          return seeded;
        }
        writeLocalFaqs(remote);
        return remote;
      }
    } catch {}

    return readLocalFaqs();
  },

  getByCategory: async (category) => {
    try {
      const remote = await fetchJsonFast(
        `${BASE_URL}/api/faqs?category=${encodeURIComponent(category)}`,
        {},
        3500
      );
      if (Array.isArray(remote) && remote.length > 0) {
        return remote;
      }
    } catch {}

    const allFaqs = await faqAPI.getAll();
    return allFaqs.filter((faq) => faq.category === category);
  },

  create: async ({ category, question, answer }) => {
    const newFaq = {
      id: makeId(),
      category,
      question,
      answer,
    };

    let created = newFaq;
    try {
      const saved = await fetchJsonFast(
        `${BASE_URL}/api/faqs`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newFaq),
        },
        4000
      );
      if (saved && saved.id) created = saved;
    } catch {}

    const faqs = readLocalFaqs();
    writeLocalFaqs([...faqs.filter((f) => f.id !== created.id), created]);
    return created;
  },

  update: async (id, updates) => {
    let updatedFaq = null;
    try {
      updatedFaq = await fetchJsonFast(
        `${BASE_URL}/api/faqs/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        },
        4000
      );
    } catch {}

    const faqs = readLocalFaqs();
    const updatedFaqs = faqs.map((faq) => {
      if (faq.id !== id) return faq;
      const merged = updatedFaq || { ...faq, ...updates, id: faq.id };
      updatedFaq = merged;
      return merged;
    });
    writeLocalFaqs(updatedFaqs);
    return updatedFaq;
  },

  delete: async (id) => {
    try {
      await fetchJsonFast(`${BASE_URL}/api/faqs/${id}`, { method: "DELETE" }, 4000);
    } catch {}

    const faqs = readLocalFaqs();
    const filtered = faqs.filter((faq) => faq.id !== id);
    writeLocalFaqs(filtered);
    return { success: true };
  },
};

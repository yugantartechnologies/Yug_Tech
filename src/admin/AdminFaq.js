import React, { useCallback, useEffect, useState } from 'react';
import { HelpCircle, Plus, Pencil, Trash2, RefreshCw } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { faqAPI } from '../services/faqAPI';
import { FAQ_CATEGORY_OPTIONS, FAQ_CATEGORIES } from '../constants/faqDefaults';
import { getCurrentAdmin } from './adminAuth';

const EMPTY_FORM = { question: '', answer: '' };

export default function AdminFaq() {
  const [selectedCategory, setSelectedCategory] = useState(FAQ_CATEGORIES.HOME);
  const [faqs, setFaqs] = useState([]);
  const [editingFaq, setEditingFaq] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  }, []);

  const loadCategoryFaqs = useCallback(async (category) => {
    setLoading(true);
    setError('');
    try {
      const data = await faqAPI.getByCategory(category);
      setFaqs(data);
    } catch (err) {
      setError(err.message || 'Failed to load FAQs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const admin = getCurrentAdmin();
    if (admin.isLoggedIn) {
      loadCategoryFaqs(selectedCategory);
    }
  }, [selectedCategory, loadCategoryFaqs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingFaq(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) {
      setError('Please enter both a question and an answer.');
      return;
    }
    setLoading(true);
    try {
      if (editingFaq) {
        const updated = await faqAPI.update(editingFaq.id, {
          category: selectedCategory,
          question: form.question,
          answer: form.answer,
        });
        setFaqs((prev) => prev.map((f) => (f.id === editingFaq.id ? updated : f)));
        showToast('FAQ updated successfully');
      } else {
        const created = await faqAPI.create({
          category: selectedCategory,
          question: form.question,
          answer: form.answer,
        });
        setFaqs((prev) => [...prev, created]);
        showToast('New FAQ added successfully');
      }
      resetForm();
    } catch (err) {
      setError(err.message || 'Unable to save FAQ.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (faq) => {
    setEditingFaq(faq);
    setForm({ question: faq.question, answer: faq.answer });
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this FAQ?')) return;
    setLoading(true);
    try {
      await faqAPI.delete(id);
      setFaqs((prev) => prev.filter((item) => item.id !== id));
      if (editingFaq?.id === id) {
        resetForm();
      }
      showToast('FAQ deleted');
    } catch (err) {
      setError(err.message || 'Unable to delete FAQ.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout title="Manage FAQs" toastMsg={toastMsg}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-[#E0F1F4] text-[#024430] border border-[#024430]/15 shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Manage Website FAQs
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E0F1F4] text-[#024430] border border-[#024430]/20 font-mono font-bold">
                {faqs.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Add, edit, or organize frequently asked questions shown across public pages.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => loadCategoryFaqs(selectedCategory)}
          disabled={loading}
          className="min-h-[40px] self-start sm:self-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#024430] ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Category Filter Selector */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 mb-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <label
            htmlFor="faq-category-select"
            className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5"
          >
            Select Website Page / Category
          </label>
          <select
            id="faq-category-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              resetForm();
            }}
            className="w-full sm:w-80 min-h-[42px] bg-slate-50 border border-slate-300 text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none focus:border-[#024430] focus:bg-white text-xs font-semibold cursor-pointer"
          >
            {FAQ_CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs text-slate-500 font-semibold bg-[#E0F1F4]/60 border border-[#024430]/15 px-3.5 py-2 rounded-xl self-start sm:self-end">
          Active Category:{' '}
          <span className="text-[#024430] font-bold">{selectedCategory}</span>
        </div>
      </div>

      {/* Add / Edit FAQ Form */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 mb-7 shadow-2xs">
        <h2 className="text-base sm:text-lg font-bold mb-4 text-slate-900 flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#024430]" />
          <span>
            {editingFaq ? `Edit "${selectedCategory}" FAQ` : `Add New "${selectedCategory}" FAQ`}
          </span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="faq-question-input"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Question
            </label>
            <input
              id="faq-question-input"
              name="question"
              placeholder="Enter clear question..."
              value={form.question}
              onChange={handleChange}
              className="w-full min-h-[42px] bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#024430] focus:bg-white text-xs sm:text-sm"
              required
            />
          </div>

          <div>
            <label
              htmlFor="faq-answer-input"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Answer
            </label>
            <textarea
              id="faq-answer-input"
              name="answer"
              placeholder="Enter detailed, helpful answer..."
              value={form.answer}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#024430] focus:bg-white text-xs sm:text-sm min-h-[110px]"
              required
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="submit"
              disabled={loading}
              className="min-h-[42px] bg-[#024430] hover:bg-[#013324] text-white font-bold px-6 py-2.5 rounded-xl transition text-xs cursor-pointer shadow-2xs disabled:opacity-70"
            >
              {editingFaq ? 'Update FAQ' : 'Add FAQ'}
            </button>
            {editingFaq && (
              <button
                type="button"
                onClick={resetForm}
                className="min-h-[42px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-2.5 rounded-xl border border-slate-200 transition text-xs cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Saved FAQs List */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            {selectedCategory} FAQs
          </h3>
          <span className="text-xs font-bold text-[#024430] bg-[#E0F1F4] px-2.5 py-0.5 rounded-full">
            Total: {faqs.length}
          </span>
        </div>

        {loading && faqs.length === 0 ? (
          <p className="p-6 text-slate-500 text-xs">Loading FAQs...</p>
        ) : faqs.length === 0 ? (
          <p className="p-6 text-slate-500 text-xs">
            No FAQs saved yet for {selectedCategory}. Add one above.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 bg-white">
            {faqs.map((faq, idx) => (
              <div
                key={faq.id}
                className="p-5 hover:bg-slate-50/70 transition-colors"
              >
                <p className="font-bold text-slate-900 mb-1.5 text-sm">
                  {idx + 1}. {faq.question}
                </p>
                <p className="text-slate-600 mb-3.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                  {faq.answer}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(faq)}
                    className="min-h-[36px] bg-[#E0F1F4] hover:bg-[#d2eaee] text-[#024430] px-3.5 py-1.5 rounded-lg font-bold text-xs border border-[#024430]/15 inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(faq.id)}
                    className="min-h-[36px] bg-red-50 hover:bg-red-100 text-red-600 px-3.5 py-1.5 rounded-lg font-bold text-xs border border-red-200 inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

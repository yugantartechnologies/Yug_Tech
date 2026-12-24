import React, { useRef, useState } from 'react';
import { Upload, X, Plus, Trash2, Loader2 } from 'lucide-react';
import { uploadImage } from '../../lib/api';

export const inputCls =
  'w-full px-3.5 py-2.5 bg-white border border-slate-300 text-navy-900 text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 rounded-sm';
export const labelCls =
  'block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5';
export const btnPrimary =
  'inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-navy-900 text-white text-sm font-semibold hover:bg-accent transition-colors rounded-sm disabled:opacity-60';
export const btnSecondary =
  'inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:border-navy-900 hover:text-navy-900 transition-colors rounded-sm';
export const btnDanger =
  'inline-flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors rounded-sm';

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles: Record<string, string> = {
    New: 'bg-blue-100 text-blue-800 border-blue-200',
    Contacted: 'bg-amber-100 text-amber-800 border-amber-200',
    Shortlisted: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    'In Progress': 'bg-purple-100 text-purple-800 border-purple-200',
    Converted: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Accepted: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Rejected: 'bg-red-100 text-red-800 border-red-200',
    Closed: 'bg-slate-200 text-slate-700 border-slate-300',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold border rounded-sm ${
        styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {status === 'New' && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
      {status}
    </span>
  );
};

export const ImageUploader: React.FC<{
  label: string;
  value: string;
  onChange: (url: string) => void;
}> = ({ label, value, onChange }) => {
  const ref = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onChange(url);
    } catch (error: any) {
      setErr(error.message || 'Upload failed.');
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = '';
    }
  };

  return (
    <div>
      <label className={labelCls}>{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        {value && (
          <div className="relative w-24 h-16 border border-slate-200 bg-slate-50 shrink-0 overflow-hidden">
            <img src={value} alt="" className="w-full h-full object-contain" />
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute top-0.5 right-0.5 p-0.5 bg-navy-900/80 text-white hover:bg-red-600"
              title="Remove image"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
        <div className="flex-1 w-full space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="/images/... or upload a file"
              className={inputCls}
            />
            <button
              type="button"
              onClick={() => ref.current?.click()}
              disabled={uploading}
              className={btnSecondary + ' shrink-0'}
            >
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              Upload
            </button>
          </div>
          <input ref={ref} type="file" accept="image/*" onChange={handleFile} className="hidden" />
          {err && <p className="text-xs text-red-600">{err}</p>}
        </div>
      </div>
    </div>
  );
};

export const StringListEditor: React.FC<{
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}> = ({ label, items, onChange, placeholder = 'Add item...' }) => {
  const [draft, setDraft] = useState('');

  const addItem = () => {
    if (!draft.trim()) return;
    onChange([...items, draft.trim()]);
    setDraft('');
  };

  return (
    <div>
      <label className={labelCls}>{label}</label>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const copy = [...items];
                copy[idx] = e.target.value;
                onChange(copy);
              }}
              className={inputCls}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="p-2.5 text-slate-400 hover:text-red-600 border border-slate-200 hover:border-red-200"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <div className="flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addItem();
              }
            }}
            placeholder={placeholder}
            className={inputCls}
          />
          <button type="button" onClick={addItem} className={btnSecondary + ' shrink-0'}>
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export const ConfirmModal: React.FC<{
  open: boolean;
  title: string;
  description: string;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({ open, title, description, onCancel, onConfirm }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-navy-950/60 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 max-w-md w-full p-6 shadow-elevated">
        <h3 className="font-display text-lg font-bold text-navy-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className={btnSecondary}>
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className={btnDanger + ' px-4 py-2.5 text-sm'}>
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
};

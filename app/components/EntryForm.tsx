'use client';
import { useState } from 'react';
import { Category, Entry } from '@/app/types';
import StarRating from './StarRating';

interface EntryFormProps {
  initialValues?: Partial<Entry>;
  onSubmit: (data: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

const CATEGORIES: Category[] = ['Food & Restaurants', 'Products'];

export default function EntryForm({ initialValues, onSubmit, onCancel }: EntryFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [category, setCategory] = useState<Category>(
    initialValues?.category ?? 'Food & Restaurants'
  );
  const [experience, setExperience] = useState(initialValues?.experience ?? '');
  const [tip, setTip] = useState(initialValues?.tip ?? '');
  const [rating, setRating] = useState(initialValues?.rating ?? 0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!experience.trim()) newErrors.experience = 'Experience is required';
    if (rating === 0) newErrors.rating = 'Please select a rating';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit({ name: name.trim(), category, experience: experience.trim(), tip: tip.trim(), rating });
  };

  const isEditing = !!initialValues?.id;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Sushi Palace, Sony WH-1000XM5…"
          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
            errors.name ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'
          }`}
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
        <div className="flex gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`flex-1 rounded-xl border py-2.5 text-sm font-medium transition ${
                category === cat
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
              }`}
            >
              {cat === 'Food & Restaurants' ? '🍽️ Food & Restaurants' : '📦 Products'}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Rating <span className="text-red-500">*</span>
        </label>
        <StarRating value={rating} onChange={r => { setRating(r); setErrors(prev => ({ ...prev, rating: '' })); }} size="lg" />
        {errors.rating && <p className="mt-1 text-xs text-red-500">{errors.rating}</p>}
      </div>

      {/* Experience */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          My Experience <span className="text-red-500">*</span>
        </label>
        <textarea
          value={experience}
          onChange={e => setExperience(e.target.value)}
          placeholder="What was it like? What stood out?"
          rows={3}
          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none transition ${
            errors.experience ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'
          }`}
        />
        {errors.experience && <p className="mt-1 text-xs text-red-500">{errors.experience}</p>}
      </div>

      {/* Tip */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          My Tip for Next Time
          <span className="ml-1.5 text-xs font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          value={tip}
          onChange={e => setTip(e.target.value)}
          placeholder="What would you do differently? What to order next time?"
          rows={2}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none transition"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 active:bg-indigo-800 transition"
        >
          {isEditing ? 'Save Changes' : 'Add Entry'}
        </button>
      </div>
    </form>
  );
}

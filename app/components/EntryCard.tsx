'use client';
import { useState } from 'react';
import { Entry } from '@/app/types';
import StarRating from './StarRating';

interface EntryCardProps {
  entry: Entry;
  onEdit: (entry: Entry) => void;
  onDelete: (id: string) => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function EntryCard({ entry, onEdit, onDelete }: EntryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const PREVIEW_LEN = 100;
  const longExperience = entry.experience.length > PREVIEW_LEN;
  const shownExperience =
    !expanded && longExperience
      ? entry.experience.slice(0, PREVIEW_LEN) + '…'
      : entry.experience;

  return (
    <article className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-800 text-base leading-snug truncate">
            {entry.name}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">{formatDate(entry.updatedAt)}</p>
        </div>
        <StarRating value={entry.rating} readOnly size="sm" />
      </div>

      {/* Experience */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">
          My Experience
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          {shownExperience}
          {longExperience && (
            <button
              onClick={() => setExpanded(v => !v)}
              className="ml-1 text-indigo-500 font-medium hover:underline text-sm"
            >
              {expanded ? 'less' : 'more'}
            </button>
          )}
        </p>
      </div>

      {/* Tip */}
      {entry.tip && (
        <div className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-600 mb-0.5">
            💡 Tip for next time
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">{entry.tip}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-slate-50">
        {confirmDelete ? (
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-slate-500 flex-1">Delete this entry?</span>
            <button
              onClick={() => onDelete(entry.id)}
              className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600 transition"
            >
              Delete
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => onEdit(entry)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              <PencilIcon />
              Edit
            </button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="flex items-center gap-1 rounded-lg border border-red-100 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50 transition"
            >
              <TrashIcon />
              Delete
            </button>
          </>
        )}
      </div>
    </article>
  );
}

function PencilIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

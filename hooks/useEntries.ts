'use client';
import { useState, useEffect } from 'react';
import { Entry } from '@/app/types';

const STORAGE_KEY = 'memory-log-entries';

export function useEntries() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch {
      // ignore parse errors
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage errors
    }
  }, [entries, loaded]);

  const addEntry = (data: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>): Entry => {
    const now = new Date().toISOString();
    const entry: Entry = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    setEntries(prev => [entry, ...prev]);
    return entry;
  };

  const updateEntry = (id: string, data: Partial<Omit<Entry, 'id' | 'createdAt'>>) => {
    setEntries(prev =>
      prev.map(e =>
        e.id === id
          ? { ...e, ...data, updatedAt: new Date().toISOString() }
          : e
      )
    );
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return { entries, addEntry, updateEntry, deleteEntry, loaded };
}

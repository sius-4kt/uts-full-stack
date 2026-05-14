'use client';

import { useEffect, useMemo, useState } from 'react';
import { categories } from '@/data/destinations';
import DestinationCard from './DestinationCard';
import MiniLoader from './MiniLoader';

export default function DestinationExplorer({ items }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 280);
    return () => window.clearTimeout(timer);
  }, [query, category]);

  const filteredItems = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesKeyword = [item.title, item.location, item.category, item.summary]
        .join(' ')
        .toLowerCase()
        .includes(keyword);
      const matchesCategory = category === 'Semua' || item.category === category;
      return matchesKeyword && matchesCategory;
    });
  }, [items, query, category]);

  return (
    <section className="container-shell py-14">
      <div className="glass-card rounded-[2rem] p-4 shadow-sm md:p-6">
        <div className="grid gap-4 md:grid-cols-[1fr_260px]">
          <label className="block">
            <span className="mb-2 block text-sm font-black text-slate-700">Search destinasi</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama, lokasi, atau kategori..."
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold outline-none ring-teal-500 transition focus:ring-4"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-black text-slate-700">Kategori</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold outline-none ring-teal-500 transition focus:ring-4"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 min-h-[280px]">
        {loading ? (
          <MiniLoader label="Menyaring destinasi..." />
        ) : filteredItems.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((destination, index) => (
              <DestinationCard key={destination.slug} destination={destination} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-display text-2xl font-black text-slate-950">Destinasi tidak ditemukan</p>
            <p className="mt-3 text-slate-500">Coba kata kunci atau kategori lain.</p>
          </div>
        )}
      </div>
    </section>
  );
}

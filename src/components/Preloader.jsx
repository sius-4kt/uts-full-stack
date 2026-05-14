'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950 text-white transition-opacity">
      <div className="text-center">
        <div className="mx-auto mb-5 h-16 w-16 animate-spin rounded-full border-4 border-white/20 border-t-teal-300" />
        <p className="font-display text-2xl font-black tracking-tight">NusaJourney</p>
        <p className="mt-2 text-sm text-white/70">Menyiapkan pengalaman terbaik...</p>
      </div>
    </div>
  );
}

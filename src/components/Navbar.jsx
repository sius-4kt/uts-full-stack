'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { site } from '@/data/site';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <nav className="container-shell flex items-center justify-between py-4">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white shadow-soft transition-transform group-hover:rotate-6">
            NJ
          </span>
          <span>
            <span className="block font-display text-lg font-black tracking-tight text-slate-950">{site.name}</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">Indonesia</span>
          </span>
        </Link>

        <button
          type="button"
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-800 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Buka menu navigasi"
        >
          Menu
        </button>

        <div
          className={`${open ? 'flex' : 'hidden'} absolute left-4 right-4 top-20 flex-col gap-2 rounded-3xl border border-slate-200 bg-white p-3 shadow-soft md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {site.nav.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${
                  active
                    ? 'bg-slate-950 text-white shadow-lg shadow-slate-950/20'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

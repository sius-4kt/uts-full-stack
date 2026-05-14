import Link from 'next/link';
import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white/70 py-10">
      <div className="container-shell grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-black text-slate-950">{site.name}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
            Website demo travel modern menggunakan Next.js, Ruby API, dan Tailwind CSS. Struktur file dibuat modular agar mudah dinilai dan dikembangkan secara tim.
          </p>
        </div>
        <div>
          <p className="font-bold text-slate-950">Menu</p>
          <div className="mt-3 grid gap-2 text-sm text-slate-600">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-teal-700">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold text-slate-950">Kolaborasi</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Gunakan branch feature, pull request, review, dan issue template yang tersedia pada folder <code>.github</code>.
          </p>
        </div>
      </div>
    </footer>
  );
}

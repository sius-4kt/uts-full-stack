import Link from 'next/link';
import { formatCurrency } from '@/data/destinations';

export default function DestinationCard({ destination, index = 0 }) {
  return (
    <article className="group card-entrance overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-soft" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-2xl bg-white/90 px-3 py-2 text-xs font-black text-teal-700 backdrop-blur">
          {destination.category}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-black text-slate-950">{destination.title}</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">{destination.location}</p>
          </div>
          <span className="rounded-2xl bg-amber-50 px-3 py-2 text-sm font-black text-amber-700">★ {destination.rating}</span>
        </div>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-600">{destination.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Mulai</p>
            <p className="font-black text-slate-950">{formatCurrency(destination.price)}</p>
          </div>
          <Link href={`/destinations/${destination.slug}`} className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:bg-teal-700">
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { destinations, formatCurrency, getDestinationBySlug } from '@/data/destinations';

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export function generateMetadata({ params }) {
  const destination = getDestinationBySlug(params.slug);

  if (!destination) {
    return {
      title: 'Destinasi tidak ditemukan',
      description: 'Halaman destinasi tidak ditemukan.'
    };
  }

  return {
    title: destination.title,
    description: destination.summary,
    openGraph: {
      title: destination.title,
      description: destination.summary,
      images: [destination.image]
    }
  };
}

export default function DestinationDetailPage({ params }) {
  const destination = getDestinationBySlug(params.slug);

  if (!destination) notFound();

  return (
    <main>
      <PageHeader eyebrow={destination.category} title={destination.title} description={destination.summary} />

      <section className="container-shell grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-3 shadow-soft card-entrance">
          <img src={destination.image} alt={destination.title} className="h-[520px] w-full rounded-[2rem] object-cover" />
        </div>

        <aside className="card-entrance rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm" style={{ animationDelay: '120ms' }}>
          <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-600">Detail paket</p>
          <h2 className="mt-3 font-display text-3xl font-black text-slate-950">{destination.location}</h2>
          <p className="mt-5 leading-8 text-slate-600">{destination.description}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Info label="Durasi" value={destination.duration} />
            <Info label="Rating" value={`★ ${destination.rating}`} />
            <Info label="Musim terbaik" value={destination.bestSeason} />
            <Info label="Harga mulai" value={formatCurrency(destination.price)} />
          </div>

          <div className="mt-8">
            <p className="font-black text-slate-950">Highlight</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {destination.highlights.map((highlight) => (
                <span key={highlight} className="rounded-2xl bg-teal-50 px-4 py-2 text-sm font-bold text-teal-700">
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          <Link href="/contact" className="mt-8 inline-flex w-full justify-center rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white transition hover:bg-teal-700">
            Tanya paket ini
          </Link>
        </aside>
      </section>
    </main>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-5">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-2 font-black text-slate-950">{value}</p>
    </div>
  );
}

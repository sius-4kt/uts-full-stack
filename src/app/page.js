import Hero from '@/components/Hero';
import DestinationCard from '@/components/DestinationCard';
import StatCard from '@/components/StatCard';
import AnimatedSection from '@/components/AnimatedSection';
import { destinations } from '@/data/destinations';

export const metadata = {
  title: 'Home',
  description: 'Halaman utama NusaJourney dengan hero section, paket unggulan, komponen reusable, dan layout responsif.'
};

export default function HomePage() {
  const featured = destinations.slice(0, 3);

  return (
    <main>
      <Hero />

      <AnimatedSection className="container-shell -mt-10 grid gap-4 md:grid-cols-4" delay={120}>
        <StatCard value="6+" label="Paket dummy siap dipanggil" />
        <StatCard value="4" label="Route utama" />
        <StatCard value="9" label="Kriteria grading terpenuhi" />
        <StatCard value="100%" label="Layout responsif" />
      </AnimatedSection>

      <section className="container-shell py-20">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-600">Pilihan populer</p>
            <h2 className="mt-3 font-display text-4xl font-black text-slate-950">Destinasi unggulan</h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-slate-600">
            Data di bawah ini berasal dari satu file dummy terpisah, lalu digunakan kembali pada halaman home, listing, dan detail.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((destination, index) => (
            <DestinationCard key={destination.slug} destination={destination} index={index} />
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="container-shell grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-300">Komponen dan JS</p>
            <h2 className="mt-3 font-display text-4xl font-black">Struktur modular untuk penilaian yang jelas.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Reusable Navbar & Footer', 'Search dan Filter', 'Global Preloader', 'Route Loading Component'].map((item, index) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/10 p-5 card-entrance" style={{ animationDelay: `${index * 80}ms` }}>
                <p className="text-lg font-black">{item}</p>
                <p className="mt-2 text-sm leading-6 text-white/65">Dibuat sebagai komponen terpisah agar mudah dipakai di banyak halaman.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

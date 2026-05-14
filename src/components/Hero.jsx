import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero-grid overflow-hidden py-20 md:py-28">
      <div className="container-shell grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
        <div className="card-entrance">
          <span className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-black text-teal-700">
            Next.js + Ruby + Tailwind CSS
          </span>
          <h1 className="mt-6 font-display text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
            Jelajahi Indonesia dengan <span className="gradient-text">cara modern.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            NusaJourney adalah website travel demo dengan routing lengkap, metadata setiap halaman, data dummy terpisah, fitur search, animasi, preloader, dan backend Ruby API.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/destinations" className="rounded-2xl bg-slate-950 px-6 py-4 text-center text-sm font-black text-white shadow-soft transition hover:-translate-y-1 hover:bg-teal-700">
              Lihat Destinasi
            </Link>
            <Link href="/about" className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-black text-slate-950 transition hover:-translate-y-1 hover:border-teal-300">
              Tentang Website
            </Link>
          </div>
        </div>

        <div className="relative min-h-[420px] card-entrance" style={{ animationDelay: '120ms' }}>
          <div className="absolute left-0 top-8 h-56 w-56 animate-float rounded-[3rem] bg-teal-200/70 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-56 w-56 animate-float rounded-[3rem] bg-sky-200/70 blur-3xl" style={{ animationDelay: '700ms' }} />
          <div className="relative rounded-[2.5rem] border border-white/70 bg-white/75 p-4 shadow-soft backdrop-blur">
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80"
              alt="Pemandangan destinasi Indonesia"
              className="h-[420px] w-full rounded-[2rem] object-cover"
            />
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-white/88 p-5 shadow-soft backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-teal-600">Paket populer</p>
                  <p className="mt-1 font-display text-2xl font-black text-slate-950">Labuan Bajo Sail</p>
                </div>
                <span className="rounded-2xl bg-amber-100 px-4 py-2 text-sm font-black text-amber-700">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

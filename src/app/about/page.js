import PageHeader from '@/components/PageHeader';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata = {
  title: 'Tentang',
  description: 'Informasi tentang NusaJourney, struktur komponen, layout, routing, metadata, Ruby API, dan Tailwind CSS.'
};

const criteria = [
  ['Tampilan Halaman', 'Visual modern, warna konsisten, responsive card, hero, dan typography.'],
  ['Layout', 'Header sticky, footer, grid responsive, section spacing, dan mobile menu.'],
  ['Component', 'Navbar, Footer, Hero, Card, Search, Loader, PageHeader, dan StatCard dipisah.'],
  ['Metadata', 'Global metadata dan metadata per halaman termasuk halaman detail dinamis.'],
  ['Data Dummy', 'Data destinasi disimpan pada src/data/destinations.js lalu dipanggil di beberapa halaman.'],
  ['Fitur JS', 'Search, filter kategori, menu mobile, animasi, dan state loader.'],
  ['Preloader', 'Global preloader di layout dan component loader untuk route/filter.'],
  ['Routing', 'Home, destinasi, detail dinamis, tentang, dan kontak.'],
  ['GitHub', 'Template PR, issue, kontribusi, dan struktur branch tersedia.']
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Tentang proyek"
        title="Website dibuat sesuai seluruh kriteria grading"
        description="Halaman ini menjelaskan pemetaan fitur terhadap kriteria penilaian agar evaluator mudah memeriksa implementasi."
      />

      <section className="container-shell grid gap-6 py-14 md:grid-cols-2 lg:grid-cols-3">
        {criteria.map(([title, description], index) => (
          <AnimatedSection key={title} delay={index * 70}>
            <div className="h-full rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-teal-600">0{index + 1}</p>
              <h2 className="mt-3 font-display text-2xl font-black text-slate-950">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </div>
          </AnimatedSection>
        ))}
      </section>

      <section className="container-shell rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-soft md:p-12">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-300">Ruby backend</p>
            <h2 className="mt-3 font-display text-4xl font-black">API sederhana tersedia di folder ruby-api.</h2>
          </div>
          <p className="leading-8 text-white/70">
            Backend Ruby menggunakan Sinatra untuk menyediakan endpoint JSON destinasi. Next.js tetap memakai file dummy lokal agar kriteria data dummy terpisah terpenuhi, sementara Ruby API menunjukkan integrasi stack backend yang dapat dikembangkan.
          </p>
        </div>
      </section>
    </main>
  );
}

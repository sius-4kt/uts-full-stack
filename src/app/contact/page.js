import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Kontak',
  description: 'Halaman kontak NusaJourney dengan form statis, layout responsif, dan styling Tailwind CSS.'
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Hubungi kami"
        title="Diskusikan rencana perjalananmu"
        description="Form ini dibuat sebagai tampilan front-end. Validasi sederhana dapat ditambahkan melalui state React atau dikirim ke Ruby API."
      />

      <section className="container-shell grid gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm card-entrance">
          <h2 className="font-display text-3xl font-black text-slate-950">Informasi kontak</h2>
          <p className="mt-4 leading-8 text-slate-600">
            Gunakan halaman ini untuk simulasi inquiry paket perjalanan. Pada proyek nyata, form dapat dikirim ke endpoint Ruby API.
          </p>
          <div className="mt-8 grid gap-4">
            <ContactItem title="Email" value="hello@nusajourney.test" />
            <ContactItem title="WhatsApp" value="+62 812 0000 2025" />
            <ContactItem title="Office" value="Jakarta, Indonesia" />
          </div>
        </div>

        <form className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft card-entrance" style={{ animationDelay: '120ms' }}>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Nama" placeholder="Nama lengkap" />
            <Field label="Email" placeholder="nama@email.com" type="email" />
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Field label="Destinasi impian" placeholder="Contoh: Labuan Bajo" />
            <Field label="Jumlah peserta" placeholder="Contoh: 4 orang" />
          </div>
          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-black text-slate-700">Pesan</span>
            <textarea className="min-h-40 w-full rounded-2xl border border-slate-200 px-4 py-4 text-sm font-semibold outline-none ring-teal-500 transition focus:ring-4" placeholder="Ceritakan kebutuhan perjalananmu..." />
          </label>
          <button type="button" className="mt-6 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-teal-700">
            Kirim simulasi
          </button>
        </form>
      </section>
    </main>
  );
}

function ContactItem({ title, value }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-5">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">{title}</p>
      <p className="mt-2 font-black text-slate-950">{value}</p>
    </div>
  );
}

function Field({ label, type = 'text', placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-slate-700">{label}</span>
      <input type={type} placeholder={placeholder} className="w-full rounded-2xl border border-slate-200 px-4 py-4 text-sm font-semibold outline-none ring-teal-500 transition focus:ring-4" />
    </label>
  );
}

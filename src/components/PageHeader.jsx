export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="border-b border-slate-200 bg-white/60 py-16">
      <div className="container-shell text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-600">{eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">{description}</p>
      </div>
    </section>
  );
}

export default function MiniLoader({ label = 'Memuat data...' }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />
        <div className="flex-1">
          <p className="font-bold text-slate-900">{label}</p>
          <div className="mt-3 h-3 w-full animate-shimmer rounded-full shimmer-line" />
        </div>
      </div>
    </div>
  );
}

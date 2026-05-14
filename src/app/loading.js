import MiniLoader from '@/components/MiniLoader';

export default function Loading() {
  return (
    <main className="container-shell py-24">
      <MiniLoader label="Memuat halaman..." />
    </main>
  );
}

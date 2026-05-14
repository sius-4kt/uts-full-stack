import DestinationExplorer from "@/components/DestinationExplorer";
import PageHeader from "@/components/PageHeader";
import { destinations } from "@/data/destinations";
import { fetchRubyDestinations } from "@/lib/rubyApi";

export const metadata = {
  title: "Destinasi",
  description:
    "Halaman listing destinasi dengan data dummy terpisah, search, filter kategori, animasi, dan komponen card reusable.",
};

export default async function DestinationsPage() {
  // const destinations = await fetchRubyDestinations(); // Data dummy dari src/data/destinations.js
  return (
    <main>
      <PageHeader
        eyebrow="Eksplorasi"
        title="Temukan paket perjalanan yang cocok untukmu"
        description="Gunakan fitur JavaScript search dan filter kategori untuk mencari destinasi. Data berasal dari src/data/destinations.js."
      />
      <DestinationExplorer items={destinations} />
    </main>
  );
}

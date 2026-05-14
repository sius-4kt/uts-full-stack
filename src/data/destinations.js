export const destinations = [
  {
    id: 1,
    slug: 'raja-ampat',
    title: 'Raja Ampat Escape',
    location: 'Papua Barat Daya',
    category: 'Bahari',
    duration: '4 hari 3 malam',
    price: 4800000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    summary: 'Paket island hopping, snorkeling, dan sunset deck di surga laut Indonesia.',
    description:
      'Nikmati air sebening kristal, gugusan pulau karst, serta pengalaman snorkeling dengan pemandu lokal. Paket ini cocok untuk wisatawan yang ingin fokus pada alam, foto, dan pengalaman tenang.',
    highlights: ['Snorkeling di spot premium', 'Private boat', 'Sunset deck', 'Guide lokal'],
    bestSeason: 'Oktober - April'
  },
  {
    id: 2,
    slug: 'bromo-midnight',
    title: 'Bromo Midnight Tour',
    location: 'Jawa Timur',
    category: 'Gunung',
    duration: '2 hari 1 malam',
    price: 1350000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&w=1200&q=80',
    summary: 'Sunrise Penanjakan, lautan pasir, dan kawah Bromo dengan itinerary efisien.',
    description:
      'Rute singkat untuk menikmati pemandangan matahari terbit Bromo tanpa repot. Termasuk jeep, tiket area, dokumentasi singkat, dan pilihan penginapan nyaman.',
    highlights: ['Jeep sunrise', 'Kawah Bromo', 'Lautan pasir', 'Dokumentasi foto'],
    bestSeason: 'Mei - September'
  },
  {
    id: 3,
    slug: 'ubud-wellness',
    title: 'Ubud Wellness Stay',
    location: 'Bali',
    category: 'Budaya',
    duration: '3 hari 2 malam',
    price: 2750000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1200&q=80',
    summary: 'Retreat santai dengan rice terrace walk, kelas memasak, dan yoga pagi.',
    description:
      'Paket yang menggabungkan budaya, kuliner, dan relaksasi. Cocok untuk pasangan, keluarga kecil, atau solo traveler yang ingin menyeimbangkan aktivitas dan istirahat.',
    highlights: ['Yoga pagi', 'Cooking class', 'Rice terrace', 'Spa tradisional'],
    bestSeason: 'April - Oktober'
  },
  {
    id: 4,
    slug: 'labuan-bajo',
    title: 'Labuan Bajo Sail',
    location: 'Nusa Tenggara Timur',
    category: 'Bahari',
    duration: '3 hari 2 malam',
    price: 3900000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
    summary: 'Live on board ke Padar, Pink Beach, dan spot snorkeling eksotis.',
    description:
      'Berlayar bersama kru profesional, menikmati lanskap pulau, dan eksplorasi laut yang aman. Tersedia opsi open trip maupun private trip untuk kelompok.',
    highlights: ['Live on board', 'Pulau Padar', 'Pink Beach', 'Snorkeling'],
    bestSeason: 'April - November'
  },
  {
    id: 5,
    slug: 'yogyakarta-heritage',
    title: 'Yogyakarta Heritage',
    location: 'Daerah Istimewa Yogyakarta',
    category: 'Budaya',
    duration: '3 hari 2 malam',
    price: 1650000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
    summary: 'Candi, batik, kuliner lokal, dan city walk Malioboro dalam satu paket.',
    description:
      'Rangkaian perjalanan edukatif dan nyaman dengan fokus pada warisan budaya. Itinerary dibuat fleksibel agar cocok untuk keluarga, pelajar, maupun komunitas.',
    highlights: ['Candi Prambanan', 'Workshop batik', 'Kuliner lokal', 'City walk'],
    bestSeason: 'Sepanjang tahun'
  },
  {
    id: 6,
    slug: 'bandung-creative-weekend',
    title: 'Bandung Creative Weekend',
    location: 'Jawa Barat',
    category: 'Kota',
    duration: '2 hari 1 malam',
    price: 950000,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1555217851-6141535bd771?auto=format&fit=crop&w=1200&q=80',
    summary: 'Cafe hopping, art space, factory outlet, dan wisata alam ringan.',
    description:
      'Weekend getaway yang ringan dan kreatif. Cocok untuk tim kecil, komunitas, atau traveler yang ingin eksplorasi kota tanpa itinerary terlalu padat.',
    highlights: ['Cafe hopping', 'Art space', 'Factory outlet', 'View pegunungan'],
    bestSeason: 'Sepanjang tahun'
  }
];

export const categories = ['Semua', 'Bahari', 'Gunung', 'Budaya', 'Kota'];

export function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);
}

export function getDestinationBySlug(slug) {
  return destinations.find((destination) => destination.slug === slug);
}

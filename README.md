# NusaJourney - Next.js, Ruby, Tailwind CSS

Website demo travel Indonesia yang dibuat untuk memenuhi kriteria grading pada gambar: tampilan halaman, layout, komponen, metadata, data dummy, fitur JavaScript, preloader, routing, dan GitHub collaboration.

## Tech stack

- Next.js App Router
- React
- Tailwind CSS
- Ruby Sinatra API
- GitHub workflow files

## Cara menjalankan Next.js

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Cara menjalankan Ruby API

```bash
cd ruby-api
bundle install
bundle exec ruby app.rb
```

Endpoint Ruby:

- `GET http://localhost:4567/api/health`
- `GET http://localhost:4567/api/destinations`
- `GET http://localhost:4567/api/destinations/:slug`

## Struktur penting

```text
src/app/                 Route Next.js App Router
src/app/layout.js        Layout global, global metadata, global preloader
src/app/loading.js       Route loading component
src/data/destinations.js Data dummy utama untuk halaman Next.js
src/components/          Komponen reusable
src/lib/rubyApi.js       Helper fetch ke Ruby API
ruby-api/                Backend Ruby Sinatra
.github/                 Template issue dan pull request
```

## Checklist grading

| Kriteria | Implementasi |
| --- | --- |
| 1. Tampilan Halaman | Hero modern, responsive card, gradient, shadow, spacing, typography, hover effect. |
| 2. Layout | Navbar sticky, footer, responsive grid, section container, mobile menu. |
| 3. Component | Navbar, Footer, Hero, DestinationCard, DestinationExplorer, MiniLoader, Preloader, PageHeader, StatCard, AnimatedSection. |
| 4. Metadata | Global metadata di `layout.js`, metadata setiap page, dan dynamic metadata pada detail destinasi. |
| 5. Data Dummy | Data dipisahkan di `src/data/destinations.js` lalu dipanggil di Home, Destinations, dan Detail. |
| 6. Fitur JS | Search, filter kategori, mobile navigation, state loading, animasi card. |
| 7. Preloader | Global preloader di `Preloader.jsx`, route loader di `loading.js`, component loader di `MiniLoader.jsx`. |
| 8. Routing | `/`, `/destinations`, `/destinations/[slug]`, `/about`, `/contact`. |
| 9. GitHub | `.gitignore`, PR template, issue template, dan panduan kontribusi. |

## Saran pembagian tugas tim

- Frontend 1: Layout, Navbar, Footer, Hero.
- Frontend 2: Card, Search, animasi, preloader.
- Backend: Ruby Sinatra API dan data JSON.
- QA/Docs: README, metadata, GitHub template, testing manual.

## Alur GitHub collaboration

1. Buat branch dari `main`, contoh: `feature/search-filter`.
2. Commit dengan pesan jelas, contoh: `feat: add destination search filter`.
3. Push branch dan buat Pull Request.
4. Minimal satu anggota melakukan review.
5. Merge setelah tidak ada konflik dan fitur sudah diuji.

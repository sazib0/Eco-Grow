import { ArrowUpRight, Leaf, MapPin, PackageCheck, Recycle, Star } from 'lucide-react';

const listings = [
  {
    title: 'Premium Garden Compost',
    price: '$15',
    quantity: '25 kg bag',
    rating: 4.8,
    seller: 'Green Thumb Gardens',
    location: 'Local pickup',
    description: 'Mature, nutrient-rich compost made from locally collected garden and food scraps.',
    image: 'https://images.unsplash.com/photo-1581859814481-bfd944e3122f?auto=format&fit=crop&q=80&w=1000',
    label: 'Community favorite',
  },
  {
    title: 'Organic Leaf Mulch',
    price: '$12',
    quantity: '20 kg bag',
    rating: 4.5,
    seller: 'EcoFarms',
    location: 'Neighborhood delivery',
    description: 'Shredded leaves that help protect soil, retain moisture, and feed garden beds naturally.',
    image: 'https://images.unsplash.com/photo-1631194758628-71ec7c35137e?auto=format&fit=crop&q=80&w=1000',
    label: 'Good for soil',
  },
];

export default function DurstMarketplace() {
  return (
    <div className="min-h-[60vh] bg-gray-50">
      <section className="border-b border-green-100 bg-gradient-to-r from-lime-50 via-white to-green-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5 text-sm font-semibold text-green-800">
                <Recycle className="h-4 w-4" aria-hidden="true" />
                Grow more, waste less
              </p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Durst Marketplace</h1>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Find compost, mulch, and useful garden materials from people growing sustainably nearby.
                Give good resources a second life.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-green-100 bg-white p-4 shadow-sm md:max-w-xs">
              <span className="rounded-lg bg-green-100 p-3 text-green-700"><Leaf className="h-6 w-6" /></span>
              <p className="text-sm leading-5 text-gray-600"><strong className="block text-gray-900">The local garden exchange</strong>Share resources and support your growing community.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Picked for your garden</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Featured listings</h2>
          </div>
          <span className="hidden text-sm text-gray-500 sm:block">{listings.length} community listings</span>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {listings.map((listing) => (
            <article key={listing.title} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-56">
                <img src={listing.image} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-green-800 shadow">
                  {listing.label}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{listing.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">Sold by {listing.seller}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-800">
                    <Star className="h-4 w-4 fill-current" aria-hidden="true" />{listing.rating}
                  </span>
                </div>
                <p className="mt-4 leading-6 text-gray-600">{listing.description}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                  <div>
                    <span className="text-2xl font-bold text-green-800">{listing.price}</span>
                    <span className="ml-2 text-sm text-gray-500">/ {listing.quantity}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-green-700" />{listing.location}
                  </span>
                </div>
                <button
                  type="button"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                >
                  Ask about this listing
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-green-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <PackageCheck className="mt-1 h-6 w-6 shrink-0 text-lime-300" />
            <div>
              <h2 className="font-bold">Have extra garden materials?</h2>
              <p className="mt-1 text-sm leading-6 text-green-100/80">Share them with a neighbor and help keep useful resources in circulation.</p>
            </div>
          </div>
          <span className="shrink-0 text-sm font-semibold text-lime-200">Community-powered gardening</span>
        </div>
      </section>
    </div>
  );
}

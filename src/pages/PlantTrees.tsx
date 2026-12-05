import { CalendarDays, MapPin, Sprout, TreePine, Users } from 'lucide-react';

const events = [
  {
    title: 'City Park Reforestation',
    date: 'April 10, 2027',
    location: 'Central Park',
    participants: 24,
    description: 'Help restore the park canopy and make a welcoming green space for the whole neighborhood.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000',
    category: 'Tree planting',
  },
  {
    title: 'Community Garden Project',
    date: 'April 24, 2027',
    location: 'Riverside Gardens',
    participants: 15,
    description: 'Prepare a shared garden for the season, plant young trees, and meet other local growers.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1000',
    category: 'Garden day',
  },
];

export default function PlantTrees() {
  return (
    <div className="bg-gray-50">
      <section className="bg-gradient-to-br from-green-800 via-green-700 to-lime-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium text-green-50">
              <Sprout className="h-4 w-4" aria-hidden="true" />
              Get your hands in the soil
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Plant Trees</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-green-50/90">
              Join neighbors who are creating greener streets, healthier parks, and stronger
              communities—one planting day at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-green-50">
              <span className="inline-flex items-center gap-2"><TreePine className="h-5 w-5" /> Local planting days</span>
              <span className="inline-flex items-center gap-2"><Users className="h-5 w-5" /> All experience levels welcome</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Make a difference nearby</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Featured community events</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-gray-600">
            Bring comfortable shoes, a reusable water bottle, and a little enthusiasm. Tools and guidance
            are provided by event hosts.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {events.map((event) => (
            <article key={event.title} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-56 sm:h-64">
                <img src={event.image} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-green-800 shadow">
                  {event.category}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                <p className="mt-2 leading-6 text-gray-600">{event.description}</p>
                <div className="mt-5 grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
                  <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-green-700" />{event.date}</span>
                  <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-green-700" />{event.location}</span>
                  <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-green-700" />{event.participants} neighbors interested</span>
                </div>
                <button
                  type="button"
                  className="mt-6 w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                >
                  Join this event
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-green-100 bg-green-100/70 p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-green-950">Have a place that needs more trees?</h2>
            <p className="mt-1 text-sm leading-6 text-green-900/80">Bring your neighbors together and start planning a local planting day.</p>
          </div>
          <p className="mt-4 text-sm font-semibold text-green-800 sm:mt-0">Every greener block starts with a first step.</p>
        </div>
      </section>
    </div>
  );
}

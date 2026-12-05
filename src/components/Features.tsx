import { Users, Leaf, Recycle } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Users className="h-6 w-6 text-green-600" />,
      title: 'Community Driven',
      description: 'Meet local growers, share practical advice, and celebrate the progress you make together.'
    },
    {
      icon: <Leaf className="h-6 w-6 text-green-600" />,
      title: 'Tree Planting Events',
      description: 'Discover community planting days and help restore green spaces in your neighborhood.'
    },
    {
      icon: <Recycle className="h-6 w-6 text-green-600" />,
      title: 'Durst Exchange',
      description: 'Give useful garden materials a second life by sharing compost and supplies locally.'
    }
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Better things grow together</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">Make a difference, your way</h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Whether you have a free afternoon or extra garden supplies, there is a simple way to help.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-xl border border-green-100 bg-green-50/70 p-7 transition hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex rounded-lg bg-white p-3 shadow-sm">{feature.icon}</div>
              <h3 className="mt-5 text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-base leading-6 text-gray-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
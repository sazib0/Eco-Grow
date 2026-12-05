import { TreePine, Sprout } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-lime-50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-4 py-2 text-sm font-medium text-green-800 shadow-sm">
            <Sprout className="h-4 w-4" aria-hidden="true" />
            A community for a greener tomorrow
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">Grow a Greener Future</span>
            <span className="block text-green-600">Together</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Join our community of environmental enthusiasts in planting trees and sharing sustainable resources.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate('plant-trees')}
              className="inline-flex items-center justify-center rounded-md bg-green-700 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-green-800"
            >
              <TreePine className="h-5 w-5 mr-2" />
              Find a planting event
            </button>
            <button
              onClick={() => onNavigate('marketplace')}
              className="inline-flex items-center justify-center rounded-md border border-green-200 bg-white px-6 py-3 text-base font-semibold text-green-800 transition hover:bg-green-50"
            >
              <Sprout className="h-5 w-5 mr-2" />
              Explore the marketplace
            </button>
          </div>
          <div className="mx-auto mt-14 grid max-w-xl grid-cols-3 divide-x divide-green-200">
            <div className="px-3">
              <p className="text-2xl font-bold text-green-800">13</p>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">community locations</p>
            </div>
            <div className="px-3">
              <p className="text-2xl font-bold text-green-800">4</p>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">featured growers</p>
            </div>
            <div className="px-3">
              <p className="text-2xl font-bold text-green-800">1</p>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">shared planet</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
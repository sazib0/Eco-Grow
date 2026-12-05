import { useState } from 'react';
import Header from './components/Header';
import TopContributors from './components/TopContributors';
import PlantingMap from './components/PlantingMap';
import Hero from './components/Hero';
import Features from './components/Features';
import PlantTrees from './pages/PlantTrees';
import DurstMarketplace from './pages/DurstMarketplace';
import Community from './pages/Community';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'plant-trees':
        return <PlantTrees />;
      case 'marketplace':
        return <DurstMarketplace />;
      case 'community':
        return <Community />;
      default:
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <PlantingMap />
            <TopContributors />
            <Features />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <footer className="bg-green-950 text-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xl font-bold">EcoGrow</p>
              <p className="mt-3 max-w-sm text-sm leading-6 text-green-100/80">
                Small local actions can grow into a healthier future. Plant trees, share resources,
                and make a difference together.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-green-200">Explore</h2>
              <div className="mt-4 flex flex-col items-start gap-3 text-sm">
                <button onClick={() => setCurrentPage('plant-trees')} className="hover:text-white">Planting events</button>
                <button onClick={() => setCurrentPage('marketplace')} className="hover:text-white">Durst marketplace</button>
                <button onClick={() => setCurrentPage('community')} className="hover:text-white">Community</button>
              </div>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-green-200">Get involved</h2>
              <p className="mt-4 text-sm leading-6 text-green-100/80">
                Find a nearby event, meet other growers, or pass useful garden materials on to someone
                who needs them.
              </p>
              <button
                onClick={() => setCurrentPage('plant-trees')}
                className="mt-4 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-500"
              >
                Find an event
              </button>
            </div>
          </div>
          <div className="mt-10 border-t border-green-800 pt-6 text-center text-sm text-green-100/70">
            <p>© {new Date().getFullYear()} EcoGrow. Growing a sustainable future together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
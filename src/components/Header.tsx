import { useState } from 'react';
import { Leaf, Menu, TreePine, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { name: 'Plant Trees', path: 'plant-trees' },
    { name: 'Marketplace', path: 'marketplace' },
    { name: 'Community', path: 'community' },
  ];

  const navigate = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  const renderNavItems = () => navItems.map((item) => (
    <button
      key={item.path}
      onClick={() => navigate(item.path)}
      aria-current={currentPage === item.path ? 'page' : undefined}
      className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
        currentPage === item.path
          ? 'bg-green-100 font-semibold text-green-900'
          : 'text-green-800 hover:bg-green-100 hover:text-green-950'
      }`}
    >
      {item.path === 'plant-trees' && <Leaf className="h-4 w-4" />}
      {item.name}
    </button>
  ));

  return (
    <header className="sticky top-0 z-30 border-b border-green-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <button
            type="button"
            className="flex items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-600"
            onClick={() => navigate('home')}
            aria-label="EcoGrow home"
          >
            <TreePine className="h-8 w-8 text-green-600" aria-hidden="true" />
            <span className="ml-2 text-xl font-bold tracking-tight text-green-900">EcoGrow</span>
          </button>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {renderNavItems()}
          </nav>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-green-800 hover:bg-green-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600 md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="space-y-1 border-t border-green-100 py-3 md:hidden">
            {renderNavItems()}
          </nav>
        )}
      </div>
    </header>
  );
}
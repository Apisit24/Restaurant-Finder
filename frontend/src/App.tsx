import SearchBar from './features/restaurants/components/SearchBar';
import RestaurantList from './features/restaurants/components/RestaurantList';
import CacheIndicator from './features/restaurants/components/CacheIndicator';
import { useSearch } from './features/restaurants/hooks/useSearch';

function App() {
  const { keyword, setKeyword, results, source, isLoading, error, handleSearch } = useSearch();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex gap-5">
            {/* Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center shadow-lg shadow-brand-orange/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Restaurant Finder</h1>
                <p className="text-xs text-slate-500">Discover great places to eat nearby</p>
              </div>
            </div>

            {/* Search Bar */}
            <SearchBar
              keyword={keyword}
              onKeywordChange={setKeyword}
              onSearch={() => handleSearch()}
              isLoading={isLoading}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <CacheIndicator source={source} keyword={keyword} />
          {!isLoading && results.length > 0 && (
            <span className="text-sm text-slate-500">
              {results.length} result{results.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Restaurant Grid */}
        <RestaurantList results={results} isLoading={isLoading} error={error} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-sm text-slate-600 font-medium">
            Powered by Muart-dev.com
          </p>
          <p className="text-xs text-slate-400 mt-1">
            © 2026 Restaurant Finder. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

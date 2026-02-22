import { useSearch } from './features/restaurants/hooks/useSearch';
import SearchBar from './features/restaurants/components/SearchBar';
import RestaurantList from './features/restaurants/components/RestaurantList';
import CacheIndicator from './features/restaurants/components/CacheIndicator';

function App() {
  const {
    keyword,
    setKeyword,
    results,
    history,
    source,
    isLoading,
    error,
    handleSearch
  } = useSearch();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand-orange/10 selection:text-brand-orange">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex gap-5">
            {/* Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center shadow-lg shadow-brand-orange/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-slate-900">
                  RESTAURANT<span className="text-brand-orange">FINDER</span>
                </h1>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Enterprise Search Tool</p>
              </div>
            </div>

            {/* Search Bar */}
            <SearchBar
              keyword={keyword}
              onKeywordChange={setKeyword}
              onSearch={handleSearch}
              isLoading={isLoading}
              history={history as string[]}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-8">
          {/* Status Indicators */}
          {(source || keyword) && (
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
              <CacheIndicator source={source} keyword={keyword} />
              {results?.length > 0 && (
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {results?.length} results found
                </span>
              )}
            </div>
          )}

          {/* Results Grid */}
          <RestaurantList results={results} isLoading={isLoading} error={error} />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-400 font-medium">
            © 2026 Restaurant Finder • <span className="text-brand-orange-light font-bold">Premium Clean Tech UI</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

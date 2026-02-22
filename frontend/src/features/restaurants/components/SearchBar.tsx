import { type FormEvent } from 'react';

interface SearchBarProps {
    keyword: string;
    onKeywordChange: (keyword: string) => void;
    onSearch: () => void;
    isLoading: boolean;
}

const SearchBar = ({ keyword, onKeywordChange, onSearch, isLoading }: SearchBarProps) => {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSearch();
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <svg
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                    <input
                        id="search-input"
                        type="text"
                        value={keyword}
                        onChange={(e) => onKeywordChange(e.target.value)}
                        placeholder="Search restaurants by location..."
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors shadow-sm"
                    />
                </div>
                <button
                    id="search-button"
                    type="submit"
                    disabled={isLoading || !keyword.trim()}
                    className="px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-light disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed shadow-md shadow-brand-orange/20 active:scale-95"
                >
                    {isLoading ? (
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                    ) : (
                        'Search'
                    )}
                </button>
            </div>
        </form>
    );
};

export default SearchBar;

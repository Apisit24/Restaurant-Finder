import React, { useState, useRef, useEffect } from 'react';

interface SearchBarProps {
    keyword: string;
    onKeywordChange: (keyword: string) => void;
    onSearch: (keyword?: string) => void;
    isLoading: boolean;
    history: string[];
}

const SearchBar = ({ keyword, onKeywordChange, onSearch, isLoading, history }: SearchBarProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const containerRef = useRef<HTMLFormElement>(null);

    const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSearch();
        setIsFocused(false);
    };

    const handleSelectHistory = (selected: string) => {
        onKeywordChange(selected);
        onSearch(selected);
        setIsFocused(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef?.current && !containerRef?.current?.contains(event.target as Node)) {
                setIsFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative" ref={containerRef}>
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
                        autoComplete="off"
                        onChange={(e) => onKeywordChange(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        placeholder="Search restaurants by location..."
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors shadow-sm"
                    />

                    {/* History Dropdown */}
                    {isFocused && history?.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-xl shadow-xl z-20 overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="px-4 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Recent Searches
                            </div>
                            {history?.map((item, idx) => (
                                <button
                                    key={`${item}-${idx}`}
                                    type="button"
                                    onClick={() => handleSelectHistory(item)}
                                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-brand-orange transition-colors flex items-center gap-3 cursor-pointer"
                                >
                                    <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {item}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <button
                    id="search-button"
                    type="submit"
                    disabled={isLoading || !keyword?.trim()}
                    className="px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-light disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed shadow-md shadow-brand-orange/20 active:scale-95 whitespace-nowrap"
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

interface CacheIndicatorProps {
    source: 'cache' | 'api' | null;
    keyword: string;
}

const CacheIndicator = ({ source, keyword }: CacheIndicatorProps) => {
    if (!source) return null;

    const isCache = source === 'cache';

    return (
        <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-500">
                Results for "<span className="text-slate-900 font-semibold">{keyword}</span>"
            </span>
            <span
                id="cache-indicator"
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${isCache
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                    : 'bg-orange-50 text-brand-orange border-brand-orange/20'
                    }`}
            >
                <span className={`w-1.5 h-1.5 rounded-full ${isCache ? 'bg-emerald-500' : 'bg-brand-orange'}`} />
                {isCache ? 'Cached' : 'Live API'}
            </span>
        </div>
    );
};

export default CacheIndicator;

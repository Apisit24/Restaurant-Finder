import type { Restaurant } from '../types';
import RestaurantCard from './RestaurantCard';

interface RestaurantListProps {
    results: Restaurant[];
    isLoading: boolean;
    error: string | null;
}

const SkeletonCard = () => (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="h-48 bg-slate-100 animate-pulse" />
        <div className="p-5 space-y-3">
            <div className="h-3 bg-slate-100 rounded w-20 animate-pulse" />
            <div className="h-5 bg-slate-100 rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-slate-100 rounded w-28 animate-pulse" />
            <div className="h-4 bg-slate-100 rounded w-full animate-pulse" />
            <div className="pt-4 border-t border-slate-50">
                <div className="h-4 bg-slate-100 rounded w-32 animate-pulse" />
            </div>
        </div>
    </div>
);

const EmptyState = () => (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-5">
            <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-800">No restaurants found</h3>
        <p className="mt-2 text-sm text-slate-500 max-w-sm">
            Try searching with a different keyword or location
        </p>
    </div>
);

const ErrorState = ({ message }: { message: string }) => (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-5">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
        </div>
        <h3 className="text-lg font-bold text-red-600">Something went wrong</h3>
        <p className="mt-2 text-sm text-slate-500 max-w-sm font-medium">{message}</p>
    </div>
);

const RestaurantList = ({ results, isLoading, error }: RestaurantListProps) => {
    if (error) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <ErrorState message={error} />
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
                <>
                    {[...Array(6)]?.map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </>
            ) : results?.length > 0 ? (
                results?.map((restaurant, index) => (
                    <RestaurantCard key={`${restaurant.title}-${index}`} restaurant={restaurant} />
                ))
            ) : (
                <EmptyState />
            )}
        </div>
    );
};

export default RestaurantList;

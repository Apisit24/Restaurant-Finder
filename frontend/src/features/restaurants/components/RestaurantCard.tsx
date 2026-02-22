import type { Restaurant } from '../types';

interface RestaurantCardProps {
    restaurant: Restaurant;
}

const StarRating = ({ rating, reviews }: { rating: number; reviews: number }) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.3;

    return (
        <div className="flex items-center gap-1">
            {[...Array(5)]?.map((_, i) => (
                <svg
                    key={i}
                    className={`w-4 h-4 ${i < fullStars
                        ? 'text-brand-orange'
                        : i === fullStars && hasHalf
                            ? 'text-brand-orange/50'
                            : 'text-slate-200'
                        }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
            <span className="text-sm text-slate-900 font-medium ml-1">{rating}</span>
            <span className="text-xs text-slate-400">({reviews ?? 0})</span>
        </div>
    );
};

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
    return (
        <div className="group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:border-brand-orange-light/20 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-orange/5">
            {/* Thumbnail */}
            <div className="relative h-48 overflow-hidden bg-slate-50">
                {restaurant?.thumbnail ? (
                    <img
                        src={`http://localhost:3000/search/image?url=${encodeURIComponent(restaurant.thumbnail)}`}
                        alt={restaurant.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <svg className="w-12 h-12 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}

                {/* Price badge */}
                {restaurant?.price && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-brand-orange text-xs font-bold rounded-lg border border-slate-100/50 shadow-sm">
                        {restaurant.price}
                    </span>
                )}

                {/* Open state badge */}
                {restaurant?.open_state && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg border border-slate-100/50 shadow-sm text-brand-orange-light">
                        {restaurant.open_state}
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                {/* Type tag */}
                {restaurant?.type && (
                    <span className="text-[10px] bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        {restaurant.type}
                    </span>
                )}

                {/* Title */}
                <h3 className="mt-2.5 text-lg font-bold text-slate-900 group-hover:text-brand-orange transition-colors line-clamp-1">
                    {restaurant.title}
                </h3>

                {/* Rating */}
                {restaurant?.rating && (
                    <div className="mt-2">
                        <StarRating rating={restaurant.rating} reviews={restaurant.reviews} />
                    </div>
                )}

                {/* Address */}
                <p className="mt-3 text-sm text-slate-500 line-clamp-2 flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {restaurant.address}
                </p>

                {/* Phone & Website */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-4">
                    {restaurant?.phone && (
                        <a
                            href={`tel:${restaurant.phone}`}
                            className="text-sm font-medium text-slate-500 hover:text-brand-orange transition-colors flex items-center gap-1.5"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            {restaurant.phone}
                        </a>
                    )}
                    {restaurant?.website && (
                        <a
                            href={restaurant.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-brand-orange hover:text-brand-orange-light transition-colors flex items-center gap-1.5"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            Website
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RestaurantCard;

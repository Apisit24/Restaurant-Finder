export interface Restaurant {
    title: string;
    rating: number;
    reviews: number;
    address: string;
    phone: string | null;
    website: string | null;
    type: string;
    thumbnail: string;
    gps_coordinates: {
        latitude: number;
        longitude: number;
    };
    place_id: string;
    open_state: string | null;
    price: string | null;
}

export interface SearchResponse {
    source: 'cache' | 'api';
    keyword: string;
    data: {
        results: Restaurant[];
    };
}

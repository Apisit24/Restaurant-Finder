import axios from 'axios';
import type { SearchResponse } from '../types';

const api = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 10000,
});

export const searchRestaurants = async (keyword: string): Promise<SearchResponse> => {
    const { data } = await api.get<SearchResponse>('/search', {
        params: { keyword },
    });
    return data;
};

export const getSearchHistory = async (): Promise<string[]> => {
    const { data } = await api.get<string[]>('/search/history');
    return data;
};

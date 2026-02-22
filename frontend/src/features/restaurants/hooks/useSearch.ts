import { useState, useEffect } from 'react';
import type { Restaurant } from '../types';
import { searchRestaurants, getSearchHistory } from '../services/searchService';

export const useSearch = () => {
    const [keyword, setKeyword] = useState('Bang Sue');
    const [results, setResults] = useState<Restaurant[]>([]);
    const [history, setHistory] = useState<string[]>([]);
    const [source, setSource] = useState<'cache' | 'api' | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadHistory = async () => {
        try {
            const data = await getSearchHistory();
            setHistory(data);
        } catch (err) {
            console.error('Failed to load search history:', err);
        }
    };

    const handleSearch = async (searchKeyword?: string) => {
        const query = searchKeyword ?? keyword;
        if (!query.trim()) return;

        setIsLoading(true);
        setError(null);
        try {
            const data = await searchRestaurants(query);
            setResults(data.data.results);
            setSource(data.source);
            if (searchKeyword) setKeyword(searchKeyword);
            // Refresh history after search
            loadHistory();
        } catch (err) {
            setError('Failed to fetch restaurants. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        handleSearch();
        loadHistory();
    }, []);

    return {
        keyword,
        setKeyword,
        results,
        history,
        source,
        isLoading,
        error,
        handleSearch,
    };
};

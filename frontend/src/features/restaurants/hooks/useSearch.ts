import { useState, useEffect, useCallback } from 'react';
import type { Restaurant } from '../types';
import { searchRestaurants } from '../services/searchService';

interface UseSearchReturn {
    keyword: string;
    setKeyword: (keyword: string) => void;
    results: Restaurant[];
    source: 'cache' | 'api' | null;
    isLoading: boolean;
    error: string | null;
    handleSearch: (searchKeyword?: string) => void;
}

const DEFAULT_KEYWORD = 'Bang Sue';

export const useSearch = (): UseSearchReturn => {
    const [keyword, setKeyword] = useState(DEFAULT_KEYWORD);
    const [results, setResults] = useState<Restaurant[]>([]);
    const [source, setSource] = useState<'cache' | 'api' | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = useCallback(async (searchKeyword?: string) => {
        const query = searchKeyword ?? keyword;
        if (!query.trim()) return;

        setIsLoading(true);
        setError(null);

        try {
            const response = await searchRestaurants(query);
            setResults(response.data.results);
            setSource(response.source);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to search restaurants';
            setError(message);
            setResults([]);
            setSource(null);
        } finally {
            setIsLoading(false);
        }
    }, [keyword]);

    useEffect(() => {
        handleSearch(DEFAULT_KEYWORD);
    }, []);

    return {
        keyword,
        setKeyword,
        results,
        source,
        isLoading,
        error,
        handleSearch,
    };
};

import sql from "../config/database";

export interface SearchCache {
    id: number;
    keyword: string;
    response_data: object;
    created_at: Date;
    updated_at: Date;
}

const CACHE_TTL_MINUTES = 60;

export const findByKeyword = async (keyword: string): Promise<SearchCache | null> => {
    const normalizedKeyword = keyword.toLowerCase().trim();

    const result = await sql/* sql */`
        SELECT * FROM search_caches
        WHERE keyword = ${normalizedKeyword}
          AND updated_at > NOW() - MAKE_INTERVAL(mins => ${CACHE_TTL_MINUTES})
        LIMIT 1
    `;

    return result.length > 0 ? (result[0] as SearchCache) : null;
};

export const upsert = async (keyword: string, responseData: object): Promise<void> => {
    const normalizedKeyword = keyword.toLowerCase().trim();

    await sql/* sql */`
        INSERT INTO search_caches (keyword, response_data, created_at, updated_at)
        VALUES (${normalizedKeyword}, ${responseData as any}, NOW(), NOW())
        ON CONFLICT (keyword)
        DO UPDATE SET
            response_data = ${responseData as any},
            updated_at = NOW()
    `;
};
export const findAll = async (): Promise<string[]> => {
    const result = await sql/* sql */`
        SELECT keyword FROM search_caches
        ORDER BY updated_at DESC
        LIMIT 5
    `;

    return result.map((r: any) => r.keyword);
};

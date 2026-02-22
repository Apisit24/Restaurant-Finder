import { Request, Response } from "express";
import { findByKeyword, upsert } from "../models/searchModel";
import axios from "axios";

export const search = async (req: Request, res: Response): Promise<void> => {
    try {
        const keyword = (req.query.keyword as string) || "Bang Sue";

        const cached = await findByKeyword(keyword);
        if (cached) {
            res.json({
                source: "cache",
                keyword,
                data: cached.response_data,
            });
            return;
        }

        const apiData = await fetchFromSerpAPI(keyword);

        await upsert(keyword, apiData);

        res.json({
            source: "api",
            keyword,
            data: apiData,
        });
    } catch (error) {
        console.error("Search error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const fetchFromSerpAPI = async (keyword: string): Promise<object> => {
    const apiKey = process.env.SERPAPI_KEY;

    const response = await axios.get("https://serpapi.com/search.json", {
        params: {
            engine: "google_maps",
            type: "search",
            q: `restaurants in ${keyword}`,
            hl: "th",
            api_key: apiKey,
        },
    });

    const results = response.data.local_results || [];

    return {
        results: results.map((item: any) => ({
            title: item.title,
            rating: item.rating,
            reviews: item.reviews,
            address: item.address,
            phone: item.phone || null,
            website: item.website || null,
            type: item.type,
            thumbnail: item.thumbnail,
            gps_coordinates: item.gps_coordinates,
            open_state: item.open_state || null,
            price: item.price || null,
        })),
    };
};

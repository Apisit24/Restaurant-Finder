import { Request, Response } from "express";
import { findByKeyword, upsert, findAll } from "../models/searchModel";
import axios from "axios";

export const search = async (req: Request, res: Response): Promise<void> => {
    try {
        const keyword = (req.query.keyword as string) || "Bang Sue";

        const cached = await findByKeyword(keyword);
        if (cached) {
            let responseData = typeof cached.response_data === 'string'
                ? JSON.parse(cached.response_data)
                : cached.response_data;

            if (responseData && Array.isArray(responseData.results)) {
                responseData.results = responseData.results.map((r: any) => ({
                    ...r,
                    thumbnail: getHighResThumbnail(r.thumbnail)
                }));
            }

            res.json({
                source: "cache",
                keyword,
                data: responseData,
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

export const searchHistory = async (_req: Request, res: Response): Promise<void> => {
    try {
        const history = await findAll();
        res.json(history);
    } catch (error) {
        console.error("Search history error:", error);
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
            thumbnail: getHighResThumbnail(item.thumbnail),
            gps_coordinates: item.gps_coordinates,
            open_state: item.open_state || null,
            price: item.price || null,
        })),
    };
};

const getHighResThumbnail = (url: string | null): string | null => {
    if (!url) return null;

    const resParamPattern = /=(w\d+-h\d+|s\d+)(-[a-z0-9-]+)*$/i;

    if (resParamPattern.test(url)) {
        return url.replace(resParamPattern, "=s800");
    }

    return url;
};

export const proxyImage = async (req: Request, res: Response): Promise<void> => {
    try {
        const imageUrl = req.query.url as string;
        if (!imageUrl) {
            res.status(400).send("Image URL is required");
            return;
        }

        const response = await axios({
            method: "get",
            url: imageUrl,
            responseType: "stream",
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
                "Referer": "https://www.google.com/"
            }
        });

        res.setHeader("Content-Type", response.headers["content-type"]);
        response.data.pipe(res);
    } catch (error) {
        console.error("Image proxy error:", error);
        res.status(500).send("Error fetching image");
    }
};

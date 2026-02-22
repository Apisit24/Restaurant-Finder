import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const corsMiddleware = cors({
    origin: process.env.CORS_ORIGINS?.split(",") || ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
});

export default corsMiddleware;
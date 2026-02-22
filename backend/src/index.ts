import express from "express";
import dotenv from "dotenv";
import searchRoute from "./routes/searchRoute";
import corsMiddleware from "./middleware/cors";
import { testConnection } from "./config/database";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

testConnection();

app.use(corsMiddleware);
app.use(express.json());

app.use("/search", searchRoute);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
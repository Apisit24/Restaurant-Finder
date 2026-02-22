import express from "express";
import dotenv from "dotenv";
import searchRoute from "./routes/searchRoute";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/search", searchRoute);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
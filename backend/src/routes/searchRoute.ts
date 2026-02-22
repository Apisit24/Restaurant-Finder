import { Router } from "express";
import { search, proxyImage, searchHistory } from "../controllers/searchController";

const searchRoute: Router = Router();

searchRoute.get("/", search);
searchRoute.get("/history", searchHistory);
searchRoute.get("/image", proxyImage);

export default searchRoute;

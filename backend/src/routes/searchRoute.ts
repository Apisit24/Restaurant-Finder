import { Router } from "express";
import { search, proxyImage } from "../controllers/searchController";

const searchRoute: Router = Router();

searchRoute.get("/", search);
searchRoute.get("/image", proxyImage);

export default searchRoute;

import { Router } from "express";
import { StatsController } from "../controllers/stats.controller.js";

const router = Router();
const statsController = new StatsController();

export default router
    .get('/book_author', statsController.bookCountByAuthor)
    .get('/top_genres', statsController.topGenres)
    .get('/top_salary_authors', statsController.topEarningAuthors)
    .get('/avg_price_genre', statsController.avgPriceByGenre);
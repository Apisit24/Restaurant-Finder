import { Router, Request, Response } from "express";

const router: Router = Router();

router.get("/search", (req: Request, res: Response) => {
    res.send("Search");
});

export default router;

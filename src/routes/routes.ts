import { Router, type Request, type Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  return res.json({ message: "Hello from Docker!!" });
});

router.get("/health", (req: Request, res: Response) => {
  return res.status(200).json({ message: "Everything is good" });
});
export default router;

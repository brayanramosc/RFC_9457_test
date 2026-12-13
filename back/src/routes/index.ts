import { Router } from "express";
import orderRoutes from "./order.routes.ts";

const router = Router();

router.use("/orders", orderRoutes);

export default router;

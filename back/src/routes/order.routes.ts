import { Router } from "express";
import { OrderController } from "../controllers/order.controller.ts";

const router = Router();
const orderController = new OrderController();

router.post("/", orderController.payOrder);

export default router;

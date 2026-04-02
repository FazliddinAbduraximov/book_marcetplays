import { Router } from "express";
import { OrderController } from "../controllers/order.controller.js";

const router = Router()

const orderController=new OrderController();

export default router
    .post('/', orderController.createOrder)
    .get('/', orderController.getOrder)
    .get('/:id', orderController.getOrderById)
    .put('/:id', orderController.updateOrder)
    .delete('/:id', orderController.deleteOrder);
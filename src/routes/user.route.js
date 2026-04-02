import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";

const router = Router()

const userController=new UserController();

export default router
    .post('/', userController.createUser)
    .get('/', userController.getUsers)
    .get('/:id', userController.getUserById)
    .put('/:id', userController.updateUser)
    .delete('/:id', userController.deleteUser);
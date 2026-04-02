import { Router } from "express";
import { AuthorController } from "../controllers/author.controller.js";

const router = Router()

const authorController=new AuthorController();

export default router
    .post('/', authorController.createAuthor)
    .get('/', authorController.getAuthor)
    .get('/:id', authorController.getAuthorById)
    .put('/:id', authorController.updateAuthor)
    .delete('/:id', authorController.deleteAuthor);
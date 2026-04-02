import { Router } from "express";
import { BookController } from "../controllers/book.controller.js";

const router = Router()

const bookController=new BookController();

export default router
    .post('/', bookController.createBook)
    .get('/', bookController.getBook)
    .get('/:id', bookController.getBookById)
    .put('/:id', bookController.updateBook)
    .delete('/:id', bookController.deleteBook);
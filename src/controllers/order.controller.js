import orderModel from "../model/order.model.js";
import userModel from "../model/user.model.js";
import bookModel from "../model/book.model.js";
import { isValidObjectId } from "mongoose";

export class OrderController {
    async createOrder(req, res) {
        try {
            const { user_id, book_id, quantity } = req.body;
            if (!isValidObjectId(user_id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid user objectId",
                });
            }

            if (!isValidObjectId(book_id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid book objectId",
                });
            }

            const user = await userModel.findById(user_id);
            if (!user) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "User not found",
                });
            }

            const book = await bookModel.findById(book_id);
            if (!book) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Book not found",
                });
            }

            if(+book.stock<+quantity){
                return res.status(400).json({
                    statusCode: 400,
                    message: "Sotuvda bor bolgan kitob sonidan zakaz son ortib ketdi",
                });
            }

            const total_price = book.price * quantity;
            const order = await orderModel.create({ ...req.body, total_price });

            return res.status(201).json({
                statusCode: 201,
                message: "Success",
                data: order,
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error",
            });
        }
    }

    async getOrder(req, res) {
        try {
            const { page = 1, limit = 10, user_id } = req.query;

            const filter = {};
            if (user_id) {
                if (!isValidObjectId(user_id)) {
                    return res.status(400).json({
                        statusCode: 400,
                        message: "Invalid objectId",
                    });
                }
                filter.user_id = user_id;
            }

            const skip = (page - 1) * limit;
            const [orders, total] = await Promise.all([
                orderModel.find(filter)
                    .populate("user_id")
                    .populate("book_id")
                    .skip(skip)
                    .limit(Number(limit)),
                orderModel.countDocuments(filter),
            ]);

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: orders,
                meta: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Interna server error",
            });
        }
    }

    async getOrderById(req, res) {
        try {
            const { id } = req.params;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid objectId",
                });
            }

            const order = await orderModel.findById(id)
                .populate("user_id")
                .populate("book_id");

            if (!order) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Order not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: order,
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error",
            });
        }
    }

    async updateOrder(req, res) {
        try {
            const { id } = req.params;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid objectId",
                });
            }

            // Agar book_id yoki quantity yangilanayotgan bo'lsa, total_price qayta hisoblanadi
            if (req.body.book_id || req.body.quantity) {
                const existingOrder = await orderModel.findById(id);
                if (!existingOrder) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: "Order not found",
                    });
                }

                const bookId = req.body.book_id || existingOrder.book_id;
                const quantity = req.body.quantity || existingOrder.quantity;

                const book = await bookModel.findById(bookId);
                if (!book) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: "Book not found",
                    });
                }

                req.body.total_price = book.price * quantity;
            }

            const order = await orderModel.findByIdAndUpdate(id, req.body, {
                new: true,
                runValidators: true,
            });

            if (!order) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Order not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: order,
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error",
            });
        }
    }

    async deleteOrder(req, res) {
        try {
            const { id } = req.params;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid objectId",
                });
            }

            const order = await orderModel.findByIdAndDelete(id);
            if (!order) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Order not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: {},
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error",
            });
        }
    }
}
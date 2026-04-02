import userModel from "../model/user.model.js";
import { isValidObjectId } from "mongoose";

export class UserController {

    async createUser(req, res) {
        try {
            const user = await userModel.create(req.body);

            return res.status(201).json({
                message: "user created",
                data: user
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getUsers(req, res) {
        try {
            const { page = 1, limit = 5 } = req.query;

            const skip = (page - 1) * Number(limit);

            const [users, total] = await Promise.all([
                userModel.find()
                    .skip(skip)
                    .limit(Number(limit)),
                userModel.countDocuments(),
            ]);

            return res.json({
                message: "all users",
                data: users,
                meta: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getUserById(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const user = await userModel.findById(req.params.id);

            if (!user) {
                return res.status(404).json({
                    message: "user not found"
                });
            }

            return res.json({
                message: "user found",
                data: user
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async updateUser(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const user = await userModel.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

            if (!user) {
                return res.status(404).json({
                    message: "user not found"
                });
            }

            return res.json({
                message: "user updated",
                data: user
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async deleteUser(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const user = await userModel.findByIdAndDelete(req.params.id);

            if (!user) {
                return res.status(404).json({
                    message: "user not found"
                });
            }

            return res.json({
                message: "user deleted"
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }
}
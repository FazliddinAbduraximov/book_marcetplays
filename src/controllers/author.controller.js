import authorModel from "../model/author.model.js";
import { isValidObjectId } from "mongoose";

export class AuthorController {

    async createAuthor(req, res) {
        try {
            const author = await authorModel.create(req.body);

            return res.status(201).json({
                message: "Success",
                data: author
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getAuthor(req, res) {
        try {
            const {page=1,limit=5}=req.query;
            const skip=(page-1)*Number(limit);

            const [authors, total] = await Promise.all([
                await authorModel.find().skip(skip).limit(Number(limit)),
                await authorModel.countDocuments()
            ])

            return res.json({
                message: "Success",
                data: authors,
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

    async getAuthorById(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const author = await authorModel.findById(req.params.id);

            if (!author) {
                return res.status(404).json({
                    message: "author not found"
                });
            }

            return res.json({
                message: "Success",
                data: author
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async updateAuthor(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const author = await authorModel.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }           // ✅ returnDocument → new: true
            );

            if (!author) {
                return res.status(404).json({
                    message: "author not found"
                });
            }

            return res.json({
                message: "Success",
                data: author
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async deleteAuthor(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const author = await authorModel.findByIdAndDelete(req.params.id);

            if (!author) {
                return res.status(404).json({
                    message: "author not found"
                });
            }

            return res.json({
                message: "Success",
                data: {}
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }
}
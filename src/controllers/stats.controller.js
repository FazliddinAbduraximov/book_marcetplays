import authorModel from "../model/author.model.js";
import bookModel from "../model/book.model.js";
import orderModel from "../model/order.model.js";

export class StatsController {

    // 1. Har bir yozuvchining nechta kitobi borligini chiqaring
    async bookCountByAuthor(req, res) {
        try {
            const data = await bookModel.aggregate([
                {
                    $lookup: {
                        from: "authors",
                        localField: "author_id",
                        foreignField: "_id",
                        as: "author"
                    }
                },
                { $unwind: "$author" },
                {
                    $group: {
                        _id: "$author._id",
                        authorName: { $first: "$author.name" },
                        bookCount: { $sum: 1 }
                    }
                }
            ]);

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error"
            });
        }
    }

    // 2. Eng ko'p sotilgan janrlar
    async topGenres(req, res) {
        try {
            const data = await orderModel.aggregate([
                // 1. Book ma'lumotlarini olish
                {
                    $lookup: {
                        from: "books",
                        localField: "book_id",
                        foreignField: "_id",
                        as: "book"
                    }
                },
                { $unwind: "$book" },
                // 2. Janr bo'yicha guruhlash
                {
                    $group: {
                        _id: "$book.genre",
                        totalSold: { $sum: "$quantity" } // orderdan quantity
                    }
                },
                { $sort: { totalSold: -1 } },
                { $limit: 5 }
            ]);

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error"
            });
        }
    }

    // 3. Eng ko'p pul ishlagan yozuvchilar
    async topEarningAuthors(req, res) {
    try {
        const data = await orderModel.aggregate([
            // 1. Book ma'lumotlarini olish
            {
                $lookup: {
                    from: "books",
                    localField: "book_id",
                    foreignField: "_id",
                    as: "book"
                }
            },
            { $unwind: "$book" },
            // 2. Author ma'lumotlarini olish
            {
                $lookup: {
                    from: "authors",
                    localField: "book.author_id",
                    foreignField: "_id",
                    as: "author"
                }
            },
            { $unwind: "$author" },
            // 3. Author bo'yicha guruhlash
            {
                $group: {
                    _id: "$author._id",
                    authorName: { $first: "$author.name" },
                    totalEarned: { $sum: "$total_price" } // orderdan total_price
                }
            },
            {
                $project: {
                    _id: 1,
                    authorName: 1,
                    totalEarned: 1
                }
            },
            { $sort: { totalEarned: -1 } }
        ]);

        return res.status(200).json({
            statusCode: 200,
            message: "Success",
            data
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        });
    }
}

    // 4. O'rtacha kitob narxi janr bo'yicha
    async avgPriceByGenre(req, res) {
        try {
            const data = await bookModel.aggregate([
                {
                    $group: {
                        _id: "$genre",
                        avgPrice: { $avg: "$price" }
                    }
                }
            ]);

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error"
            });
        }
    }
}
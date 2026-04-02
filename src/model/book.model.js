import { Schema, model } from "mongoose";


const bookSchema = new Schema({
    title: { type: String, required: true, minlength: 2, maxlength: 100, trim: true, index: true, lowercase: true, match: /^[a-z0-9\s]+$/ },
    author_id: { type: Schema.Types.ObjectId, ref: "Author", required: true },
    genre: { type: String, trim: true },
    // price: { type: Schema.Types.Decimal128, required: true },  // bu yol bilan priceni yozsa boladi faqat hisob kitob qilish muammo boladi
    price: { type: Number, required: true, min: 0 },
    sold: { type: Number, default: 0, min: 0 },
    stock: { type: Number, default: 0, min: 0 }
}, { timestamps: true, versionKey:false});

const bookModel = model('Book', bookSchema);

export default bookModel;
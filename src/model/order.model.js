import { Schema, model, now } from "mongoose";

const orderSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    book_id: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
    quantity: { type: Number, required: true, min: 1 },
    total_price: { type: Number },
    date: { type: Date, default: Date.now }
}, { timestamps: true, versionKey: false })

const orderModel = model('Order', orderSchema);

export default orderModel;
import { Schema, model } from "mongoose";

const authorSchema = new Schema({
    name: { type: String, required: true, minlength: 2, maxlength: 50, trim: true, index: true, lowercase: true, match: /^[a-z\s]+$/ },
    country:{type:String, trim:true},
    age: { type: Number, min: 0, max: 150 }
}, { timestamps: true, versionKey: false })

const authorModel=model('Author', authorSchema);

export default authorModel;
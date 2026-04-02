import { Schema, model } from "mongoose";


const userSchema=new Schema({
    name:{type:String, required:true, minlength:2, maxlength:50, trim:true},
    location:{type:String, trim:true}
},{timestamps:true, versionKey:false})


const userModel=model('User',userSchema);

export default userModel;
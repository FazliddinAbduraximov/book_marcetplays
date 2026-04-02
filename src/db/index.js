import { connect } from "mongoose";
import { config } from "dotenv";
config();

export async function connectDB(){
    try {
        await connect(process.env.MONGO_URI);
        console.log('Database mofaqiyatli ulandi');
    } catch (error) {
        console.log('Databasega ulanishda xato yuz berdi',error);
        process.exit(1);
    }
}
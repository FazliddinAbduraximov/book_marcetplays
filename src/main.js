import express from "express";
import { config } from "dotenv";
import { connectDB } from "./db/index.js";
import userRoute from "./routes/user.route.js";
import authorRoute from "./routes/author.route.js";
import bookRoute from "./routes/book.route.js";
import orderRoute from "./routes/order.route.js";
import statsRoute from './routes/stat.route.js'

config();

const app=express();

app.use(express.json())
await connectDB();

app.use('/user',userRoute)
app.use('/author',authorRoute)
app.use('/book',bookRoute)
app.use('/order',orderRoute)
app.use('/stat', statsRoute)
app.use((req,res)=>{
    return res.status(404).json({
        statusCode:404,
        message:'Page not found'
    })
})



const PORT=Number(process.env.PORT);
app.listen(PORT, ()=>console.log('Server running PORT=',PORT));
import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/ConnectDB.js';
import studentRouter  from './routers/studentRoutes.js';
import userAuth from './middleware/userJwtAuth.js';
import userRouter from './routers/userRoutes.js';
import path from 'path';
import rateLimit from 'express-rate-limit';


dotenv.config();
// DB Connection
connectDB();
const limiter = rateLimit({
    windowMs: 1000 * 60,
    max: 4,
    message: "to many reqs from this IP, please try again later."
})

const app = express();

// Middleware

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use('./uploads',express.static(path.join(import.meta.dirname,'uploads')));

app.use(limiter);
app.use('/auth/users',userRouter);
app.use(userAuth);
app.use('/auth/students',studentRouter);


app.listen(process.env.PORT,()=>{
    console.log('server started at  4004');
    
})
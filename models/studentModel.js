import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config();

const studentSchema= new mongoose.Schema({
    _id:{
        type:Number,
        require:true,
        unique:true
    },
    student_name:{
        type:String,
        require:true
    },
    student_age:{
        type:Number,
        require:true
    },
    student_email:{
        type:String,
        require:true,
        unique:true
    },
    student_phone:{
        type:String,
        require:true
    },
    student_gender:{
        type:String,
        enum:['Male','Female','Others'],
        require:true
    },
    student_photo:{
        type:String
    }
})


 const StudentModel =  mongoose.model(process.env.MONGODB_COLLECTION,studentSchema)

export default StudentModel;
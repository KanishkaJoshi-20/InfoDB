import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    userName: { 
        type: String, 
        required: true, 
        unique: true 
    },
    userEmail: { 
        type: String, 
        required: true, 
        unique: true 
    },
    userPassword: { 
        type: String, 
        required: true
     },
});

let userModel = mongoose.model("jwtAuth", userSchema);
export default userModel;
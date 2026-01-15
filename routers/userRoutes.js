import express from 'express';
import dotenv from 'dotenv';
import userModel from '../models/userModels.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
dotenv.config();

const router= express.Router();

//Register Api

router.post('/register', async (req, res) => {
    try {
        const { userName, userEmail, userPassword } = req.body;
 
        let existData = await userModel.findOne({ $or: [{ userName }, { userEmail }] });
        if(existData) return res.status(404).json({message: 'userName and userEmail already exist.'});
 
           
       let newPassword = await bcrypt.hash(userPassword, 10);
       let data = new userModel({userName, userEmail, userPassword : newPassword});
       let result = await data.save();
 
       res.json(result);
 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
 

//Login Api

router.post('/login', async (req, res) => {
    try {
        const { userName, userPassword } = req.body;

        const user = await userModel.findOne({ userName });
        if (!user) return res.status(404).json({ message: 'User Not Found' });

        const isMatch = await bcrypt.compare(userPassword, user.userPassword);
        if (!isMatch) return res.status(401).json({ message: 'Password Not Match' });

        const jwtToken = jwt.sign(
            { userId: user._id, userName: user.userName },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '1h' }
        );

        res.json({ jwtToken });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



//LogOut Api

router.post('/logout',async(req,res)=>{

});

export default router;
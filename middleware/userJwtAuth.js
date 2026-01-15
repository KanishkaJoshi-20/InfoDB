import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
    try {
        const bearerHeader = req.headers['authorization'];

        if (!bearerHeader) {
            return res.status(401).json({ message: "token not set" });
        }

        const token = bearerHeader.split(' ')[1]; // Bearer TOKEN

        const user = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.user = user; // decoded data
        next();

    } catch (error) {
        console.log("JWT ERROR:", error.message);
        res.status(403).json({ message: 'invalid or expired token' });
    }
};

export default userAuth;

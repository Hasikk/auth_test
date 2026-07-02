import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import User from "../models/user.model.js";


class AuthMiddleware {
    static async authmiddleware(req, res, next) {
        try {   
            const token = req.headers.authorization.split(" ")[1];  //chenq haskanum
            if (!token) {
                return res.status(401).json({ message: "No token provided" });
            }   
            const decoded = jwt.verify(token, process.env.JWT_SECRET); //chenq haskanum
            const user = await User.findOne({ email: decoded.email });          
            if (!user) {
                return res.status(401).json({ message: "User not found" });
            }   
            req.user = user;
            next();
        } catch (error) {
            res.status(401).json({ message: "Unauthorized" });
            next(error);
        }   
    }
}   
export default AuthMiddleware;
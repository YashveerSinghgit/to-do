import { asyncHandler } from '../utils/async.js';
import jwt from 'jsonwebtoken';
import ErrorResponse from '../utils/error.js';
import User from '../models/user.js';

export const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.token) {
        token = req.cookies.token;
    }
    if (!token) {
        return next(new ErrorResponse('NNNot authorized to access this route', 401));
    }

    try {
        const decoded = jwt.verify(token, "process.env.JWT_SECRET");
        const user = await User.findById(decoded.id);
        req.userId = user._id;
        console.log("req.userId : ", user._id);
        next();
    } catch (error) {
        return next(new ErrorResponse('Not authorized to access this route', 401));
    }
    
})
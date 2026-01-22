import User from '../models/user.js';
import ErrorHandler from '../utils/error.js';
import { asyncHandler } from '../utils/async.js';

export const registerUser = asyncHandler(async (req, res, next) => {
    const { username, email, password } = req.body;
    const user = await User.create({ username, email, password });
    res.status(201).json({
        success: true,
        data: user,
    });
});

export const loginUser = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return next(new ErrorHandler('User not found', 404));
    }
    const isPasswordCorrect = await user.checkPassword(password);
    if (!isPasswordCorrect) {
        return next(new ErrorHandler('Invalid password', 401));
    }
    const token = user.getJWTToken();
    res.status(200).cookie('token', token, {httpOnly: true}).json({ success: true, token })
});

export const photoUpload = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.userId);
    if (!user) {
        return next(new ErrorHandler('User not found', 404));
    }
    
    // Check if files were uploaded
    if (!req.files || !req.files.photo) {
        return next(new ErrorHandler('Please upload a photo', 400));
    }
    
    const file = req.files.photo;  // Use req.files.photo (plural and field name)
    console.log("file : ", file);
    
    file.mv(`./public/uploads/${file.name}`, async (err) => {  // Also fixed path
        if (err) {
            console.error(err);
            return next(new ErrorHandler('Cannot Upload photo', 500));  // Fixed ErrorHandler
        }
        const updatedUser = await User.findByIdAndUpdate(
            req.userId, 
            { photo: `/uploads/${file.name}` }, 
            { new: true, runValidators: true }
        );
        res.status(200).json({ success: true, data: updatedUser });
    });
});
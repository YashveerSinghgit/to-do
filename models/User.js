import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    photo: {
        type: String,
    }
});

UserSchema.methods.getJWTToken = function () {
    return jwt.sign({ id: this._id }, "process.env.JWT_SECRET", { expiresIn: "40d" });
};

UserSchema.methods.checkPassword = async function (password) {
    return password === this.password;
};

const User = mongoose.model("User", UserSchema);

export default User;
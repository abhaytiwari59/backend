import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true

        },
        fullName: {
            type: String,
            required: true,
            trim: true,
            index: true
        },
        avtar: {
            type: String,
            default: "https://res.cloudinary.com/dxjv7gq3f/image/upload/v1690911680/avatars/default-avatar.png",
            required: true,

        },

        coverImage: {
            type: String,
            default: "https://res.cloudinary.com/dxjv7gq3f/image/upload/v1690911680/avatars/default-cover-image.png",
        },

        watchHistory: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "Video",
            default: []
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        refreshToken: {
            type: String,
            default: null
        }

    });

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});
userSchema.methods.isPasswordMatch = async function(password){
    return await bcrypt.compare(password, this.password);
}
    userSchema.methods.generateAccessToken = function(){
        jwt.sign({
            _id:this._id,
            username:this.username,
            email:this.email,
            fullName:this.fullName,
        }, 
        process.env.ACCESS_TOKEN_SECRET,

         {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN
         }
    )
    }
    userSchema.methods.generateRefreshToken = function(){
        jwt.sign({
            _id:this._id,
        }, 
        process.env.REFRESH_TOKEN_SECRET,

         {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN
         }
    )
    }

export const User = mongoose.model("User", userSchema);

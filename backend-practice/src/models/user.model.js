import mongoose ,{Schema} from "mongoose";

import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


const userSchema=new Schema({


    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true //IF U WANT TO ENABLE SEARCHING FOR  A SPECIFIC FIELD JUST ON INDEX:TRUE


    },
    email:{
          type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    fullname:{
          type:String,
        required:true,
        unique:true,
        index:true,
        trim:true

    },



    avatar:{

        type:String, //USE CLOUDIANRY URL
        required:true,



    },

    coverImage:{
        type:String,

    },
    //AS WATCHHISTORY IS AN ARRAY

    watchHistory:[{

        type:Schema.Types.ObjectId,
        ref:"Video"

    }],


    password:{
        type:String,
        required:[true, 'PASSWORD IS REQUIRED']    },

        refreshToken:{

            type:String
        },
        timestamps:{

            type:true
        }




})

//HOOKS
userSchema.pre("save ", async function (next) {
    if (this.isModified("password"))return next();


    this.password=bcrypt.hash(this.password,10)//10 indicates no of hash rounds
    next()
    
})

userSchema.methods.isPasswordCorrect=async function (password) {
    return await bcrypt.compare(password , this.password)
    
}
userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username,
            fullName: this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    );
};

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};





export const User=mongoose.model("User",userSchema)


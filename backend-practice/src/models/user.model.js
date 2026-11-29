import mongoose ,{Schema} from "mongoose";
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


export const User=mongoose.model("User",userSchema)
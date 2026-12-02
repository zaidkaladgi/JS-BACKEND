import{v2 as cloudinary} from "cloudinary"
import fs from "fs";
//fs:File system :built in library in node.js used to rw file and maanage the file system


cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,

  api_key:process.env.CLOUDINARY_API_KEY, 
  api_secret:process.env.CLOUDINARY_API_SECRET,
});
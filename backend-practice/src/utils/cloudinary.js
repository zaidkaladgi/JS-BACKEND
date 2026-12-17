import{v2 as cloudinary} from "cloudinary"
import { response } from "express";
import fs from "fs";
import { loadavg } from "os";
//fs:File system :built in library in node.js used to rw file and maanage the file system


cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,

  api_key:process.env.CLOUDINARY_API_KEY, 
  api_secret:process.env.CLOUDINARY_API_SECRET,
});


const uploadCloudinary=async(localFilePath) =>{

  try {
    if(!localFilePath) return null
    cloudinary.uploader.upload(localFilePath,{
      resource_type:"auto"
    })
    //file has been uploaded succesfully

    console.log("file is uploaded on cloudinary",response.url);
    return response;
    
    
  } catch (error) {

    fs.unlinkSync(localFilePath)//REMOVE THE LOCALLY SAVED TEMPORARY FILE AS THE UPLOAD OPERATION GOT FAILED
    return null;
    
  }
}
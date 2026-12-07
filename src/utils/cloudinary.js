import {v2 as cloudinary} from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})


const uploadOnCloudinary = async(localFilePath)=>{
    try{
        if(!localFilePath) return null;
        // upload the file on cloudinary
        const result = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto" // this will automatically detect the type of file (image, video, etc.)
        });
        console.log("Cloudinary upload result:", result);
        return result.secure_url; // return the secure URL of the uploaded file
    }
    catch(error){
       fs.unlinkSync(localFilePath); // delete the local file if upload fails
       console.error("Error uploading to Cloudinary:", error);
       throw new Error("Failed to upload file to Cloudinary");
    }
}

export {uploadOnCloudinary};



import { v2 as cloudinary } from "cloudinary";
import constants from "constants";
import fs from "fs";  //file upload


const uploadCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;
        //upload the file on cloudinary


        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        });

        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        //file has been uploaded successfully 
        // console.log("File is upload successfully !!")
        // Upload hone ke baad local temp file delete karein
        fs.unlinkSync(localFilePath);

        // Response return karna zaroori hai!
        return response;

    } catch (error) {
        console.log("Cloudinary upload failed", error);
        if (fs.existsSync(localFilePath)) {

            fs.unlinkSync(localFilePath) //remove the locally saved temporary as the upload operation got failed
        }
        return null;
    }
}
export { uploadCloudinary };
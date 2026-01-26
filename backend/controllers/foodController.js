import { log } from "console";
import foodModel from "../models/foodModel.js";
import fs from "fs";
import { cloudinary, hasCloudinary } from "../config/upload.js";


//add food item

const addFood = async(req,res) =>{
    try {
        // Get Cloudinary URL from the uploaded file
        // req.file.path contains the secure_url from Cloudinary
        const image_value = req.file?.path || req.file?.secure_url || req.file?.filename;

        const food = new foodModel({
            name:req.body.name,
            description:req.body.description,
            price:req.body.price,
            category:req.body.category,
            image:image_value // Cloudinary URL OR local filename
        })
        
        await food.save();
        res.json({success:true,message:"Food Added"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }

}

//all food list
const listFood = async(req,res)=>{
    try {
        const foods = await foodModel.find({});
        res.json({success:true,data:foods})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

//remove food item

const removeFood = async(req,res)=>{
    try {
        const food = await foodModel.findById(req.body.id);
        
        // Delete image from Cloudinary if it's a Cloudinary URL
        if (hasCloudinary && food.image && food.image.includes('cloudinary.com')) {
            try {
                // Extract public_id from Cloudinary URL
                // URL format: https://res.cloudinary.com/{cloud_name}/image/upload/v{version}/{folder}/{filename}
                const urlMatch = food.image.match(/\/v\d+\/(.+)\.(jpg|jpeg|png|gif|webp)/i);
                if (urlMatch && urlMatch[1]) {
                    const publicId = urlMatch[1];
                    await cloudinary.uploader.destroy(publicId);
                }
            } catch (cloudinaryError) {
                console.log('Error deleting from Cloudinary:', cloudinaryError);
                // Continue with food deletion even if image deletion fails
            }
        }

        // Delete local image if it was stored on disk (filename)
        if (food.image && !food.image.startsWith("http")) {
            fs.unlink(`uploads/${food.image}`, () => {});
        }

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Food removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

//




export {addFood,listFood,removeFood}




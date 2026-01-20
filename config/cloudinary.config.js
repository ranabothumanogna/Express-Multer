import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "demo",
  api_key: process.env.CLOUDINARY_API_KEY || "123",
  api_secret: process.env.CLOUDINARY_API_SECRET || "abc"
});

export default cloudinary;

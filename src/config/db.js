import mongoose from "mongoose"
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

export const connectDB = async ()  => {
    try {
       await mongoose.connect(process.env.MONGO_URI)
        console.log("MONGODB CONNECTED SUCCESSFULLY")

        } catch(error) {
            console.error("Error connecting to MONGODB", error);
            process.exit(1) //exits with failure
        }

    };

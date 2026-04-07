import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
    try {
        
        const url = process.env.MONGO_URI;
        if (!url) throw new Error("No connection!");

        await mongoose.connect(url);
        console.log("Connected successfully!");
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
        process.exit(1);
    }
}
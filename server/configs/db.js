import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`MongoDB Connected: ${conn.connection.host} ✅`);
    } catch (error) {
        console.error("DB Connection Error ❌:", error.message);
        process.exit(1); // server stop if DB fails
    }
};

export default connectDB;
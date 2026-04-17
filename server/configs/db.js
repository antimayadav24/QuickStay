import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () =>
            console.log("MongoDB Connected ✅")
        );

        // ✅ Sirf env wala URI use karo (extra kuch add mat karo)
        await mongoose.connect(process.env.MONGODB_URI);

    } catch (error) {
        console.error("DB Error:", error.message);
    }
};

export default connectDB;
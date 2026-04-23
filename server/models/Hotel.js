import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Hotel name is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },
    contact: {
      type: String,
      required: [true, "Contact is required"],
      trim: true,
    },
    owner: {
      type: String, // Clerk userId
      required: true,
      index: true, // performance ke liye
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
    },
  },
  { timestamps: true }
);

// ❗ Important: duplicate model error avoid karega
const Hotel =
  mongoose.models.Hotel || mongoose.model("Hotel", hotelSchema);

export default Hotel;
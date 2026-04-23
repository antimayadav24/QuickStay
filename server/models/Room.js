import mongoose from "mongoose";
const { Schema } = mongoose;

const roomSchema = new Schema(
  {
    hotel: { type: String, ref: "Hotel", required: true },
    roomType: { type: String, required: true }, // "Single", "Double"
    pricePerNight: { type: Number, required: true },
    pricePerHour: { type: Number, default: 0 },
    amenities: { type: Array, required: true },
    images: [{ type: String }],
    isAvailable: { type: Boolean, default: true },
    rating: { type: Number, default: 4.5, min: 1, max: 5 },
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;

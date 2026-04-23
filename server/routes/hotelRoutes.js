import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { registerHotel, getOwnerHotel, updateHotel, deleteHotel } from "../controllers/hotelController.js";

const hotelRouter = express.Router();

// PROTECTED ONLY
hotelRouter.post("/", protect, registerHotel);
hotelRouter.get("/owner", protect, getOwnerHotel);
hotelRouter.put("/update", protect, updateHotel);
hotelRouter.delete("/delete", protect, deleteHotel);

export default hotelRouter;
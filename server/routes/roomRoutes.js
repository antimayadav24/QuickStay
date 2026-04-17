import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
    createRoom,
    getRooms,
    toggleRoomAvailability,
    getOwnerRooms
} from "../controllers/roomController.js";

const roomRouter = express.Router();

// PUBLIC
roomRouter.get("/", getRooms);

// PROTECTED
roomRouter.post("/", protect, upload.array("images", 5), createRoom);
roomRouter.get("/owner", protect, getOwnerRooms);
roomRouter.post("/toggle-availability", protect, toggleRoomAvailability);

export default roomRouter;
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    getUserData,
    storeRecentSearchedCities
} from "../controllers/userController.js";

const userRouter = express.Router();

// PROTECTED
userRouter.get("/", protect, getUserData);
userRouter.post("/add-search", protect, storeRecentSearchedCities);

export default userRouter;
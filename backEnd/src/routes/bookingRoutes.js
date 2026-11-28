import { Router } from "express";
import { createBooking, getAllBookings, getMyBookings, manageBooking } from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";
import { restrictTo } from "../middleware/authorizationMiddleware.js";


const router = Router()
router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.patch("/:id", protect, manageBooking)
router.get("/", protect, restrictTo("admin"), getAllBookings);
export default router
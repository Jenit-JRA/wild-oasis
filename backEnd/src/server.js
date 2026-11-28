
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import cabinRouter from "./routes/cabinRoutes.js";
import authRouter from "./routes/authRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import dashboardRouter from "./routes/dashboardRoutes.js";

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL,
].filter(Boolean);

// Middleware
app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests without an Origin header (e.g. Postman)
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        },
    })
);

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Wild Oasis API is running",
    });
});

// API routes
app.use("/api/v1/cabins", cabinRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/bookings", bookingRouter);
app.use("/api/v1/dashboard", dashboardRouter);

const PORT = process.env.PORT || 3000;
const DB = process.env.DATABASE_URL;

// Start server
async function startServer() {
    try {
        if (!DB) {
            throw new Error("DATABASE_URL is missing from environment variables");
        }

        await mongoose.connect(DB);

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();

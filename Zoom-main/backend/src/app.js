
import "dotenv/config";
import express from "express";
import { createServer } from "node:http";
import mongoose from "mongoose";

import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);

const PORT = process.env.PORT || 8000;

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    "https://zoom-frontend-lty1.onrender.com"
];

// MANUAL CORS CONFIGURATION
app.use((req, res, next) => {
    const origin = req.headers.origin;

    // Allow approved frontend origins
    if (origin && allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
        res.setHeader("Access-Control-Allow-Credentials", "true");
        res.setHeader("Vary", "Origin");
    }

    // Handle preflight requests
    if (req.method === "OPTIONS") {
        if (origin && !allowedOrigins.includes(origin)) {
            return res.status(403).json({
                message: "Origin not allowed"
            });
        }

        res.setHeader(
            "Access-Control-Allow-Methods",
            "GET, POST, PUT, DELETE, OPTIONS"
        );

        res.setHeader(
            "Access-Control-Allow-Headers",
            req.headers["access-control-request-headers"] ||
            "Content-Type, Authorization"
        );

        return res.status(204).end();
    }

    // Reject unapproved browser origins
    if (origin && !allowedOrigins.includes(origin)) {
        return res.status(403).json({
            message: "Origin not allowed"
        });
    }

    next();
});

// BODY PARSING
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({
    limit: "40kb",
    extended: true
}));

// SOCKET.IO
connectToSocket(server);

// USER API ROUTES
app.use("/api/v1/users", userRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
    res.json({
        message: "Zoom Backend is Running!"
    });
});

// HOME API
app.get("/home", (req, res) => {
    res.json({
        message: "Zoom Backend is Running!"
    });
});

// DATABASE CONNECTION AND SERVER START
const start = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        const connectionDb = await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log(
            `MongoDB Connected: ${connectionDb.connection.host}`
        );

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server listening on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

start();

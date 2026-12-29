
import "dotenv/config";
import express from "express";
import { createServer } from "node:http";
import mongoose from "mongoose";
import cors from "cors";

import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);

const PORT = process.env.PORT || 8000;

// ALLOWED FRONTEND ORIGINS
const allowedOrigins = [
    "http://localhost:5173",
    "https://zoom-frontend-lty1.onrender.com"
];

// CORS CONFIGURATION
const corsOptions = {
    origin: function (origin, callback) {

        // Allow requests without an Origin header
        // (e.g. server-to-server requests)
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, origin);
        }

        console.log("Blocked CORS Origin:", origin);

        return callback(
            new Error("Not allowed by CORS")
        );
    },

    // This application uses localStorage tokens,
    // not cookie-based authentication.
    credentials: false,

    methods: [
        "GET",
        "POST",
        "PUT",
        "DELETE",
        "OPTIONS"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ]
};

// APPLY CORS BEFORE ROUTES
app.use(cors(corsOptions));

// BODY PARSING
app.use(express.json({ limit: "40kb" }));

app.use(express.urlencoded({
    limit: "40kb",
    extended: true
}));

// SOCKET.IO
connectToSocket(server);

// API ROUTES
app.use("/api/v1/users", userRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Zoom Backend is Running!"
    });
});

app.get("/home", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Zoom Backend is Running!"
    });
});

// DATABASE CONNECTION
const startServer = async () => {

    try {

        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        const connectionDb = await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log(
            "MongoDB Connected:",
            connectionDb.connection.host
        );

        server.listen(PORT, "0.0.0.0", () => {

            console.log(
                `Server running on port ${PORT}`
            );

        });

    } catch (error) {

        console.error(
            "Server startup failed:",
            error
        );

        process.exit(1);
    }
};

startServer();
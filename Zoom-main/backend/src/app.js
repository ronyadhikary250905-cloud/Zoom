
// import "dotenv/config";
// import express from "express";
// import { createServer } from "node:http";
// import mongoose from "mongoose";
// import cors from "cors";

// import { connectToSocket } from "./controllers/socketManager.js";
// import userRoutes from "./routes/users.routes.js";

// const app = express();
// const server = createServer(app);
// const PORT = process.env.PORT || 8000;

// const allowedOrigins = [
//     "http://localhost:5173",
//     "https://zoom-frontend-lty1.onrender.com"
// ];

// const corsOptions = {
//     origin: (origin, callback) => {
//         if (!origin || allowedOrigins.includes(origin)) {
//             return callback(null, origin || false);
//         }

//         console.log("Blocked CORS origin:", origin);
//         return callback(new Error("Not allowed by CORS"));
//     },
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//     credentials: true
// };

// // Express CORS
// app.use(cors(corsOptions));

// app.use(express.json({ limit: "40kb" }));
// app.use(express.urlencoded({ limit: "40kb", extended: true }));

// // Socket.IO
// connectToSocket(server);

// // API routes
// app.use("/api/v1/users", userRoutes);

// app.get("/", (req, res) => {
//     res.json({ message: "Zoom Backend is Running!" });
// });

// app.get("/home", (req, res) => {
//     res.json({ message: "Zoom Backend is Running!" });
// });

// const start = async () => {
//     try {
//         if (!process.env.MONGO_URI) {
//             throw new Error("MONGO_URI is missing");
//         }

//         const connectionDb = await mongoose.connect(process.env.MONGO_URI);

//         console.log(`MongoDB Connected: ${connectionDb.connection.host}`);

//         server.listen(PORT, "0.0.0.0", () => {
//             console.log(`Server listening on port ${PORT}`);
//         });

//     } catch (error) {
//         console.error("Server startup failed:", error);
//         process.exit(1);
//     }
// };

// start();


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

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    "https://zoom-frontend-lty1.onrender.com"
];

// CORS configuration
const corsOptions = {
    origin: (origin, callback) => {
        if (!origin) {
            return callback(null, false);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, origin);
        }

        console.log("Blocked CORS origin:", origin);
        return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    optionsSuccessStatus: 204
};

// Apply CORS before routes
app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

// Initialize Socket.IO
connectToSocket(server);

// User API routes
app.use("/api/v1/users", userRoutes);

// Home routes
app.get("/", (req, res) => {
    res.json({
        message: "Zoom Backend is Running!"
    });
});

app.get("/home", (req, res) => {
    res.json({
        message: "Zoom Backend is Running!"
    });
});

// Connect MongoDB and start server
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

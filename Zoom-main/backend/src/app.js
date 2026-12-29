// import "dotenv/config";

// import express from "express";
// import { createServer } from "node:http";
// import mongoose from "mongoose";
// import cors from "cors";

// import { connectToSocket } from "./controllers/socketManager.js";
// import userRoutes from "./routes/users.routes.js";

// const app = express();
// const server = createServer(app);

// const io = connectToSocket(server);

// app.set("port", process.env.PORT || 8000);

// app.use(cors());
// app.use(express.json({ limit: "40kb" }));
// app.use(express.urlencoded({ limit: "40kb", extended: true }));

// // User Routes
// app.use("/api/v1/users", userRoutes);

// // Home Route
// app.get("/home", (req, res) => {
//     res.json({ message: "Zoom Backend is Running!" });
// });

// app.use("/api/v1/users", userRoutes);

// // Database Connection and Server Start
// const start = async () => {
//     try {
//         const connectionDb = await mongoose.connect(process.env.MONGO_URI);

//         console.log(`MongoDB Connected: ${connectionDb.connection.host}`);

//         server.listen(app.get("port"), () => {
//             console.log(`Server listening on port ${app.get("port")}`);
//         });

//     } catch (error) {
//         console.error("Server startup failed:", error.message);
//         process.exit(1);
//     }
// };

// start();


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

// // Socket.IO
// connectToSocket(server);

// // Middleware
// app.use(cors({
//     origin: process.env.FRONTEND_URL || "*",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true
// }));

// app.use(express.json({ limit: "40kb" }));
// app.use(express.urlencoded({
//     limit: "40kb",
//     extended: true
// }));

// // Routes
// app.use("/api/v1/users", userRoutes);

// // Home Route
// app.get("/", (req, res) => {
//     res.json({
//         message: "Zoom Backend is Running!"
//     });
// });

// app.get("/home", (req, res) => {
//     res.json({
//         message: "Zoom Backend is Running!"
//     });
// });

// // Database Connection
// const start = async () => {
//     try {
//         if (!process.env.MONGO_URI) {
//             throw new Error("MONGO_URI is missing");
//         }

//         const connectionDb = await mongoose.connect(
//             process.env.MONGO_URI
//         );

//         console.log(
//             `MongoDB Connected: ${connectionDb.connection.host}`
//         );

//         server.listen(PORT, "0.0.0.0", () => {
//             console.log(`Server listening on port ${PORT}`);
//         });

//     } catch (error) {
//         console.error("Server startup failed:", error);
//         process.exit(1);
//     }
// };

// start();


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

// // CORS Configuration
// const allowedOrigins = [
//     "http://localhost:5173",
//     process.env.FRONTEND_URL
// ].filter(Boolean);

// app.use(cors({
//     origin: function (origin, callback) {
//         // Allow requests without an origin (Postman, mobile apps, etc.)
//         if (!origin || allowedOrigins.includes(origin)) {
//             callback(null, true);
//         } else {
//             callback(new Error("Not allowed by CORS"));
//         }
//     },
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     credentials: true
// }));

// // Middleware
// app.use(express.json({ limit: "40kb" }));

// app.use(express.urlencoded({
//     limit: "40kb",
//     extended: true
// }));

// // Socket.IO
// connectToSocket(server);

// // API Routes
// app.use("/api/v1/users", userRoutes);

// // Home Route
// app.get("/", (req, res) => {
//     res.json({
//         message: "Zoom Backend is Running!"
//     });
// });

// app.get("/home", (req, res) => {
//     res.json({
//         message: "Zoom Backend is Running!"
//     });
// });

// // Database Connection and Server Start
// const start = async () => {
//     try {
//         if (!process.env.MONGO_URI) {
//             throw new Error("MONGO_URI is missing");
//         }

//         const connectionDb = await mongoose.connect(
//             process.env.MONGO_URI
//         );

//         console.log(
//             `MongoDB Connected: ${connectionDb.connection.host}`
//         );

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

const allowedOrigins = [
    "http://localhost:5173",
    "https://zoom-frontend-lty1.onrender.com"
];

const corsOptions = {
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

// Express CORS
app.use(cors(corsOptions));

app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

// Socket.IO
connectToSocket(server);

// API routes
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Zoom Backend is Running!" });
});

app.get("/home", (req, res) => {
    res.json({ message: "Zoom Backend is Running!" });
});

const start = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        const connectionDb = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${connectionDb.connection.host}`);

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server listening on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

start();

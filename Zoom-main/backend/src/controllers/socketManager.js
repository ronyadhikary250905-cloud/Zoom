
import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};
let participants = {};

export const connectToSocket = (server) => {
    const allowedOrigins = [
        "http://localhost:5173",
        "https://zoom-frontend-lty1.onrender.com"
    ];

    const io = new Server(server, {
        cors: {
            origin: (origin, callback) => {
                if (!origin) {
                    return callback(null, false);
                }

                if (allowedOrigins.includes(origin)) {
                    return callback(null, origin);
                }

                console.log("Blocked Socket.IO origin:", origin);
                return callback(new Error("Not allowed by CORS"));
            },
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log("SOMETHING CONNECTED:", socket.id);

        socket.on("join-call", (path, username) => {
            if (!connections[path]) connections[path] = [];
            if (!participants[path]) participants[path] = {};

            if (!connections[path].includes(socket.id)) {
                connections[path].push(socket.id);
            }

            participants[path][socket.id] = username || "Guest";
            socket.join(path);
            timeOnline[socket.id] = new Date();

            console.log("USER JOINED:", username, "ROOM:", path);

            io.to(path).emit("participants-update", participants[path]);

            connections[path].forEach((id) => {
                io.to(id).emit("user-joined", socket.id, connections[path]);
            });

            if (messages[path]) {
                messages[path].forEach((message) => {
                    io.to(socket.id).emit(
                        "chat-message",
                        message.data,
                        message.sender,
                        message["socket-id-sender"]
                    );
                });
            }
        });

        socket.on("signal", (toId, message) => {
            io.to(toId).emit("signal", socket.id, message);
        });

        socket.on("chat-message", (data, sender) => {
            const matchingRoom = Object.keys(connections).find(
                (room) => connections[room].includes(socket.id)
            );

            if (!matchingRoom) return;

            if (!messages[matchingRoom]) messages[matchingRoom] = [];

            messages[matchingRoom].push({
                sender,
                data,
                "socket-id-sender": socket.id
            });

            connections[matchingRoom].forEach((id) => {
                io.to(id).emit("chat-message", data, sender, socket.id);
            });
        });

        socket.on("disconnect", () => {
            console.log("USER DISCONNECTED:", socket.id);

            if (timeOnline[socket.id]) {
                const diffTime = Math.abs(
                    timeOnline[socket.id] - new Date()
                );
                console.log("ONLINE TIME:", diffTime, "ms");
            }

            const key = Object.keys(connections).find(
                (room) => connections[room].includes(socket.id)
            );

            if (key !== undefined) {
                connections[key].forEach((id) => {
                    if (id !== socket.id) {
                        io.to(id).emit("user-left", socket.id);
                    }
                });

                connections[key] = connections[key].filter(
                    (id) => id !== socket.id
                );

                delete participants[key][socket.id];

                io.to(key).emit("participants-update", participants[key]);

                if (connections[key].length === 0) {
                    delete connections[key];
                    delete messages[key];
                    delete participants[key];

                    console.log("MEETING CLOSED:", key);
                }
            }

            delete timeOnline[socket.id];
        });
    });

    console.log("Socket.IO Server Initialized");

    return io;
};


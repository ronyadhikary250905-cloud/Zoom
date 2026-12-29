import { User } from "../models/user.model.js";
import { Meeting } from "../models/meeting.model.js";

import bcrypt from "bcrypt";
import crypto from "crypto";


// ===============================
// LOGIN
// ===============================

const login = async (req, res) => {

    const { username, password } = req.body;

    try {

        if (!username || !password) {

            return res.status(400).json({
                message: "Please provide all details"
            });

        }

        const user = await User.findOne({
            username
        });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const isCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isCorrect) {

            return res.status(401).json({
                message: "Invalid username or password"
            });

        }

        const token = crypto.randomBytes(32).toString("hex");

        user.token = token;

        await user.save();

        return res.status(200).json({
            message: "Login successful",
            token,
            username: user.username,
            name: user.name
        });

    } catch (error) {

        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Login failed"
        });

    }

};


// ===============================
// REGISTER
// ===============================

const register = async (req, res) => {

    const {
        name,
        username,
        password
    } = req.body;

    try {

        if (!name || !username || !password) {

            return res.status(400).json({
                message: "Please provide all details"
            });

        }

        const existingUser = await User.findOne({
            username
        });

        if (existingUser) {

            return res.status(409).json({
                message: "User already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        await User.create({

            name,

            username,

            password: hashedPassword

        });

        return res.status(201).json({

            message: "User registered successfully"

        });

    } catch (error) {

        console.error("Register Error:", error);

        return res.status(500).json({

            message: "Registration failed"

        });

    }

};


// ===============================
// GET USER HISTORY
// ===============================

const getUserHistory = async (req, res) => {

    const { token } = req.query;

    try {

        if (!token) {

            return res.status(401).json({
                message: "Authentication token required"
            });

        }

        const user = await User.findOne({
            token
        });

        if (!user) {

            return res.status(401).json({
                message: "Invalid authentication token"
            });

        }

        // Only return the logged-in user's meetings
        const meetings = await Meeting.find({

            user_id: user.username

        }).sort({

            date: -1

        });

        return res.status(200).json(meetings);

    } catch (error) {

        console.error("Get History Error:", error);

        return res.status(500).json({

            message: "Unable to fetch meeting history"

        });

    }

};


// ===============================
// ADD MEETING TO HISTORY
// ===============================

const addToHistory = async (req, res) => {

    const {
        token,
        meeting_code,
        participants
    } = req.body;

    try {

        if (!token) {

            return res.status(401).json({
                message: "Authentication token required"
            });

        }

        if (!meeting_code) {

            return res.status(400).json({
                message: "Meeting code is required"
            });

        }

        const user = await User.findOne({
            token
        });

        if (!user) {

            return res.status(401).json({
                message: "Invalid authentication token"
            });

        }

        // CLEAN PARTICIPANT NAMES
        const participantList = Array.isArray(participants)

            ? [...new Set(

                participants

                    .filter(
                        name =>
                            typeof name === "string" &&
                            name.trim().length > 0
                    )

                    .map(name => name.trim())

            )]

            : [];


        // FIND OR CREATE MEETING HISTORY
        const meeting = await Meeting.findOneAndUpdate(

            {
                user_id: user.username,

                meetingCode: String(meeting_code)
            },

            {

                $setOnInsert: {

                    user_id: user.username,

                    meetingCode: String(meeting_code),

                    date: new Date()

                },

                ...(participantList.length > 0 && {

                    $addToSet: {

                        participants: {

                            $each: participantList

                        }

                    }

                })

            },

            {

                upsert: true,

                new: true,

                setDefaultsOnInsert: true,

                runValidators: true

            }

        );


        console.log(
            "Meeting history saved for:",
            user.username
        );

        console.log(
            "Meeting participants:",
            participantList
        );


        return res.status(200).json({

            message: "Meeting history saved successfully",

            meeting

        });

    } catch (error) {

        console.error(
            "Add History Error:",
            error
        );

        return res.status(500).json({

            message: "Unable to save meeting history"

        });

    }

};


export {
    login,
    register,
    getUserHistory,
    addToHistory
};
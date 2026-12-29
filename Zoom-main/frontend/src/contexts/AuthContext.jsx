
import axios from "axios";

import {
    createContext,
    useState,
    useCallback
} from "react";

import { useNavigate } from "react-router-dom";

import server from "../environment";

export const AuthContext = createContext({});

// AXIOS CLIENT
const client = axios.create({

    baseURL: `${server}/api/v1/users`,

    // We use localStorage tokens, not cookies.
    withCredentials: false,

    headers: {
        "Content-Type": "application/json"
    }

});

export const AuthProvider = ({ children }) => {

    const [userData, setUserData] = useState({});

    const navigate = useNavigate();


    // REGISTER
    const handleRegister = async (
        name,
        username,
        password
    ) => {

        try {

            const response = await client.post(
                "/register",
                {
                    name,
                    username,
                    password
                }
            );

            return response.data;

        } catch (error) {

            console.error(
                "Registration Error:",
                error.response?.data || error.message
            );

            throw error;
        }
    };


    // LOGIN
    const handleLogin = async (
        username,
        password
    ) => {

        try {

            const response = await client.post(
                "/login",
                {
                    username,
                    password
                }
            );

            const token = response.data.token;

            if (!token) {
                throw new Error(
                    "Authentication token not received"
                );
            }

            // SAVE TOKEN
            localStorage.setItem("token", token);

            // SAVE USER DATA
            localStorage.setItem(
                "username",
                username
            );

            setUserData({
                username
            });

            navigate("/home");

            return response.data;

        } catch (error) {

            console.error(
                "Login Error:",
                error.response?.data || error.message
            );

            throw error;
        }
    };


    // GET USER MEETING HISTORY
    const getHistoryOfUser = useCallback(async () => {

        const token = localStorage.getItem("token");

        // Prevent undefined token requests
        if (!token) {

            console.warn(
                "User is not authenticated."
            );

            return [];

        }

        try {

            const response = await client.get(
                "/get_all_activity",
                {
                    params: {
                        token
                    }
                }
            );

            return response.data;

        } catch (error) {

            console.error(
                "History Error:",
                error.response?.data || error.message
            );

            throw error;
        }

    }, []);


    // ADD MEETING TO USER HISTORY
    const addToUserHistory = useCallback(async (
        meetingCode,
        participants = []
    ) => {

        const token = localStorage.getItem("token");

        // GUEST USERS SHOULD NOT SAVE PERSONAL HISTORY
        if (!token) {

            console.log(
                "Guest user: Meeting history not saved."
            );

            return null;
        }

        try {

            const response = await client.post(
                "/add_to_activity",
                {
                    token,

                    meeting_code: meetingCode,

                    participants
                }
            );

            console.log(
                "Meeting history saved successfully:",
                response.data
            );

            return response.data;

        } catch (error) {

            console.error(
                "Add History Error:",
                error.response?.data || error.message
            );

            throw error;
        }

    }, []);


    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("username");

        setUserData({});

        navigate("/auth");

    };


    // CONTEXT DATA
    const data = {

        userData,

        setUserData,

        handleRegister,

        handleLogin,

        getHistoryOfUser,

        addToUserHistory,

        handleLogout

    };


    return (

        <AuthContext.Provider value={data}>

            {children}

        </AuthContext.Provider>

    );

};

export default AuthProvider;
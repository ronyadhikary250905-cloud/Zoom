// import axios from "axios";
// import httpStatus from "http-status";
// import { createContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import server from "../environment";

// export const AuthContext = createContext({});

// const client = axios.create({
//     baseURL: `${server}/api/v1/users`
// });

// export const AuthProvider = ({ children }) => {

//     const [userData, setUserData] = useState({});
//     const navigate = useNavigate();

//     // REGISTER
//     const handleRegister = async (name, username, password) => {
//         const request = await client.post("/register", {
//             name, username, password
//         });

//         if (request.status === httpStatus.CREATED) {
//             return request.data.message;
//         }
//     };

//     // LOGIN
//     const handleLogin = async (username, password) => {
//         const request = await client.post("/login", {
//             username, password
//         });

//         if (request.status === httpStatus.OK) {
//             localStorage.setItem("token", request.data.token);
//             setUserData({ username });
//             navigate("/home");
//             return request.data;
//         }
//     };

//     // GET USER MEETING HISTORY
//     const getHistoryOfUser = async () => {
//         const request = await client.get("/get_all_activity", {
//             params: { token: localStorage.getItem("token") }
//         });

//         return request.data;
//     };

//     // ADD MEETING TO HISTORY
//     const addToUserHistory = async (meetingCode, participants = []) => {
//         const request = await client.post("/add_to_activity", {
//             token: localStorage.getItem("token"),
//             meeting_code: meetingCode,
//             participants
//         });

//         return request.data;
//     };

//     const data = {
//         userData,
//         setUserData,
//         handleRegister,
//         handleLogin,
//         getHistoryOfUser,
//         addToUserHistory
//     };

//     return (
//         <AuthContext.Provider value={data}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export default AuthProvider;




import axios from "axios";
import httpStatus from "http-status";
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import server from "../environment";

export const AuthContext = createContext({});

const client = axios.create({
    baseURL: `${server}/api/v1/users`,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

export const AuthProvider = ({ children }) => {

    const [userData, setUserData] = useState({});
    const navigate = useNavigate();

    // REGISTER
    const handleRegister = async (name, username, password) => {
        try {
            const request = await client.post("/register", {
                name,
                username,
                password
            });

            if (request.status === httpStatus.CREATED) {
                return request.data.message;
            }

            return request.data;

        } catch (error) {
            console.error("Registration Error:", error);
            throw error;
        }
    };

    // LOGIN
    const handleLogin = async (username, password) => {
        try {
            const request = await client.post("/login", {
                username,
                password
            });

            if (request.status === httpStatus.OK) {

                localStorage.setItem("token", request.data.token);

                setUserData({
                    username
                });

                navigate("/home");

                return request.data;
            }

        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    };

    // GET USER MEETING HISTORY
    const getHistoryOfUser = async () => {
        try {
            const request = await client.get("/get_all_activity", {
                params: {
                    token: localStorage.getItem("token")
                }
            });

            return request.data;

        } catch (error) {
            console.error("History Error:", error);
            throw error;
        }
    };

    // ADD MEETING TO HISTORY
    const addToUserHistory = async (meetingCode, participants = []) => {
        try {
            const request = await client.post("/add_to_activity", {
                token: localStorage.getItem("token"),
                meeting_code: meetingCode,
                participants
            });

            return request.data;

        } catch (error) {
            console.error("Add History Error:", error);
            throw error;
        }
    };

    const data = {
        userData,
        setUserData,
        handleRegister,
        handleLogin,
        getHistoryOfUser,
        addToUserHistory
    };

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

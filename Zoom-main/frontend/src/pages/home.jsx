

// import React, { useContext, useState } from "react";
// import withAuth from "../utils/withAuth";
// import { useNavigate } from "react-router-dom";
// import "../App.css";

// import {
//     Button,
//     IconButton,
//     TextField
// } from "@mui/material";

// import RestoreIcon from "@mui/icons-material/Restore";
// import LogoutIcon from "@mui/icons-material/Logout";
// import VideocamIcon from "@mui/icons-material/Videocam";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import { AuthContext } from "../contexts/AuthContext";

// function HomeComponent() {
//     const navigate = useNavigate();

//     const [meetingCode, setMeetingCode] = useState("");
//     const [loading, setLoading] = useState(false);

//     const { addToUserHistory } = useContext(AuthContext);

//     const handleJoinVideoCall = async () => {
//         const code = meetingCode.trim();

//         if (!code || loading) return;

//         try {
//             setLoading(true);

//             await addToUserHistory(code);
//             navigate(`/${encodeURIComponent(code)}`);
//         } catch (error) {
//             console.error("Error joining meeting:", error);
//             alert("Unable to join meeting. Please try again.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleLogout = () => {
//         localStorage.removeItem("token");
//         navigate("/auth");
//     };

//     return (
//         <div className="homePage">

//             {/* Navbar */}
//             <nav className="navBar">
//                 <div
//                     className="brand"
//                     onClick={() => navigate("/")}
//                 >
//                     <div className="brandIcon">
//                         <VideocamIcon />
//                     </div>
//                     <h2>
//                         Your <span>Video Call</span>
//                     </h2>
//                 </div>

//                 <div className="navActions">
//                     <Button
//                         className="historyButton"
//                         startIcon={<RestoreIcon />}
//                         onClick={() => navigate("/history")}
//                     >
//                         History
//                     </Button>

//                     <Button
//                         className="logoutButton"
//                         startIcon={<LogoutIcon />}
//                         onClick={handleLogout}
//                     >
//                         Logout
//                     </Button>
//                 </div>
//             </nav>

//             {/* Hero Section */}
//             <main className="meetContainer">

//                 <section className="leftPanel">

//                     <div className="heroContent">

//                         <div className="heroBadge">
//                             <span className="onlineDot"></span>
//                             Simple. Secure. Seamless.
//                         </div>

//                         <h1>
//                             Connect with anyone,
//                             <span> anywhere.</span>
//                         </h1>

//                         <p className="heroDescription">
//                             Experience crystal-clear video calls and
//                             effortless communication. Create a meeting
//                             or join an existing one in just a few clicks.
//                         </p>

//                         {/* Meeting Form */}
//                         <div className="meetingForm">
//                             <TextField
//                                 fullWidth
//                                 value={meetingCode}
//                                 onChange={(e) =>
//                                     setMeetingCode(e.target.value)
//                                 }
//                                 onKeyDown={(e) => {
//                                     if (e.key === "Enter") {
//                                         handleJoinVideoCall();
//                                     }
//                                 }}
//                                 label="Enter meeting code"
//                                 placeholder="e.g. meeting-123"
//                                 variant="outlined"
//                                 className="meetingInput"
//                             />

//                             <Button
//                                 variant="contained"
//                                 onClick={handleJoinVideoCall}
//                                 disabled={!meetingCode.trim() || loading}
//                                 endIcon={<ArrowForwardIcon />}
//                                 className="joinButton"
//                             >
//                                 {loading ? "Joining..." : "Join Meeting"}
//                             </Button>
//                         </div>

//                         <p className="meetingHint">
//                             Enter the meeting code shared with you to get started.
//                         </p>

//                         {/* Features */}
//                         <div className="heroFeatures">
//                             <div className="heroFeature">
//                                 <span className="featureCheck">✓</span>
//                                 Easy to use
//                             </div>

//                             <div className="heroFeature">
//                                 <span className="featureCheck">✓</span>
//                                 Real-time communication
//                             </div>

//                             <div className="heroFeature">
//                                 <span className="featureCheck">✓</span>
//                                 Connect from anywhere
//                             </div>
//                         </div>

//                     </div>
//                 </section>

//                 {/* Illustration */}
//                 <section className="rightPanel">
//                     <div className="illustrationGlow"></div>

//                     <div className="illustrationCard">
//                         <img
//                             src="/logo3.png"
//                             alt="People connecting through video calls"
//                         />
//                     </div>

//                     <div className="floatingCard">
//                         <div className="floatingIcon">
//                             <VideocamIcon />
//                         </div>

//                         <div>
//                             <strong>Stay Connected</strong>
//                             <p>Meet face to face, anywhere.</p>
//                         </div>
//                     </div>
//                 </section>

//             </main>

//             {/* Footer */}
//             <footer className="homeFooter">
//                 <p>© {new Date().getFullYear()} Apna Video Call. All rights reserved.</p>
//             </footer>

//         </div>
//     );
// }

// export default withAuth(HomeComponent);



import React, { useState } from "react";
import withAuth from "../utils/withAuth";
import { useNavigate } from "react-router-dom";
import "../App.css";

import {
    Button,
    TextField
} from "@mui/material";

import RestoreIcon from "@mui/icons-material/Restore";
import LogoutIcon from "@mui/icons-material/Logout";
import VideocamIcon from "@mui/icons-material/Videocam";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function HomeComponent() {

    const navigate = useNavigate();

    const [meetingCode, setMeetingCode] = useState("");
    const [loading, setLoading] = useState(false);

    // JOIN MEETING
    const handleJoinVideoCall = () => {

        const code = meetingCode.trim();

        if (!code || loading) return;

        setLoading(true);

        // Navigate to meeting.
        // History will be saved after successful Socket.IO connection.
        navigate(`/${encodeURIComponent(code)}`);

    };

    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/auth");

    };

    return (

        <div className="homePage">

            {/* Navbar */}
            <nav className="navBar">

                <div
                    className="brand"
                    onClick={() => navigate("/")}
                >

                    <div className="brandIcon">
                        <VideocamIcon />
                    </div>

                    <h2>
                        Your <span>Video Call</span>
                    </h2>

                </div>

                <div className="navActions">

                    <Button
                        className="historyButton"
                        startIcon={<RestoreIcon />}
                        onClick={() => navigate("/history")}
                    >
                        History
                    </Button>

                    <Button
                        className="logoutButton"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>

                </div>

            </nav>


            {/* Hero Section */}
            <main className="meetContainer">

                <section className="leftPanel">

                    <div className="heroContent">

                        <div className="heroBadge">

                            <span className="onlineDot"></span>

                            Simple. Secure. Seamless.

                        </div>


                        <h1>

                            Connect with anyone,

                            <span> anywhere.</span>

                        </h1>


                        <p className="heroDescription">

                            Experience crystal-clear video calls and
                            effortless communication. Create a meeting
                            or join an existing one in just a few clicks.

                        </p>


                        {/* Meeting Form */}
                        <div className="meetingForm">

                            <TextField
                                fullWidth
                                value={meetingCode}
                                onChange={(e) =>
                                    setMeetingCode(e.target.value)
                                }
                                onKeyDown={(e) => {

                                    if (e.key === "Enter") {
                                        handleJoinVideoCall();
                                    }

                                }}
                                label="Enter meeting code"
                                placeholder="e.g. meeting-123"
                                variant="outlined"
                                className="meetingInput"
                            />


                            <Button
                                variant="contained"
                                onClick={handleJoinVideoCall}
                                disabled={!meetingCode.trim() || loading}
                                endIcon={<ArrowForwardIcon />}
                                className="joinButton"
                            >

                                {loading ? "Joining..." : "Join Meeting"}

                            </Button>

                        </div>


                        <p className="meetingHint">

                            Enter the meeting code shared with you to get started.

                        </p>


                        {/* Features */}
                        <div className="heroFeatures">

                            <div className="heroFeature">

                                <span className="featureCheck">✓</span>

                                Easy to use

                            </div>


                            <div className="heroFeature">

                                <span className="featureCheck">✓</span>

                                Real-time communication

                            </div>


                            <div className="heroFeature">

                                <span className="featureCheck">✓</span>

                                Connect from anywhere

                            </div>

                        </div>

                    </div>

                </section>


                {/* Illustration */}
                <section className="rightPanel">

                    <div className="illustrationGlow"></div>

                    <div className="illustrationCard">

                        <img
                            src="/logo3.png"
                            alt="People connecting through video calls"
                        />

                    </div>


                    <div className="floatingCard">

                        <div className="floatingIcon">

                            <VideocamIcon />

                        </div>

                        <div>

                            <strong>Stay Connected</strong>

                            <p>Meet face to face, anywhere.</p>

                        </div>

                    </div>

                </section>

            </main>


            {/* Footer */}
            <footer className="homeFooter">

                <p>
                    © {new Date().getFullYear()} Apna Video Call.
                    All rights reserved.
                </p>

            </footer>

        </div>

    );

}

export default withAuth(HomeComponent);

// import React, { useEffect, useRef, useState, useContext } from "react";
// import io from "socket.io-client";

// import {
//     Badge,
//     IconButton,
//     TextField,
//     Button
// } from "@mui/material";

// import VideocamIcon from "@mui/icons-material/Videocam";
// import VideocamOffIcon from "@mui/icons-material/VideocamOff";
// import CallEndIcon from "@mui/icons-material/CallEnd";
// import MicIcon from "@mui/icons-material/Mic";
// import MicOffIcon from "@mui/icons-material/MicOff";
// import ScreenShareIcon from "@mui/icons-material/ScreenShare";
// import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
// import ChatIcon from "@mui/icons-material/Chat";

// import styles from "../styles/videoComponent.module.css";
// import server from "../environment";
// import { AuthContext } from "../contexts/AuthContext";

// const peerConfigConnections = {
//     iceServers: [
//         { urls: "stun:stun.l.google.com:19302" }
//     ]
// };

// export default function VideoMeetComponent() {

//     // REFS
//     const socketRef = useRef(null);
//     const socketIdRef = useRef(null);
//     const localVideoref = useRef(null);
//     const videoRef = useRef([]);
//     const connections = useRef({});
//     const localStreamRef = useRef(null);
//     const cameraTrackRef = useRef(null);
//     const screenTrackRef = useRef(null);

//     // AUTH CONTEXT
//     const { addToUserHistory } = useContext(AuthContext);

//     // STATES
//     const [videoAvailable, setVideoAvailable] = useState(true);
//     const [audioAvailable, setAudioAvailable] = useState(true);
//     const [screenAvailable, setScreenAvailable] = useState(false);

//     const [video, setVideo] = useState(true);
//     const [audio, setAudio] = useState(true);
//     const [screen, setScreen] = useState(false);

//     const [showModal, setModal] = useState(false);
//     const [messages, setMessages] = useState([]);
//     const [message, setMessage] = useState("");
//     const [newMessages, setNewMessages] = useState(0);

//     const [askForUsername, setAskForUsername] = useState(true);
//     const [username, setUsername] = useState("");
//     const [videos, setVideos] = useState([]);
//     const [participants, setParticipants] = useState({});

//     // MEETING CODE
//     const meetingCode = window.location.pathname.substring(1);

//     // INITIAL MEDIA PERMISSIONS
//     useEffect(() => {

//         let mounted = true;

//         const initializeMedia = async () => {

//             try {

//                 const stream = await navigator.mediaDevices.getUserMedia({
//                     video: true,
//                     audio: true
//                 });

//                 if (!mounted) {
//                     stream.getTracks().forEach(track => track.stop());
//                     return;
//                 }

//                 localStreamRef.current = stream;
//                 window.localStream = stream;

//                 cameraTrackRef.current =
//                     stream.getVideoTracks()[0] || null;

//                 setVideoAvailable(!!cameraTrackRef.current);
//                 setAudioAvailable(stream.getAudioTracks().length > 0);

//                 setVideo(!!cameraTrackRef.current);
//                 setAudio(stream.getAudioTracks().length > 0);

//                 if (localVideoref.current) {
//                     localVideoref.current.srcObject = stream;
//                 }

//             } catch (error) {

//                 console.error("Media permission error:", error);

//                 if (!mounted) return;

//                 setVideoAvailable(false);
//                 setAudioAvailable(false);
//                 setVideo(false);
//                 setAudio(false);
//             }

//             if (navigator.mediaDevices?.getDisplayMedia) {
//                 setScreenAvailable(true);
//             }
//         };

//         initializeMedia();

//         return () => {
//             mounted = false;
//         };

//     }, []);

//     // UPDATE LOCAL VIDEO
//     useEffect(() => {

//         localStreamRef.current?.getVideoTracks().forEach(track => {
//             track.enabled = video;
//         });

//     }, [video]);

//     // UPDATE LOCAL AUDIO
//     useEffect(() => {

//         localStreamRef.current?.getAudioTracks().forEach(track => {
//             track.enabled = audio;
//         });

//     }, [audio]);

//     // UPDATE REMOTE VIDEO
//     useEffect(() => {

//         videoRef.current = videos;

//     }, [videos]);

//     // SAVE PARTICIPANTS TO DATABASE
//     const saveMeetingParticipants = async (participantData) => {

//         const names = [
//             ...new Set(
//                 Object.values(participantData)
//                     .filter(name =>
//                         typeof name === "string" && name.trim()
//                     )
//                     .map(name => name.trim())
//             )
//         ];

//         if (!names.length) return;

//         console.log("Saving meeting participants:", names);

//         try {

//             const response = await addToUserHistory(
//                 meetingCode,
//                 names
//             );

//             console.log("Meeting history saved:", response);

//         } catch (error) {

//             console.error(
//                 "Meeting history saving error:",
//                 error.response?.data || error.message
//             );
//         }
//     };

//     // WEBRTC SIGNALING
//     const gotMessageFromServer = async (fromId, message) => {

//         try {

//             const signal = JSON.parse(message);
//             const connection = connections.current[fromId];

//             if (!connection || fromId === socketIdRef.current) return;

//             if (signal.sdp) {

//                 await connection.setRemoteDescription(
//                     new RTCSessionDescription(signal.sdp)
//                 );

//                 if (signal.sdp.type === "offer") {

//                     const answer = await connection.createAnswer();

//                     await connection.setLocalDescription(answer);

//                     socketRef.current?.emit(
//                         "signal",
//                         fromId,
//                         JSON.stringify({
//                             sdp: connection.localDescription
//                         })
//                     );
//                 }
//             }

//             if (signal.ice) {

//                 await connection.addIceCandidate(
//                     new RTCIceCandidate(signal.ice)
//                 );
//             }

//         } catch (error) {

//             console.error("WebRTC signaling error:", error);
//         }
//     };

//     // CREATE PEER CONNECTION
//     const createPeerConnection = (participantId) => {

//         if (connections.current[participantId]) return;

//         const connection = new RTCPeerConnection(
//             peerConfigConnections
//         );

//         connections.current[participantId] = connection;

//         connection.onicecandidate = event => {

//             if (event.candidate) {

//                 socketRef.current?.emit(
//                     "signal",
//                     participantId,
//                     JSON.stringify({
//                         ice: event.candidate
//                     })
//                 );
//             }
//         };

//         connection.ontrack = event => {

//             const remoteStream = event.streams[0];

//             if (!remoteStream) return;

//             setVideos(previous => {

//                 const exists = previous.some(
//                     participant =>
//                         participant.socketId === participantId
//                 );

//                 const updated = exists
//                     ? previous.map(participant =>
//                         participant.socketId === participantId
//                             ? {
//                                 ...participant,
//                                 stream: remoteStream
//                             }
//                             : participant
//                     )
//                     : [
//                         ...previous,
//                         {
//                             socketId: participantId,
//                             stream: remoteStream
//                         }
//                     ];

//                 return updated;
//             });
//         };

//         const localStream = localStreamRef.current;

//         if (localStream) {

//             localStream.getTracks().forEach(track => {
//                 connection.addTrack(track, localStream);
//             });
//         }

//         return connection;
//     };

//     // CREATE OFFER
//     const createOffer = async (participantId) => {

//         try {

//             const connection = connections.current[participantId];

//             if (!connection) return;

//             const offer = await connection.createOffer();

//             await connection.setLocalDescription(offer);

//             socketRef.current?.emit(
//                 "signal",
//                 participantId,
//                 JSON.stringify({
//                     sdp: connection.localDescription
//                 })
//             );

//         } catch (error) {

//             console.error("Offer creation error:", error);
//         }
//     };

//     // SOCKET CONNECTION
//     const connectToSocketServer = () => {

//         socketRef.current = io(server, {
//             secure: window.location.protocol === "https:"
//         });

//         socketRef.current.on("signal", gotMessageFromServer);

//         socketRef.current.on("connect", () => {

//             socketIdRef.current = socketRef.current.id;

//             // PARTICIPANTS UPDATE
//             // Register listener BEFORE joining the meeting.
//             socketRef.current.on("participants-update", (data) => {

//                 console.log("Participants received:", data);

//                 setParticipants(data);

//                 saveMeetingParticipants(data);
//             });

//             // CHAT MESSAGE
//             socketRef.current.on("chat-message", addMessage);

//             // USER LEFT
//             socketRef.current.on("user-left", id => {

//                 connections.current[id]?.close();

//                 delete connections.current[id];

//                 setVideos(previous =>
//                     previous.filter(participant =>
//                         participant.socketId !== id
//                     )
//                 );
//             });

//             // USER JOINED
//             socketRef.current.on("user-joined", (id, clients) => {

//                 clients.forEach(participantId => {

//                     if (participantId === socketIdRef.current) return;

//                     createPeerConnection(participantId);
//                 });

//                 if (id === socketIdRef.current) {

//                     Object.keys(connections.current).forEach(createOffer);
//                 }
//             });

//             // JOIN MEETING AFTER REGISTERING ALL LISTENERS
//             socketRef.current.emit(
//                 "join-call",
//                 window.location.href,
//                 username.trim()
//             );

//         });

//         socketRef.current.on("connect_error", error => {

//             console.error("Socket connection error:", error);
//         });
//     };

//     // JOIN MEETING
//     const connect = () => {

//         if (!username.trim()) return;

//         setUsername(username.trim());

//         setAskForUsername(false);

//         connectToSocketServer();
//     };

//     // MICROPHONE CONTROL
//     const handleAudio = () => {

//         if (audioAvailable) {
//             setAudio(previous => !previous);
//         }
//     };

//     // CAMERA CONTROL
//     const handleVideo = () => {

//         if (videoAvailable) {
//             setVideo(previous => !previous);
//         }
//     };

//     // SCREEN SHARING
//     const handleScreen = async () => {

//         if (screen) {
//             stopScreenSharing();
//             return;
//         }

//         try {

//             const stream = await navigator.mediaDevices.getDisplayMedia({
//                 video: true,
//                 audio: true
//             });

//             const screenTrack = stream.getVideoTracks()[0];

//             if (!screenTrack) return;

//             screenTrackRef.current = screenTrack;

//             await Promise.all(
//                 Object.values(connections.current).map(connection => {

//                     const sender = connection.getSenders().find(
//                         item => item.track?.kind === "video"
//                     );

//                     return sender
//                         ? sender.replaceTrack(screenTrack)
//                         : Promise.resolve();
//                 })
//             );

//             if (localVideoref.current) {
//                 localVideoref.current.srcObject = stream;
//             }

//             setScreen(true);

//             screenTrack.onended = stopScreenSharing;

//         } catch (error) {

//             console.error("Screen sharing error:", error);
//         }
//     };

//     // STOP SCREEN SHARING
//     const stopScreenSharing = async () => {

//         const cameraTrack = cameraTrackRef.current;

//         if (screenTrackRef.current) {
//             screenTrackRef.current.stop();
//         }

//         if (cameraTrack) {

//             await Promise.all(
//                 Object.values(connections.current).map(connection => {

//                     const sender = connection.getSenders().find(
//                         item => item.track?.kind === "video"
//                     );

//                     return sender
//                         ? sender.replaceTrack(cameraTrack)
//                         : Promise.resolve();
//                 })
//             );

//             if (localVideoref.current && localStreamRef.current) {

//                 localVideoref.current.srcObject =
//                     localStreamRef.current;
//             }
//         }

//         screenTrackRef.current = null;

//         setScreen(false);
//     };

//     // END MEETING
//     const handleEndCall = () => {

//         Object.values(connections.current).forEach(connection => {
//             connection.close();
//         });

//         connections.current = {};

//         screenTrackRef.current?.stop();

//         localStreamRef.current?.getTracks().forEach(track => {
//             track.stop();
//         });

//         socketRef.current?.disconnect();

//         window.location.href = "/";
//     };

//     // CHAT
//     const openChat = () => {

//         setModal(true);

//         setNewMessages(0);
//     };

//     const closeChat = () => setModal(false);

//     const handleMessage = event => {

//         setMessage(event.target.value);
//     };

//     const addMessage = (data, sender, socketIdSender) => {

//         setMessages(previous => [
//             ...previous,
//             {
//                 sender,
//                 data
//             }
//         ]);

//         if (socketIdSender !== socketIdRef.current) {

//             setNewMessages(previous => previous + 1);
//         }
//     };

//     const sendMessage = () => {

//         if (!message.trim() || !socketRef.current?.connected) return;

//         socketRef.current.emit(
//             "chat-message",
//             message.trim(),
//             username
//         );

//         setMessage("");
//     };

//     // CLEANUP
//     useEffect(() => {

//         return () => {

//             Object.values(connections.current).forEach(connection => {
//                 connection.close();
//             });

//             connections.current = {};

//             socketRef.current?.disconnect();

//             screenTrackRef.current?.stop();

//             localStreamRef.current?.getTracks().forEach(track => {
//                 track.stop();
//             });
//         };

//     }, []);

//     // GET PARTICIPANT NAME
//     const getParticipantName = (socketId) => {

//         return participants[socketId] ||
//             `Participant ${socketId.slice(0, 6)}`;
//     };

//     // VIDEO ELEMENT
//     const renderVideo = (stream, className, muted = false) => (

//         <video
//             autoPlay
//             playsInline
//             muted={muted}
//             className={className}
//             ref={element => {

//                 if (
//                     element &&
//                     stream &&
//                     element.srcObject !== stream
//                 ) {
//                     element.srcObject = stream;
//                 }
//             }}
//         />
//     );

//     // UI
//     return (

//         <div className={styles.appContainer}>

//             {askForUsername ? (

//                 <div className={styles.lobbyWrapper}>

//                     <div className={styles.lobbyCard}>

//                         <div className={styles.brand}>
//                             <VideocamIcon />
//                             <span>MeetSpace</span>
//                         </div>

//                         <div className={styles.lobbyContent}>

//                             <span className={styles.eyebrow}>
//                                 VIDEO CONFERENCING
//                             </span>

//                             <h1>
//                                 Connect with anyone, anywhere.
//                             </h1>

//                             <p>
//                                 Join your meeting and collaborate with your team
//                                 in real time.
//                             </p>

//                             <TextField
//                                 fullWidth
//                                 label="Your display name"
//                                 value={username}
//                                 onChange={event =>
//                                     setUsername(event.target.value)
//                                 }
//                                 variant="outlined"
//                                 className={styles.usernameInput}
//                                 onKeyDown={event => {

//                                     if (event.key === "Enter") connect();
//                                 }}
//                                 sx={{
//                                     marginBottom: "18px",
//                                     "& .MuiOutlinedInput-root": {
//                                         backgroundColor: "#0f1628",
//                                         borderRadius: "12px",
//                                         color: "#ffffff",
//                                         "& fieldset": {
//                                             borderColor: "#34405a"
//                                         },
//                                         "&:hover fieldset": {
//                                             borderColor: "#818cf8"
//                                         },
//                                         "&.Mui-focused fieldset": {
//                                             borderColor: "#818cf8"
//                                         }
//                                     },
//                                     "& .MuiInputBase-input": {
//                                         color: "#ffffff",
//                                         WebkitTextFillColor: "#ffffff",
//                                         caretColor: "#ffffff",
//                                         fontSize: "15px"
//                                     },
//                                     "& .MuiInputLabel-root": {
//                                         color: "#a5b4fc"
//                                     },
//                                     "& .MuiInputLabel-root.Mui-focused": {
//                                         color: "#818cf8"
//                                     }
//                                 }}
//                             />

//                             <Button
//                                 fullWidth
//                                 variant="contained"
//                                 onClick={connect}
//                                 disabled={!username.trim()}
//                                 className={styles.joinButton}
//                             >
//                                 Join Meeting
//                             </Button>

//                         </div>

//                         <div className={styles.previewContainer}>

//                             <video
//                                 ref={localVideoref}
//                                 autoPlay
//                                 muted
//                                 playsInline
//                                 className={styles.previewVideo}
//                             />

//                             {!videoAvailable && (

//                                 <div className={styles.previewPlaceholder}>
//                                     <VideocamOffIcon />
//                                     <span>Camera unavailable</span>
//                                 </div>
//                             )}

//                             <span className={styles.previewLabel}>
//                                 <span className={styles.liveDot}></span>
//                                 Camera Preview
//                             </span>

//                         </div>

//                         <div className={styles.lobbyFooter}>
//                             Secure video meetings · Real-time collaboration
//                         </div>

//                     </div>

//                 </div>

//             ) : (

//                 <div className={styles.meetingContainer}>

//                     <header className={styles.meetingHeader}>

//                         <div className={styles.brand}>
//                             <VideocamIcon />
//                             <span>MeetSpace</span>
//                         </div>

//                         <div className={styles.meetingInfo}>
//                             <span className={styles.liveDot}></span>
//                             Live Meeting
//                         </div>

//                         <div className={styles.userInfo}>
//                             {username}
//                         </div>

//                     </header>

//                     <main className={styles.meetingMain}>

//                         <section className={styles.conferenceArea}>

//                             <div className={styles.mainVideoCard}>

//                                 {videos.length > 0
//                                     ? renderVideo(
//                                         videos[0].stream,
//                                         styles.mainVideo
//                                     )
//                                     : renderVideo(
//                                         localStreamRef.current,
//                                         styles.mainVideo,
//                                         true
//                                     )
//                                 }

//                                 {videos.length === 0 && !video && !screen && (

//                                     <div className={styles.mainCameraOff}>
//                                         <VideocamOffIcon />
//                                         <span>Camera is off</span>
//                                     </div>
//                                 )}

//                                 <div className={styles.videoName}>
//                                     {videos.length > 0
//                                         ? getParticipantName(videos[0].socketId)
//                                         : `${username} (You)`
//                                     }
//                                 </div>

//                             </div>

//                             <div className={styles.participantStrip}>

//                                 {videos.length > 0 && (

//                                     <div className={styles.participantTile}>

//                                         {renderVideo(
//                                             localStreamRef.current,
//                                             styles.tileVideo,
//                                             true
//                                         )}

//                                         {!video && !screen && (

//                                             <div className={styles.tileCameraOff}>
//                                                 <VideocamOffIcon />
//                                             </div>
//                                         )}

//                                         <span className={styles.tileName}>
//                                             {username} (You)
//                                         </span>

//                                     </div>
//                                 )}

//                                 {videos.slice(1).map(participant => (

//                                     <div
//                                         className={styles.participantTile}
//                                         key={participant.socketId}
//                                     >

//                                         {renderVideo(
//                                             participant.stream,
//                                             styles.tileVideo
//                                         )}

//                                         <span className={styles.tileName}>
//                                             {getParticipantName(
//                                                 participant.socketId
//                                             )}
//                                         </span>

//                                     </div>
//                                 ))}

//                             </div>

//                         </section>

//                         {showModal && (

//                             <aside className={styles.chatSidebar}>

//                                 <div className={styles.chatHeader}>

//                                     <div>
//                                         <h3>Meeting Chat</h3>
//                                         <p>{messages.length} messages</p>
//                                     </div>

//                                     <IconButton
//                                         onClick={closeChat}
//                                         className={styles.closeChat}
//                                     >
//                                         ×
//                                     </IconButton>

//                                 </div>

//                                 <div className={styles.chatMessages}>

//                                     {messages.length > 0 ? (

//                                         messages.map((item, index) => (

//                                             <div
//                                                 key={index}
//                                                 className={
//                                                     item.sender === username
//                                                         ? styles.ownMessage
//                                                         : styles.otherMessage
//                                                 }
//                                             >
//                                                 <span>{item.sender}</span>
//                                                 <p>{item.data}</p>
//                                             </div>
//                                         ))

//                                     ) : (

//                                         <div className={styles.emptyChat}>
//                                             <ChatIcon />
//                                             <p>No messages yet</p>
//                                             <span>
//                                                 Start the conversation!
//                                             </span>
//                                         </div>
//                                     )}

//                                 </div>

//                                 <div className={styles.chatInput}>

//                                     <TextField
//                                         fullWidth
//                                         size="small"
//                                         placeholder="Type a message..."
//                                         value={message}
//                                         onChange={handleMessage}
//                                         onKeyDown={event => {

//                                             if (event.key === "Enter") {
//                                                 sendMessage();
//                                             }
//                                         }}
//                                     />

//                                     <Button
//                                         variant="contained"
//                                         onClick={sendMessage}
//                                         disabled={!message.trim()}
//                                     >
//                                         Send
//                                     </Button>

//                                 </div>

//                             </aside>
//                         )}

//                     </main>

//                     <footer className={styles.controlBar}>

//                         <div className={styles.controlGroup}>

//                             <IconButton
//                                 onClick={handleAudio}
//                                 disabled={!audioAvailable}
//                                 className={`${styles.controlButton} ${!audio ? styles.controlOff : ""}`}
//                                 title="Toggle microphone"
//                             >
//                                 {audio ? <MicIcon /> : <MicOffIcon />}
//                             </IconButton>

//                             <IconButton
//                                 onClick={handleVideo}
//                                 disabled={!videoAvailable}
//                                 className={`${styles.controlButton} ${!video ? styles.controlOff : ""}`}
//                                 title="Toggle camera"
//                             >
//                                 {video ? <VideocamIcon /> : <VideocamOffIcon />}
//                             </IconButton>

//                             {screenAvailable && (

//                                 <IconButton
//                                     onClick={handleScreen}
//                                     className={`${styles.controlButton} ${screen ? styles.controlActive : ""}`}
//                                     title="Share screen"
//                                 >
//                                     {screen
//                                         ? <StopScreenShareIcon />
//                                         : <ScreenShareIcon />
//                                     }
//                                 </IconButton>
//                             )}

//                             <Badge
//                                 badgeContent={newMessages}
//                                 color="error"
//                                 invisible={!newMessages}
//                             >
//                                 <IconButton
//                                     onClick={openChat}
//                                     className={`${styles.controlButton} ${showModal ? styles.controlActive : ""}`}
//                                     title="Open chat"
//                                 >
//                                     <ChatIcon />
//                                 </IconButton>
//                             </Badge>

//                             <IconButton
//                                 onClick={handleEndCall}
//                                 className={styles.endCallButton}
//                                 title="End meeting"
//                             >
//                                 <CallEndIcon />
//                             </IconButton>

//                         </div>

//                         <div className={styles.controlFooterText}>
//                             Meeting in progress
//                         </div>

//                     </footer>

//                 </div>
//             )}

//         </div>
//     );
// }


// import React, {
//     useEffect,
//     useRef,
//     useState,
//     useContext
// } from "react";

// import io from "socket.io-client";

// import {
//     Badge,
//     IconButton,
//     TextField,
//     Button
// } from "@mui/material";

// import VideocamIcon from "@mui/icons-material/Videocam";
// import VideocamOffIcon from "@mui/icons-material/VideocamOff";
// import CallEndIcon from "@mui/icons-material/CallEnd";
// import MicIcon from "@mui/icons-material/Mic";
// import MicOffIcon from "@mui/icons-material/MicOff";
// import ScreenShareIcon from "@mui/icons-material/ScreenShare";
// import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
// import ChatIcon from "@mui/icons-material/Chat";

// import styles from "../styles/videoComponent.module.css";
// import server from "../environment";
// import { AuthContext } from "../contexts/AuthContext";


// const peerConfigConnections = {
//     iceServers: [
//         { urls: "stun:stun.l.google.com:19302" }
//     ]
// };


// export default function VideoMeetComponent() {

//     // REFS
//     const socketRef = useRef(null);
//     const socketIdRef = useRef(null);
//     const localVideoref = useRef(null);
//     const videoRef = useRef([]);
//     const connections = useRef({});
//     const localStreamRef = useRef(null);
//     const cameraTrackRef = useRef(null);
//     const screenTrackRef = useRef(null);

//     // PREVENT DUPLICATE HISTORY REQUESTS
//     const historySavedRef = useRef(false);

//     // AUTH CONTEXT
//     const { addToUserHistory } = useContext(AuthContext);


//     // STATES
//     const [videoAvailable, setVideoAvailable] = useState(true);
//     const [audioAvailable, setAudioAvailable] = useState(true);
//     const [screenAvailable, setScreenAvailable] = useState(false);

//     const [video, setVideo] = useState(true);
//     const [audio, setAudio] = useState(true);
//     const [screen, setScreen] = useState(false);

//     const [showModal, setModal] = useState(false);
//     const [messages, setMessages] = useState([]);
//     const [message, setMessage] = useState("");
//     const [newMessages, setNewMessages] = useState(0);

//     const [askForUsername, setAskForUsername] = useState(true);
//     const [username, setUsername] = useState("");
//     const [videos, setVideos] = useState([]);
//     const [participants, setParticipants] = useState({});


//     // MEETING CODE
//     const meetingCode = decodeURIComponent(
//         window.location.pathname.substring(1)
//     );


//     // INITIAL MEDIA PERMISSIONS
//     useEffect(() => {

//         let mounted = true;

//         const initializeMedia = async () => {

//             try {

//                 const stream =
//                     await navigator.mediaDevices.getUserMedia({
//                         video: true,
//                         audio: true
//                     });

//                 if (!mounted) {

//                     stream.getTracks().forEach(track => track.stop());

//                     return;
//                 }

//                 localStreamRef.current = stream;
//                 window.localStream = stream;

//                 cameraTrackRef.current =
//                     stream.getVideoTracks()[0] || null;

//                 setVideoAvailable(!!cameraTrackRef.current);

//                 setAudioAvailable(
//                     stream.getAudioTracks().length > 0
//                 );

//                 setVideo(!!cameraTrackRef.current);

//                 setAudio(
//                     stream.getAudioTracks().length > 0
//                 );

//                 if (localVideoref.current) {

//                     localVideoref.current.srcObject = stream;

//                 }

//             } catch (error) {

//                 console.error("Media permission error:", error);

//                 if (!mounted) return;

//                 setVideoAvailable(false);
//                 setAudioAvailable(false);
//                 setVideo(false);
//                 setAudio(false);
//             }

//             if (navigator.mediaDevices?.getDisplayMedia) {

//                 setScreenAvailable(true);

//             }
//         };

//         initializeMedia();

//         return () => {

//             mounted = false;

//         };

//     }, []);


//     // UPDATE LOCAL VIDEO
//     useEffect(() => {

//         localStreamRef.current?.getVideoTracks().forEach(track => {

//             track.enabled = video;

//         });

//     }, [video]);


//     // UPDATE LOCAL AUDIO
//     useEffect(() => {

//         localStreamRef.current?.getAudioTracks().forEach(track => {

//             track.enabled = audio;

//         });

//     }, [audio]);


//     // UPDATE REMOTE VIDEO
//     useEffect(() => {

//         videoRef.current = videos;

//     }, [videos]);


//     // SAVE MEETING TO EACH USER'S PERSONAL HISTORY
//     const saveMeetingParticipants = async (participantData) => {

//         const names = [
//             ...new Set(
//                 Object.values(participantData || {})
//                     .filter(name =>
//                         typeof name === "string" && name.trim()
//                     )
//                     .map(name => name.trim())
//             )
//         ];

//         // Ensure this user is actually present in the meeting.
//         if (!names.includes(username.trim())) {
//             return;
//         }

//         if (!names.length) return;

//         console.log("Saving meeting for:", username);
//         console.log("Meeting participants:", names);

//         try {

//             const response = await addToUserHistory(
//                 meetingCode,
//                 names
//             );

//             console.log(
//                 "Personal meeting history saved:",
//                 response
//             );

//         } catch (error) {

//             console.error(
//                 "Meeting history saving error:",
//                 error.response?.data || error.message
//             );

//         }
//     };


//     // WEBRTC SIGNALING
//     const gotMessageFromServer = async (fromId, message) => {

//         try {

//             const signal = JSON.parse(message);

//             const connection = connections.current[fromId];

//             if (!connection || fromId === socketIdRef.current) {
//                 return;
//             }

//             if (signal.sdp) {

//                 await connection.setRemoteDescription(
//                     new RTCSessionDescription(signal.sdp)
//                 );

//                 if (signal.sdp.type === "offer") {

//                     const answer = await connection.createAnswer();

//                     await connection.setLocalDescription(answer);

//                     socketRef.current?.emit(
//                         "signal",
//                         fromId,
//                         JSON.stringify({
//                             sdp: connection.localDescription
//                         })
//                     );

//                 }
//             }

//             if (signal.ice) {

//                 await connection.addIceCandidate(
//                     new RTCIceCandidate(signal.ice)
//                 );

//             }

//         } catch (error) {

//             console.error("WebRTC signaling error:", error);

//         }
//     };


//     // CREATE PEER CONNECTION
//     const createPeerConnection = (participantId) => {

//         if (connections.current[participantId]) return;

//         const connection = new RTCPeerConnection(
//             peerConfigConnections
//         );

//         connections.current[participantId] = connection;

//         connection.onicecandidate = event => {

//             if (event.candidate) {

//                 socketRef.current?.emit(
//                     "signal",
//                     participantId,
//                     JSON.stringify({
//                         ice: event.candidate
//                     })
//                 );

//             }

//         };

//         connection.ontrack = event => {

//             const remoteStream = event.streams[0];

//             if (!remoteStream) return;

//             setVideos(previous => {

//                 const exists = previous.some(
//                     participant =>
//                         participant.socketId === participantId
//                 );

//                 const updated = exists

//                     ? previous.map(participant =>
//                         participant.socketId === participantId
//                             ? {
//                                 ...participant,
//                                 stream: remoteStream
//                             }
//                             : participant
//                     )

//                     : [
//                         ...previous,
//                         {
//                             socketId: participantId,
//                             stream: remoteStream
//                         }
//                     ];

//                 return updated;

//             });

//         };

//         const localStream = localStreamRef.current;

//         if (localStream) {

//             localStream.getTracks().forEach(track => {

//                 connection.addTrack(track, localStream);

//             });

//         }

//         return connection;
//     };


//     // CREATE OFFER
//     const createOffer = async (participantId) => {

//         try {

//             const connection = connections.current[participantId];

//             if (!connection) return;

//             const offer = await connection.createOffer();

//             await connection.setLocalDescription(offer);

//             socketRef.current?.emit(
//                 "signal",
//                 participantId,
//                 JSON.stringify({
//                     sdp: connection.localDescription
//                 })
//             );

//         } catch (error) {

//             console.error("Offer creation error:", error);

//         }
//     };


//     // SOCKET CONNECTION
//     const connectToSocketServer = () => {

//         socketRef.current = io(server, {
//             secure: window.location.protocol === "https:"
//         });

//         socketRef.current.on("signal", gotMessageFromServer);


//         socketRef.current.on("connect", () => {

//             socketIdRef.current = socketRef.current.id;

//             console.log(
//                 "Connected to meeting server:",
//                 socketIdRef.current
//             );


//             // PARTICIPANTS UPDATE
//             socketRef.current.on(
//                 "participants-update",
//                 (data) => {

//                     console.log("Participants received:", data);

//                     setParticipants(data);

//                     // Each logged-in participant saves their own history.
//                     saveMeetingParticipants(data);

//                 }
//             );


//             // CHAT MESSAGE
//             socketRef.current.on("chat-message", addMessage);


//             // USER LEFT
//             socketRef.current.on("user-left", id => {

//                 connections.current[id]?.close();

//                 delete connections.current[id];

//                 setVideos(previous =>
//                     previous.filter(
//                         participant =>
//                             participant.socketId !== id
//                     )
//                 );

//             });


//             // USER JOINED
//             socketRef.current.on(
//                 "user-joined",
//                 (id, clients) => {

//                     clients.forEach(participantId => {

//                         if (participantId === socketIdRef.current) {
//                             return;
//                         }

//                         createPeerConnection(participantId);

//                     });

//                     if (id === socketIdRef.current) {

//                         Object.keys(connections.current).forEach(
//                             createOffer
//                         );

//                     }

//                 }
//             );


//             // JOIN MEETING
//             socketRef.current.emit(
//                 "join-call",
//                 window.location.href,
//                 username.trim()
//             );

//         });


//         socketRef.current.on("connect_error", error => {

//             console.error(
//                 "Socket connection error:",
//                 error
//             );

//         });

//     };


//     // JOIN MEETING
//     const connect = () => {

//         const name = username.trim();

//         if (!name) return;

//         setUsername(name);

//         setAskForUsername(false);

//         historySavedRef.current = false;

//         connectToSocketServer();

//     };


//     // MICROPHONE CONTROL
//     const handleAudio = () => {

//         if (audioAvailable) {

//             setAudio(previous => !previous);

//         }

//     };


//     // CAMERA CONTROL
//     const handleVideo = () => {

//         if (videoAvailable) {

//             setVideo(previous => !previous);

//         }

//     };


//     // SCREEN SHARING
//     const handleScreen = async () => {

//         if (screen) {

//             stopScreenSharing();

//             return;
//         }

//         try {

//             const stream =
//                 await navigator.mediaDevices.getDisplayMedia({
//                     video: true,
//                     audio: true
//                 });

//             const screenTrack = stream.getVideoTracks()[0];

//             if (!screenTrack) return;

//             screenTrackRef.current = screenTrack;

//             await Promise.all(
//                 Object.values(connections.current).map(connection => {

//                     const sender = connection.getSenders().find(
//                         item => item.track?.kind === "video"
//                     );

//                     return sender
//                         ? sender.replaceTrack(screenTrack)
//                         : Promise.resolve();

//                 })
//             );

//             if (localVideoref.current) {

//                 localVideoref.current.srcObject = stream;

//             }

//             setScreen(true);

//             screenTrack.onended = stopScreenSharing;

//         } catch (error) {

//             console.error("Screen sharing error:", error);

//         }

//     };


//     // STOP SCREEN SHARING
//     const stopScreenSharing = async () => {

//         const cameraTrack = cameraTrackRef.current;

//         if (screenTrackRef.current) {

//             screenTrackRef.current.stop();

//         }

//         if (cameraTrack) {

//             await Promise.all(
//                 Object.values(connections.current).map(connection => {

//                     const sender = connection.getSenders().find(
//                         item => item.track?.kind === "video"
//                     );

//                     return sender
//                         ? sender.replaceTrack(cameraTrack)
//                         : Promise.resolve();

//                 })
//             );

//             if (localVideoref.current && localStreamRef.current) {

//                 localVideoref.current.srcObject =
//                     localStreamRef.current;

//             }

//         }

//         screenTrackRef.current = null;

//         setScreen(false);

//     };


//     // END MEETING
//     const handleEndCall = () => {

//         Object.values(connections.current).forEach(connection => {

//             connection.close();

//         });

//         connections.current = {};

//         screenTrackRef.current?.stop();

//         localStreamRef.current?.getTracks().forEach(track => {

//             track.stop();

//         });

//         socketRef.current?.disconnect();

//         window.location.href = "/";

//     };


//     // CHAT
//     const openChat = () => {

//         setModal(true);

//         setNewMessages(0);

//     };

//     const closeChat = () => setModal(false);


//     const handleMessage = event => {

//         setMessage(event.target.value);

//     };


//     const addMessage = (data, sender, socketIdSender) => {

//         setMessages(previous => [
//             ...previous,
//             {
//                 sender,
//                 data
//             }
//         ]);

//         if (socketIdSender !== socketIdRef.current) {

//             setNewMessages(previous => previous + 1);

//         }

//     };


//     const sendMessage = () => {

//         if (!message.trim() || !socketRef.current?.connected) {
//             return;
//         }

//         socketRef.current.emit(
//             "chat-message",
//             message.trim(),
//             username
//         );

//         setMessage("");

//     };


//     // CLEANUP
//     useEffect(() => {

//         return () => {

//             Object.values(connections.current).forEach(connection => {

//                 connection.close();

//             });

//             connections.current = {};

//             socketRef.current?.disconnect();

//             screenTrackRef.current?.stop();

//             localStreamRef.current?.getTracks().forEach(track => {

//                 track.stop();

//             });

//         };

//     }, []);


//     // GET PARTICIPANT NAME
//     const getParticipantName = (socketId) => {

//         return participants[socketId] ||
//             `Participant ${socketId.slice(0, 6)}`;

//     };


//     // VIDEO ELEMENT
//     const renderVideo = (stream, className, muted = false) => (

//         <video
//             autoPlay
//             playsInline
//             muted={muted}
//             className={className}
//             ref={element => {

//                 if (
//                     element &&
//                     stream &&
//                     element.srcObject !== stream
//                 ) {

//                     element.srcObject = stream;

//                 }

//             }}
//         />

//     );


//     // UI
//     return (

//         <div className={styles.appContainer}>

//             {askForUsername ? (

//                 <div className={styles.lobbyWrapper}>

//                     <div className={styles.lobbyCard}>

//                         <div className={styles.brand}>
//                             <VideocamIcon />
//                             <span>MeetSpace</span>
//                         </div>

//                         <div className={styles.lobbyContent}>

//                             <span className={styles.eyebrow}>
//                                 VIDEO CONFERENCING
//                             </span>

//                             <h1>
//                                 Connect with anyone, anywhere.
//                             </h1>

//                             <p>
//                                 Join your meeting and collaborate with your team
//                                 in real time.
//                             </p>

//                             <TextField
//                                 fullWidth
//                                 label="Your display name"
//                                 value={username}
//                                 onChange={event =>
//                                     setUsername(event.target.value)
//                                 }
//                                 variant="outlined"
//                                 className={styles.usernameInput}
//                                 onKeyDown={event => {

//                                     if (event.key === "Enter") {
//                                         connect();
//                                     }

//                                 }}
//                                 sx={{
//                                     marginBottom: "18px",
//                                     "& .MuiOutlinedInput-root": {
//                                         backgroundColor: "#0f1628",
//                                         borderRadius: "12px",
//                                         color: "#ffffff",
//                                         "& fieldset": {
//                                             borderColor: "#34405a"
//                                         },
//                                         "&:hover fieldset": {
//                                             borderColor: "#818cf8"
//                                         },
//                                         "&.Mui-focused fieldset": {
//                                             borderColor: "#818cf8"
//                                         }
//                                     },
//                                     "& .MuiInputBase-input": {
//                                         color: "#ffffff",
//                                         WebkitTextFillColor: "#ffffff",
//                                         caretColor: "#ffffff",
//                                         fontSize: "15px"
//                                     },
//                                     "& .MuiInputLabel-root": {
//                                         color: "#a5b4fc"
//                                     },
//                                     "& .MuiInputLabel-root.Mui-focused": {
//                                         color: "#818cf8"
//                                     }
//                                 }}
//                             />

//                             <Button
//                                 fullWidth
//                                 variant="contained"
//                                 onClick={connect}
//                                 disabled={!username.trim()}
//                                 className={styles.joinButton}
//                             >
//                                 Join Meeting
//                             </Button>

//                         </div>

//                         <div className={styles.previewContainer}>

//                             <video
//                                 ref={localVideoref}
//                                 autoPlay
//                                 muted
//                                 playsInline
//                                 className={styles.previewVideo}
//                             />

//                             {!videoAvailable && (

//                                 <div className={styles.previewPlaceholder}>
//                                     <VideocamOffIcon />
//                                     <span>Camera unavailable</span>
//                                 </div>

//                             )}

//                             <span className={styles.previewLabel}>
//                                 <span className={styles.liveDot}></span>
//                                 Camera Preview
//                             </span>

//                         </div>

//                         <div className={styles.lobbyFooter}>
//                             Secure video meetings · Real-time collaboration
//                         </div>

//                     </div>

//                 </div>

//             ) : (

//                 <div className={styles.meetingContainer}>

//                     <header className={styles.meetingHeader}>

//                         <div className={styles.brand}>
//                             <VideocamIcon />
//                             <span>MeetSpace</span>
//                         </div>

//                         <div className={styles.meetingInfo}>
//                             <span className={styles.liveDot}></span>
//                             Live Meeting
//                         </div>

//                         <div className={styles.userInfo}>
//                             {username}
//                         </div>

//                     </header>

//                     <main className={styles.meetingMain}>

//                         <section className={styles.conferenceArea}>

//                             <div className={styles.mainVideoCard}>

//                                 {videos.length > 0

//                                     ? renderVideo(
//                                         videos[0].stream,
//                                         styles.mainVideo
//                                     )

//                                     : renderVideo(
//                                         localStreamRef.current,
//                                         styles.mainVideo,
//                                         true
//                                     )
//                                 }

//                                 {videos.length === 0 &&
//                                     !video &&
//                                     !screen && (

//                                         <div className={styles.mainCameraOff}>
//                                             <VideocamOffIcon />
//                                             <span>Camera is off</span>
//                                         </div>

//                                     )}

//                                 <div className={styles.videoName}>

//                                     {videos.length > 0

//                                         ? getParticipantName(
//                                             videos[0].socketId
//                                         )

//                                         : `${username} (You)`

//                                     }

//                                 </div>

//                             </div>


//                             <div className={styles.participantStrip}>

//                                 {videos.length > 0 && (

//                                     <div className={styles.participantTile}>

//                                         {renderVideo(
//                                             localStreamRef.current,
//                                             styles.tileVideo,
//                                             true
//                                         )}

//                                         {!video && !screen && (

//                                             <div className={styles.tileCameraOff}>
//                                                 <VideocamOffIcon />
//                                             </div>

//                                         )}

//                                         <span className={styles.tileName}>
//                                             {username} (You)
//                                         </span>

//                                     </div>

//                                 )}


//                                 {videos.slice(1).map(participant => (

//                                     <div
//                                         className={styles.participantTile}
//                                         key={participant.socketId}
//                                     >

//                                         {renderVideo(
//                                             participant.stream,
//                                             styles.tileVideo
//                                         )}

//                                         <span className={styles.tileName}>
//                                             {getParticipantName(
//                                                 participant.socketId
//                                             )}
//                                         </span>

//                                     </div>

//                                 ))}

//                             </div>

//                         </section>


//                         {showModal && (

//                             <aside className={styles.chatSidebar}>

//                                 <div className={styles.chatHeader}>

//                                     <div>
//                                         <h3>Meeting Chat</h3>
//                                         <p>{messages.length} messages</p>
//                                     </div>

//                                     <IconButton
//                                         onClick={closeChat}
//                                         className={styles.closeChat}
//                                     >
//                                         ×
//                                     </IconButton>

//                                 </div>


//                                 <div className={styles.chatMessages}>

//                                     {messages.length > 0 ? (

//                                         messages.map((item, index) => (

//                                             <div
//                                                 key={index}
//                                                 className={
//                                                     item.sender === username
//                                                         ? styles.ownMessage
//                                                         : styles.otherMessage
//                                                 }
//                                             >

//                                                 <span>{item.sender}</span>

//                                                 <p>{item.data}</p>

//                                             </div>

//                                         ))

//                                     ) : (

//                                         <div className={styles.emptyChat}>
//                                             <ChatIcon />
//                                             <p>No messages yet</p>
//                                             <span>
//                                                 Start the conversation!
//                                             </span>
//                                         </div>

//                                     )}

//                                 </div>


//                                 <div className={styles.chatInput}>

//                                     <TextField
//                                         fullWidth
//                                         size="small"
//                                         placeholder="Type a message..."
//                                         value={message}
//                                         onChange={handleMessage}
//                                         onKeyDown={event => {

//                                             if (event.key === "Enter") {
//                                                 sendMessage();
//                                             }

//                                         }}
//                                     />

//                                     <Button
//                                         variant="contained"
//                                         onClick={sendMessage}
//                                         disabled={!message.trim()}
//                                     >
//                                         Send
//                                     </Button>

//                                 </div>

//                             </aside>

//                         )}

//                     </main>


//                     <footer className={styles.controlBar}>

//                         <div className={styles.controlGroup}>

//                             <IconButton
//                                 onClick={handleAudio}
//                                 disabled={!audioAvailable}
//                                 className={`${styles.controlButton} ${!audio ? styles.controlOff : ""}`}
//                                 title="Toggle microphone"
//                             >
//                                 {audio ? <MicIcon /> : <MicOffIcon />}
//                             </IconButton>


//                             <IconButton
//                                 onClick={handleVideo}
//                                 disabled={!videoAvailable}
//                                 className={`${styles.controlButton} ${!video ? styles.controlOff : ""}`}
//                                 title="Toggle camera"
//                             >
//                                 {video ? <VideocamIcon /> : <VideocamOffIcon />}
//                             </IconButton>


//                             {screenAvailable && (

//                                 <IconButton
//                                     onClick={handleScreen}
//                                     className={`${styles.controlButton} ${screen ? styles.controlActive : ""}`}
//                                     title="Share screen"
//                                 >
//                                     {screen
//                                         ? <StopScreenShareIcon />
//                                         : <ScreenShareIcon />
//                                     }
//                                 </IconButton>

//                             )}


//                             <Badge
//                                 badgeContent={newMessages}
//                                 color="error"
//                                 invisible={!newMessages}
//                             >

//                                 <IconButton
//                                     onClick={openChat}
//                                     className={`${styles.controlButton} ${showModal ? styles.controlActive : ""}`}
//                                     title="Open chat"
//                                 >
//                                     <ChatIcon />
//                                 </IconButton>

//                             </Badge>


//                             <IconButton
//                                 onClick={handleEndCall}
//                                 className={styles.endCallButton}
//                                 title="End meeting"
//                             >
//                                 <CallEndIcon />
//                             </IconButton>

//                         </div>


//                         <div className={styles.controlFooterText}>
//                             Meeting in progress
//                         </div>

//                     </footer>

//                 </div>

//             )}

//         </div>

//     );
// }




// import React, {
//     useEffect,
//     useRef,
//     useState,
//     useContext
// } from "react";

// import io from "socket.io-client";

// import {
//     Badge,
//     IconButton,
//     TextField,
//     Button
// } from "@mui/material";

// import { useNavigate } from "react-router-dom";

// import VideocamIcon from "@mui/icons-material/Videocam";
// import VideocamOffIcon from "@mui/icons-material/VideocamOff";
// import CallEndIcon from "@mui/icons-material/CallEnd";
// import MicIcon from "@mui/icons-material/Mic";
// import MicOffIcon from "@mui/icons-material/MicOff";
// import ScreenShareIcon from "@mui/icons-material/ScreenShare";
// import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
// import ChatIcon from "@mui/icons-material/Chat";

// import styles from "../styles/videoComponent.module.css";
// import server from "../environment";
// import { AuthContext } from "../contexts/AuthContext";


// const peerConfigConnections = {
//     iceServers: [
//         { urls: "stun:stun.l.google.com:19302" }
//     ]
// };


// export default function VideoMeetComponent() {

//     // NAVIGATION
//     const navigate = useNavigate();

//     // REFS
//     const socketRef = useRef(null);
//     const socketIdRef = useRef(null);
//     const localVideoref = useRef(null);
//     const videoRef = useRef([]);
//     const connections = useRef({});
//     const localStreamRef = useRef(null);
//     const cameraTrackRef = useRef(null);
//     const screenTrackRef = useRef(null);

//     // AUTH CONTEXT
//     const { addToUserHistory } = useContext(AuthContext);


//     // STATES
//     const [videoAvailable, setVideoAvailable] = useState(true);
//     const [audioAvailable, setAudioAvailable] = useState(true);
//     const [screenAvailable, setScreenAvailable] = useState(false);

//     const [video, setVideo] = useState(true);
//     const [audio, setAudio] = useState(true);
//     const [screen, setScreen] = useState(false);

//     const [showModal, setModal] = useState(false);
//     const [messages, setMessages] = useState([]);
//     const [message, setMessage] = useState("");
//     const [newMessages, setNewMessages] = useState(0);

//     const [askForUsername, setAskForUsername] = useState(true);
//     const [username, setUsername] = useState("");
//     const [videos, setVideos] = useState([]);
//     const [participants, setParticipants] = useState({});


//     // MEETING CODE
//     const meetingCode = decodeURIComponent(
//         window.location.pathname.substring(1)
//     );


//     // INITIAL MEDIA PERMISSIONS
//     useEffect(() => {

//         let mounted = true;

//         const initializeMedia = async () => {

//             try {

//                 const stream =
//                     await navigator.mediaDevices.getUserMedia({
//                         video: true,
//                         audio: true
//                     });

//                 if (!mounted) {

//                     stream.getTracks().forEach(track => track.stop());

//                     return;
//                 }

//                 localStreamRef.current = stream;
//                 window.localStream = stream;

//                 cameraTrackRef.current =
//                     stream.getVideoTracks()[0] || null;

//                 setVideoAvailable(!!cameraTrackRef.current);

//                 setAudioAvailable(
//                     stream.getAudioTracks().length > 0
//                 );

//                 setVideo(!!cameraTrackRef.current);

//                 setAudio(
//                     stream.getAudioTracks().length > 0
//                 );

//                 if (localVideoref.current) {

//                     localVideoref.current.srcObject = stream;

//                 }

//             } catch (error) {

//                 console.error("Media permission error:", error);

//                 if (!mounted) return;

//                 setVideoAvailable(false);
//                 setAudioAvailable(false);
//                 setVideo(false);
//                 setAudio(false);
//             }

//             if (navigator.mediaDevices?.getDisplayMedia) {

//                 setScreenAvailable(true);

//             }
//         };

//         initializeMedia();

//         return () => {

//             mounted = false;

//         };

//     }, []);


//     // UPDATE LOCAL VIDEO
//     useEffect(() => {

//         localStreamRef.current?.getVideoTracks().forEach(track => {

//             track.enabled = video;

//         });

//     }, [video]);


//     // UPDATE LOCAL AUDIO
//     useEffect(() => {

//         localStreamRef.current?.getAudioTracks().forEach(track => {

//             track.enabled = audio;

//         });

//     }, [audio]);


//     // UPDATE REMOTE VIDEO
//     useEffect(() => {

//         videoRef.current = videos;

//     }, [videos]);


//     // SAVE MEETING TO PERSONAL HISTORY
//     const saveMeetingParticipants = async (participantData) => {

//         const names = [
//             ...new Set(
//                 Object.values(participantData || {})
//                     .filter(name =>
//                         typeof name === "string" && name.trim()
//                     )
//                     .map(name => name.trim())
//             )
//         ];

//         if (!names.includes(username.trim())) {
//             return;
//         }

//         if (!names.length) return;

//         console.log("Saving meeting for:", username);
//         console.log("Meeting participants:", names);

//         try {

//             const response = await addToUserHistory(
//                 meetingCode,
//                 names
//             );

//             console.log(
//                 "Personal meeting history saved:",
//                 response
//             );

//         } catch (error) {

//             console.error(
//                 "Meeting history saving error:",
//                 error.response?.data || error.message
//             );

//         }
//     };


//     // WEBRTC SIGNALING
//     const gotMessageFromServer = async (fromId, message) => {

//         try {

//             const signal = JSON.parse(message);

//             const connection = connections.current[fromId];

//             if (!connection || fromId === socketIdRef.current) {
//                 return;
//             }

//             if (signal.sdp) {

//                 await connection.setRemoteDescription(
//                     new RTCSessionDescription(signal.sdp)
//                 );

//                 if (signal.sdp.type === "offer") {

//                     const answer = await connection.createAnswer();

//                     await connection.setLocalDescription(answer);

//                     socketRef.current?.emit(
//                         "signal",
//                         fromId,
//                         JSON.stringify({
//                             sdp: connection.localDescription
//                         })
//                     );

//                 }
//             }

//             if (signal.ice) {

//                 await connection.addIceCandidate(
//                     new RTCIceCandidate(signal.ice)
//                 );

//             }

//         } catch (error) {

//             console.error("WebRTC signaling error:", error);

//         }
//     };


//     // CREATE PEER CONNECTION
//     const createPeerConnection = (participantId) => {

//         if (connections.current[participantId]) return;

//         const connection = new RTCPeerConnection(
//             peerConfigConnections
//         );

//         connections.current[participantId] = connection;

//         connection.onicecandidate = event => {

//             if (event.candidate) {

//                 socketRef.current?.emit(
//                     "signal",
//                     participantId,
//                     JSON.stringify({
//                         ice: event.candidate
//                     })
//                 );

//             }

//         };

//         connection.ontrack = event => {

//             const remoteStream = event.streams[0];

//             if (!remoteStream) return;

//             setVideos(previous => {

//                 const exists = previous.some(
//                     participant =>
//                         participant.socketId === participantId
//                 );

//                 return exists

//                     ? previous.map(participant =>
//                         participant.socketId === participantId
//                             ? {
//                                 ...participant,
//                                 stream: remoteStream
//                             }
//                             : participant
//                     )

//                     : [
//                         ...previous,
//                         {
//                             socketId: participantId,
//                             stream: remoteStream
//                         }
//                     ];

//             });

//         };

//         const localStream = localStreamRef.current;

//         if (localStream) {

//             localStream.getTracks().forEach(track => {

//                 connection.addTrack(track, localStream);

//             });

//         }

//         return connection;
//     };


//     // CREATE OFFER
//     const createOffer = async (participantId) => {

//         try {

//             const connection = connections.current[participantId];

//             if (!connection) return;

//             const offer = await connection.createOffer();

//             await connection.setLocalDescription(offer);

//             socketRef.current?.emit(
//                 "signal",
//                 participantId,
//                 JSON.stringify({
//                     sdp: connection.localDescription
//                 })
//             );

//         } catch (error) {

//             console.error("Offer creation error:", error);

//         }
//     };


//     // SOCKET CONNECTION
//     const connectToSocketServer = () => {

//         socketRef.current = io(server, {
//             secure: window.location.protocol === "https:"
//         });

//         socketRef.current.on("signal", gotMessageFromServer);


//         socketRef.current.on("connect", () => {

//             socketIdRef.current = socketRef.current.id;

//             console.log(
//                 "Connected to meeting server:",
//                 socketIdRef.current
//             );


//             // PARTICIPANTS UPDATE
//             socketRef.current.on(
//                 "participants-update",
//                 (data) => {

//                     console.log("Participants received:", data);

//                     setParticipants(data);

//                     saveMeetingParticipants(data);

//                 }
//             );


//             // CHAT MESSAGE
//             socketRef.current.on("chat-message", addMessage);


//             // USER LEFT
//             socketRef.current.on("user-left", id => {

//                 connections.current[id]?.close();

//                 delete connections.current[id];

//                 setVideos(previous =>
//                     previous.filter(
//                         participant =>
//                             participant.socketId !== id
//                     )
//                 );

//             });


//             // USER JOINED
//             socketRef.current.on(
//                 "user-joined",
//                 (id, clients) => {

//                     clients.forEach(participantId => {

//                         if (participantId === socketIdRef.current) {
//                             return;
//                         }

//                         createPeerConnection(participantId);

//                     });

//                     if (id === socketIdRef.current) {

//                         Object.keys(connections.current).forEach(
//                             createOffer
//                         );

//                     }

//                 }
//             );


//             // JOIN MEETING
//             socketRef.current.emit(
//                 "join-call",
//                 window.location.href,
//                 username.trim()
//             );

//         });


//         socketRef.current.on("connect_error", error => {

//             console.error(
//                 "Socket connection error:",
//                 error
//             );

//         });

//     };


//     // JOIN MEETING
//     const connect = () => {

//         const name = username.trim();

//         if (!name) return;

//         setUsername(name);

//         setAskForUsername(false);

//         connectToSocketServer();

//     };


//     // MICROPHONE CONTROL
//     const handleAudio = () => {

//         if (audioAvailable) {

//             setAudio(previous => !previous);

//         }

//     };


//     // CAMERA CONTROL
//     const handleVideo = () => {

//         if (videoAvailable) {

//             setVideo(previous => !previous);

//         }

//     };


//     // SCREEN SHARING
//     const handleScreen = async () => {

//         if (screen) {

//             stopScreenSharing();

//             return;
//         }

//         try {

//             const stream =
//                 await navigator.mediaDevices.getDisplayMedia({
//                     video: true,
//                     audio: true
//                 });

//             const screenTrack = stream.getVideoTracks()[0];

//             if (!screenTrack) return;

//             screenTrackRef.current = screenTrack;

//             await Promise.all(
//                 Object.values(connections.current).map(connection => {

//                     const sender = connection.getSenders().find(
//                         item => item.track?.kind === "video"
//                     );

//                     return sender
//                         ? sender.replaceTrack(screenTrack)
//                         : Promise.resolve();

//                 })
//             );

//             if (localVideoref.current) {

//                 localVideoref.current.srcObject = stream;

//             }

//             setScreen(true);

//             screenTrack.onended = stopScreenSharing;

//         } catch (error) {

//             console.error("Screen sharing error:", error);

//         }

//     };


//     // STOP SCREEN SHARING
//     const stopScreenSharing = async () => {

//         const cameraTrack = cameraTrackRef.current;

//         if (screenTrackRef.current) {

//             screenTrackRef.current.stop();

//         }

//         if (cameraTrack) {

//             await Promise.all(
//                 Object.values(connections.current).map(connection => {

//                     const sender = connection.getSenders().find(
//                         item => item.track?.kind === "video"
//                     );

//                     return sender
//                         ? sender.replaceTrack(cameraTrack)
//                         : Promise.resolve();

//                 })
//             );

//             if (localVideoref.current && localStreamRef.current) {

//                 localVideoref.current.srcObject =
//                     localStreamRef.current;

//             }

//         }

//         screenTrackRef.current = null;

//         setScreen(false);

//     };


//     // END CALL - RETURN HOME WITHOUT LOGGING OUT
//     const handleEndCall = () => {

//         console.log("Ending meeting...");

//         // Close all peer connections
//         Object.values(connections.current).forEach(connection => {

//             connection.close();

//         });

//         connections.current = {};

//         // Stop screen sharing
//         if (screenTrackRef.current) {

//             screenTrackRef.current.stop();

//             screenTrackRef.current = null;

//         }

//         // Stop camera and microphone
//         if (localStreamRef.current) {

//             localStreamRef.current.getTracks().forEach(track => {

//                 track.stop();

//             });

//             localStreamRef.current = null;

//         }

//         // Disconnect Socket.IO
//         if (socketRef.current) {

//             socketRef.current.disconnect();

//             socketRef.current = null;

//         }

//         // Clear meeting-only UI state
//         setVideos([]);
//         setParticipants({});
//         setMessages([]);
//         setMessage("");
//         setModal(false);

//         // IMPORTANT: Do not remove the localStorage token.
//         // Return to home using React Router.
//         navigate("/home");

//     };


//     // CHAT
//     const openChat = () => {

//         setModal(true);

//         setNewMessages(0);

//     };

//     const closeChat = () => setModal(false);


//     const handleMessage = event => {

//         setMessage(event.target.value);

//     };


//     const addMessage = (data, sender, socketIdSender) => {

//         setMessages(previous => [
//             ...previous,
//             {
//                 sender,
//                 data
//             }
//         ]);

//         if (socketIdSender !== socketIdRef.current) {

//             setNewMessages(previous => previous + 1);

//         }

//     };


//     const sendMessage = () => {

//         if (!message.trim() || !socketRef.current?.connected) {
//             return;
//         }

//         socketRef.current.emit(
//             "chat-message",
//             message.trim(),
//             username
//         );

//         setMessage("");

//     };


//     // CLEANUP
//     useEffect(() => {

//         return () => {

//             Object.values(connections.current).forEach(connection => {

//                 connection.close();

//             });

//             connections.current = {};

//             socketRef.current?.disconnect();

//             screenTrackRef.current?.stop();

//             localStreamRef.current?.getTracks().forEach(track => {

//                 track.stop();

//             });

//         };

//     }, []);


//     // GET PARTICIPANT NAME
//     const getParticipantName = (socketId) => {

//         return participants[socketId] ||
//             `Participant ${socketId.slice(0, 6)}`;

//     };


//     // VIDEO ELEMENT
//     const renderVideo = (stream, className, muted = false) => (

//         <video
//             autoPlay
//             playsInline
//             muted={muted}
//             className={className}
//             ref={element => {

//                 if (
//                     element &&
//                     stream &&
//                     element.srcObject !== stream
//                 ) {

//                     element.srcObject = stream;

//                 }

//             }}
//         />

//     );


//     // UI
//     return (

//         <div className={styles.appContainer}>

//             {askForUsername ? (

//                 <div className={styles.lobbyWrapper}>

//                     <div className={styles.lobbyCard}>

//                         <div className={styles.brand}>
//                             <VideocamIcon />
//                             <span>MeetSpace</span>
//                         </div>

//                         <div className={styles.lobbyContent}>

//                             <span className={styles.eyebrow}>
//                                 VIDEO CONFERENCING
//                             </span>

//                             <h1>
//                                 Connect with anyone, anywhere.
//                             </h1>

//                             <p>
//                                 Join your meeting and collaborate with your team
//                                 in real time.
//                             </p>

//                             <TextField
//                                 fullWidth
//                                 label="Your display name"
//                                 value={username}
//                                 onChange={event =>
//                                     setUsername(event.target.value)
//                                 }
//                                 variant="outlined"
//                                 className={styles.usernameInput}
//                                 onKeyDown={event => {

//                                     if (event.key === "Enter") {
//                                         connect();
//                                     }

//                                 }}
//                                 sx={{
//                                     marginBottom: "18px",
//                                     "& .MuiOutlinedInput-root": {
//                                         backgroundColor: "#0f1628",
//                                         borderRadius: "12px",
//                                         color: "#ffffff",
//                                         "& fieldset": {
//                                             borderColor: "#34405a"
//                                         },
//                                         "&:hover fieldset": {
//                                             borderColor: "#818cf8"
//                                         },
//                                         "&.Mui-focused fieldset": {
//                                             borderColor: "#818cf8"
//                                         }
//                                     },
//                                     "& .MuiInputBase-input": {
//                                         color: "#ffffff",
//                                         WebkitTextFillColor: "#ffffff",
//                                         caretColor: "#ffffff",
//                                         fontSize: "15px"
//                                     },
//                                     "& .MuiInputLabel-root": {
//                                         color: "#a5b4fc"
//                                     },
//                                     "& .MuiInputLabel-root.Mui-focused": {
//                                         color: "#818cf8"
//                                     }
//                                 }}
//                             />

//                             <Button
//                                 fullWidth
//                                 variant="contained"
//                                 onClick={connect}
//                                 disabled={!username.trim()}
//                                 className={styles.joinButton}
//                             >
//                                 Join Meeting
//                             </Button>

//                         </div>

//                         <div className={styles.previewContainer}>

//                             <video
//                                 ref={localVideoref}
//                                 autoPlay
//                                 muted
//                                 playsInline
//                                 className={styles.previewVideo}
//                             />

//                             {!videoAvailable && (

//                                 <div className={styles.previewPlaceholder}>
//                                     <VideocamOffIcon />
//                                     <span>Camera unavailable</span>
//                                 </div>

//                             )}

//                             <span className={styles.previewLabel}>
//                                 <span className={styles.liveDot}></span>
//                                 Camera Preview
//                             </span>

//                         </div>

//                         <div className={styles.lobbyFooter}>
//                             Secure video meetings · Real-time collaboration
//                         </div>

//                     </div>

//                 </div>

//             ) : (

//                 <div className={styles.meetingContainer}>

//                     <header className={styles.meetingHeader}>

//                         <div className={styles.brand}>
//                             <VideocamIcon />
//                             <span>MeetSpace</span>
//                         </div>

//                         <div className={styles.meetingInfo}>
//                             <span className={styles.liveDot}></span>
//                             Live Meeting
//                         </div>

//                         <div className={styles.userInfo}>
//                             {username}
//                         </div>

//                     </header>

//                     <main className={styles.meetingMain}>

//                         <section className={styles.conferenceArea}>

//                             <div className={styles.mainVideoCard}>

//                                 {videos.length > 0

//                                     ? renderVideo(
//                                         videos[0].stream,
//                                         styles.mainVideo
//                                     )

//                                     : renderVideo(
//                                         localStreamRef.current,
//                                         styles.mainVideo,
//                                         true
//                                     )
//                                 }

//                                 {videos.length === 0 &&
//                                     !video &&
//                                     !screen && (

//                                         <div className={styles.mainCameraOff}>
//                                             <VideocamOffIcon />
//                                             <span>Camera is off</span>
//                                         </div>

//                                     )}

//                                 <div className={styles.videoName}>

//                                     {videos.length > 0

//                                         ? getParticipantName(
//                                             videos[0].socketId
//                                         )

//                                         : `${username} (You)`

//                                     }

//                                 </div>

//                             </div>


//                             <div className={styles.participantStrip}>

//                                 {videos.length > 0 && (

//                                     <div className={styles.participantTile}>

//                                         {renderVideo(
//                                             localStreamRef.current,
//                                             styles.tileVideo,
//                                             true
//                                         )}

//                                         {!video && !screen && (

//                                             <div className={styles.tileCameraOff}>
//                                                 <VideocamOffIcon />
//                                             </div>

//                                         )}

//                                         <span className={styles.tileName}>
//                                             {username} (You)
//                                         </span>

//                                     </div>

//                                 )}


//                                 {videos.slice(1).map(participant => (

//                                     <div
//                                         className={styles.participantTile}
//                                         key={participant.socketId}
//                                     >

//                                         {renderVideo(
//                                             participant.stream,
//                                             styles.tileVideo
//                                         )}

//                                         <span className={styles.tileName}>
//                                             {getParticipantName(
//                                                 participant.socketId
//                                             )}
//                                         </span>

//                                     </div>

//                                 ))}

//                             </div>

//                         </section>


//                         {showModal && (

//                             <aside className={styles.chatSidebar}>

//                                 <div className={styles.chatHeader}>

//                                     <div>
//                                         <h3>Meeting Chat</h3>
//                                         <p>{messages.length} messages</p>
//                                     </div>

//                                     <IconButton
//                                         onClick={closeChat}
//                                         className={styles.closeChat}
//                                     >
//                                         ×
//                                     </IconButton>

//                                 </div>


//                                 <div className={styles.chatMessages}>

//                                     {messages.length > 0 ? (

//                                         messages.map((item, index) => (

//                                             <div
//                                                 key={index}
//                                                 className={
//                                                     item.sender === username
//                                                         ? styles.ownMessage
//                                                         : styles.otherMessage
//                                                 }
//                                             >

//                                                 <span>{item.sender}</span>

//                                                 <p>{item.data}</p>

//                                             </div>

//                                         ))

//                                     ) : (

//                                         <div className={styles.emptyChat}>
//                                             <ChatIcon />
//                                             <p>No messages yet</p>
//                                             <span>
//                                                 Start the conversation!
//                                             </span>
//                                         </div>

//                                     )}

//                                 </div>


//                                 <div className={styles.chatInput}>

//                                     <TextField
//                                         fullWidth
//                                         size="small"
//                                         placeholder="Type a message..."
//                                         value={message}
//                                         onChange={handleMessage}
//                                         onKeyDown={event => {

//                                             if (event.key === "Enter") {
//                                                 sendMessage();
//                                             }

//                                         }}
//                                     />

//                                     <Button
//                                         variant="contained"
//                                         onClick={sendMessage}
//                                         disabled={!message.trim()}
//                                     >
//                                         Send
//                                     </Button>

//                                 </div>

//                             </aside>

//                         )}

//                     </main>


//                     <footer className={styles.controlBar}>

//                         <div className={styles.controlGroup}>

//                             <IconButton
//                                 onClick={handleAudio}
//                                 disabled={!audioAvailable}
//                                 className={`${styles.controlButton} ${!audio ? styles.controlOff : ""}`}
//                                 title="Toggle microphone"
//                             >
//                                 {audio ? <MicIcon /> : <MicOffIcon />}
//                             </IconButton>


//                             <IconButton
//                                 onClick={handleVideo}
//                                 disabled={!videoAvailable}
//                                 className={`${styles.controlButton} ${!video ? styles.controlOff : ""}`}
//                                 title="Toggle camera"
//                             >
//                                 {video ? <VideocamIcon /> : <VideocamOffIcon />}
//                             </IconButton>


//                             {screenAvailable && (

//                                 <IconButton
//                                     onClick={handleScreen}
//                                     className={`${styles.controlButton} ${screen ? styles.controlActive : ""}`}
//                                     title="Share screen"
//                                 >
//                                     {screen
//                                         ? <StopScreenShareIcon />
//                                         : <ScreenShareIcon />
//                                     }
//                                 </IconButton>

//                             )}


//                             <Badge
//                                 badgeContent={newMessages}
//                                 color="error"
//                                 invisible={!newMessages}
//                             >

//                                 <IconButton
//                                     onClick={openChat}
//                                     className={`${styles.controlButton} ${showModal ? styles.controlActive : ""}`}
//                                     title="Open chat"
//                                 >
//                                     <ChatIcon />
//                                 </IconButton>

//                             </Badge>


//                             <IconButton
//                                 onClick={handleEndCall}
//                                 className={styles.endCallButton}
//                                 title="End meeting"
//                             >
//                                 <CallEndIcon />
//                             </IconButton>

//                         </div>


//                         <div className={styles.controlFooterText}>
//                             Meeting in progress
//                         </div>

//                     </footer>

//                 </div>

//             )}

//         </div>

//     );
// }



import React, {
    useEffect,
    useRef,
    useState,
    useContext
} from "react";

import io from "socket.io-client";

import {
    Badge,
    IconButton,
    TextField,
    Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import VideocamIcon from "@mui/icons-material/Videocam";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import CallEndIcon from "@mui/icons-material/CallEnd";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
import ChatIcon from "@mui/icons-material/Chat";

import styles from "../styles/videoComponent.module.css";
import server from "../environment";
import { AuthContext } from "../contexts/AuthContext";


const peerConfigConnections = {
    iceServers: [
        { urls: "stun:stun.l.google.com:19302" }
    ]
};


export default function VideoMeetComponent() {

    // NAVIGATION
    const navigate = useNavigate();

    // REFS
    const socketRef = useRef(null);
    const socketIdRef = useRef(null);
    const localVideoref = useRef(null);
    const videoRef = useRef([]);
    const connections = useRef({});
    const localStreamRef = useRef(null);
    const cameraTrackRef = useRef(null);
    const screenTrackRef = useRef(null);

    // AUTH CONTEXT
    const { addToUserHistory } = useContext(AuthContext);


    // STATES
    const [videoAvailable, setVideoAvailable] = useState(true);
    const [audioAvailable, setAudioAvailable] = useState(true);
    const [screenAvailable, setScreenAvailable] = useState(false);

    const [video, setVideo] = useState(true);
    const [audio, setAudio] = useState(true);
    const [screen, setScreen] = useState(false);

    const [showModal, setModal] = useState(false);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [newMessages, setNewMessages] = useState(0);

    const [askForUsername, setAskForUsername] = useState(true);
    const [username, setUsername] = useState("");
    const [videos, setVideos] = useState([]);
    const [participants, setParticipants] = useState({});


    // MEETING CODE
    const meetingCode = decodeURIComponent(
        window.location.pathname.substring(1)
    );


    // INITIAL MEDIA PERMISSIONS
    useEffect(() => {

        let mounted = true;

        const initializeMedia = async () => {

            try {

                const stream =
                    await navigator.mediaDevices.getUserMedia({
                        video: true,
                        audio: true
                    });

                if (!mounted) {

                    stream.getTracks().forEach(track => track.stop());

                    return;
                }

                localStreamRef.current = stream;
                window.localStream = stream;

                cameraTrackRef.current =
                    stream.getVideoTracks()[0] || null;

                setVideoAvailable(!!cameraTrackRef.current);

                setAudioAvailable(
                    stream.getAudioTracks().length > 0
                );

                setVideo(!!cameraTrackRef.current);

                setAudio(
                    stream.getAudioTracks().length > 0
                );

                if (localVideoref.current) {

                    localVideoref.current.srcObject = stream;

                }

            } catch (error) {

                console.error("Media permission error:", error);

                if (!mounted) return;

                setVideoAvailable(false);
                setAudioAvailable(false);
                setVideo(false);
                setAudio(false);
            }

            if (navigator.mediaDevices?.getDisplayMedia) {

                setScreenAvailable(true);

            }
        };

        initializeMedia();

        return () => {

            mounted = false;

        };

    }, []);


    // UPDATE LOCAL VIDEO
    useEffect(() => {

        localStreamRef.current?.getVideoTracks().forEach(track => {

            track.enabled = video;

        });

    }, [video]);


    // UPDATE LOCAL AUDIO
    useEffect(() => {

        localStreamRef.current?.getAudioTracks().forEach(track => {

            track.enabled = audio;

        });

    }, [audio]);


    // UPDATE REMOTE VIDEO
    useEffect(() => {

        videoRef.current = videos;

    }, [videos]);


    // SAVE MEETING TO PERSONAL HISTORY
    const saveMeetingParticipants = async (participantData) => {

        const names = [
            ...new Set(
                Object.values(participantData || {})
                    .filter(name =>
                        typeof name === "string" && name.trim()
                    )
                    .map(name => name.trim())
            )
        ];

        if (!names.includes(username.trim())) {
            return;
        }

        if (!names.length) return;

        console.log("Saving meeting for:", username);
        console.log("Meeting participants:", names);

        try {

            const response = await addToUserHistory(
                meetingCode,
                names
            );

            console.log(
                "Personal meeting history saved:",
                response
            );

        } catch (error) {

            console.error(
                "Meeting history saving error:",
                error.response?.data || error.message
            );

        }
    };


    // WEBRTC SIGNALING
    const gotMessageFromServer = async (fromId, message) => {

        try {

            const signal = JSON.parse(message);

            const connection = connections.current[fromId];

            if (!connection || fromId === socketIdRef.current) {
                return;
            }

            if (signal.sdp) {

                await connection.setRemoteDescription(
                    new RTCSessionDescription(signal.sdp)
                );

                if (signal.sdp.type === "offer") {

                    const answer = await connection.createAnswer();

                    await connection.setLocalDescription(answer);

                    socketRef.current?.emit(
                        "signal",
                        fromId,
                        JSON.stringify({
                            sdp: connection.localDescription
                        })
                    );

                }
            }

            if (signal.ice) {

                await connection.addIceCandidate(
                    new RTCIceCandidate(signal.ice)
                );

            }

        } catch (error) {

            console.error("WebRTC signaling error:", error);

        }
    };


    // CREATE PEER CONNECTION
    const createPeerConnection = (participantId) => {

        if (connections.current[participantId]) return;

        const connection = new RTCPeerConnection(
            peerConfigConnections
        );

        connections.current[participantId] = connection;

        connection.onicecandidate = event => {

            if (event.candidate) {

                socketRef.current?.emit(
                    "signal",
                    participantId,
                    JSON.stringify({
                        ice: event.candidate
                    })
                );

            }

        };

        connection.ontrack = event => {

            const remoteStream = event.streams[0];

            if (!remoteStream) return;

            setVideos(previous => {

                const exists = previous.some(
                    participant =>
                        participant.socketId === participantId
                );

                return exists

                    ? previous.map(participant =>
                        participant.socketId === participantId
                            ? {
                                ...participant,
                                stream: remoteStream
                            }
                            : participant
                    )

                    : [
                        ...previous,
                        {
                            socketId: participantId,
                            stream: remoteStream
                        }
                    ];

            });

        };

        const localStream = localStreamRef.current;

        if (localStream) {

            localStream.getTracks().forEach(track => {

                connection.addTrack(track, localStream);

            });

        }

        return connection;
    };


    // CREATE OFFER
    const createOffer = async (participantId) => {

        try {

            const connection = connections.current[participantId];

            if (!connection) return;

            const offer = await connection.createOffer();

            await connection.setLocalDescription(offer);

            socketRef.current?.emit(
                "signal",
                participantId,
                JSON.stringify({
                    sdp: connection.localDescription
                })
            );

        } catch (error) {

            console.error("Offer creation error:", error);

        }
    };


    // SOCKET CONNECTION
    const connectToSocketServer = () => {

        socketRef.current = io(server, {
            secure: window.location.protocol === "https:"
        });

        socketRef.current.on("signal", gotMessageFromServer);


        socketRef.current.on("connect", () => {

            socketIdRef.current = socketRef.current.id;

            console.log(
                "Connected to meeting server:",
                socketIdRef.current
            );


            // PARTICIPANTS UPDATE
            socketRef.current.on(
                "participants-update",
                (data) => {

                    console.log("Participants received:", data);

                    setParticipants(data);

                    saveMeetingParticipants(data);

                }
            );


            // CHAT MESSAGE
            socketRef.current.on("chat-message", addMessage);


            // USER LEFT
            socketRef.current.on("user-left", id => {

                connections.current[id]?.close();

                delete connections.current[id];

                setVideos(previous =>
                    previous.filter(
                        participant =>
                            participant.socketId !== id
                    )
                );

            });


            // USER JOINED
            socketRef.current.on(
                "user-joined",
                (id, clients) => {

                    clients.forEach(participantId => {

                        if (participantId === socketIdRef.current) {
                            return;
                        }

                        createPeerConnection(participantId);

                    });

                    if (id === socketIdRef.current) {

                        Object.keys(connections.current).forEach(
                            createOffer
                        );

                    }

                }
            );


            // JOIN MEETING
            socketRef.current.emit(
                "join-call",
                window.location.href,
                username.trim()
            );

        });


        socketRef.current.on("connect_error", error => {

            console.error(
                "Socket connection error:",
                error
            );

        });

    };


    // JOIN MEETING
    const connect = () => {

        const name = username.trim();

        if (!name) return;

        setUsername(name);

        setAskForUsername(false);

        connectToSocketServer();

    };


    // MICROPHONE CONTROL
    const handleAudio = () => {

        if (audioAvailable) {

            setAudio(previous => !previous);

        }

    };


    // CAMERA CONTROL
    const handleVideo = () => {

        if (videoAvailable) {

            setVideo(previous => !previous);

        }

    };


    // SCREEN SHARING
    const handleScreen = async () => {

        if (screen) {

            stopScreenSharing();

            return;
        }

        try {

            const stream =
                await navigator.mediaDevices.getDisplayMedia({
                    video: true,
                    audio: true
                });

            const screenTrack = stream.getVideoTracks()[0];

            if (!screenTrack) return;

            screenTrackRef.current = screenTrack;

            await Promise.all(
                Object.values(connections.current).map(connection => {

                    const sender = connection.getSenders().find(
                        item => item.track?.kind === "video"
                    );

                    return sender
                        ? sender.replaceTrack(screenTrack)
                        : Promise.resolve();

                })
            );

            if (localVideoref.current) {

                localVideoref.current.srcObject = stream;

            }

            setScreen(true);

            screenTrack.onended = stopScreenSharing;

        } catch (error) {

            console.error("Screen sharing error:", error);

        }

    };


    // STOP SCREEN SHARING
    const stopScreenSharing = async () => {

        const cameraTrack = cameraTrackRef.current;

        if (screenTrackRef.current) {

            screenTrackRef.current.stop();

        }

        if (cameraTrack) {

            await Promise.all(
                Object.values(connections.current).map(connection => {

                    const sender = connection.getSenders().find(
                        item => item.track?.kind === "video"
                    );

                    return sender
                        ? sender.replaceTrack(cameraTrack)
                        : Promise.resolve();

                })
            );

            if (localVideoref.current && localStreamRef.current) {

                localVideoref.current.srcObject =
                    localStreamRef.current;

            }

        }

        screenTrackRef.current = null;

        setScreen(false);

    };


    // END CALL - RETURN HOME WITHOUT LOGGING OUT
    const handleEndCall = () => {

        console.log("Ending meeting...");

        // Close all peer connections
        Object.values(connections.current).forEach(connection => {

            connection.close();

        });

        connections.current = {};

        // Stop screen sharing
        if (screenTrackRef.current) {

            screenTrackRef.current.stop();

            screenTrackRef.current = null;

        }

        // Stop camera and microphone
        if (localStreamRef.current) {

            localStreamRef.current.getTracks().forEach(track => {

                track.stop();

            });

            localStreamRef.current = null;

        }

        // Disconnect Socket.IO
        if (socketRef.current) {

            socketRef.current.disconnect();

            socketRef.current = null;

        }

        // Clear meeting-only UI state
        setVideos([]);
        setParticipants({});
        setMessages([]);
        setMessage("");
        setModal(false);

        // Do not remove the localStorage token.
        navigate("/home");

    };


    // CHAT
    const openChat = () => {

        setModal(true);

        setNewMessages(0);

    };

    const closeChat = () => setModal(false);


    const handleMessage = event => {

        setMessage(event.target.value);

    };


    const addMessage = (data, sender, socketIdSender) => {

        setMessages(previous => [
            ...previous,
            {
                sender,
                data
            }
        ]);

        if (socketIdSender !== socketIdRef.current) {

            setNewMessages(previous => previous + 1);

        }

    };


    const sendMessage = () => {

        if (!message.trim() || !socketRef.current?.connected) {
            return;
        }

        socketRef.current.emit(
            "chat-message",
            message.trim(),
            username
        );

        setMessage("");

    };


    // CLEANUP
    useEffect(() => {

        return () => {

            Object.values(connections.current).forEach(connection => {

                connection.close();

            });

            connections.current = {};

            socketRef.current?.disconnect();

            screenTrackRef.current?.stop();

            localStreamRef.current?.getTracks().forEach(track => {

                track.stop();

            });

        };

    }, []);


    // GET PARTICIPANT NAME
    const getParticipantName = (socketId) => {

        return participants[socketId] ||
            `Participant ${socketId.slice(0, 6)}`;

    };


    // VIDEO ELEMENT
    const renderVideo = (stream, className, muted = false) => (

        <video
            autoPlay
            playsInline
            muted={muted}
            className={className}
            ref={element => {

                if (
                    element &&
                    stream &&
                    element.srcObject !== stream
                ) {

                    element.srcObject = stream;

                }

            }}
        />

    );


    // UI
    return (

        <div className={styles.appContainer}>

            {askForUsername ? (

                <div className={styles.lobbyWrapper}>

                    <div className={styles.lobbyCard}>

                        <div className={styles.brand}>
                            <VideocamIcon />
                            <span>MeetSpace</span>
                        </div>

                        <div className={styles.lobbyContent}>

                            <span className={styles.eyebrow}>
                                VIDEO CONFERENCING
                            </span>

                            <h1>
                                Connect with anyone, anywhere.
                            </h1>

                            <p>
                                Join your meeting and collaborate with your team
                                in real time.
                            </p>

                            <TextField
                                fullWidth
                                label="Your display name"
                                value={username}
                                onChange={event =>
                                    setUsername(event.target.value)
                                }
                                variant="outlined"
                                className={styles.usernameInput}
                                onKeyDown={event => {

                                    if (event.key === "Enter") {
                                        connect();
                                    }

                                }}
                                sx={{
                                    marginBottom: "18px",
                                    "& .MuiOutlinedInput-root": {
                                        backgroundColor: "#0f1628",
                                        borderRadius: "12px",
                                        color: "#ffffff",
                                        "& fieldset": {
                                            borderColor: "#34405a"
                                        },
                                        "&:hover fieldset": {
                                            borderColor: "#818cf8"
                                        },
                                        "&.Mui-focused fieldset": {
                                            borderColor: "#818cf8"
                                        }
                                    },
                                    "& .MuiInputBase-input": {
                                        color: "#ffffff",
                                        WebkitTextFillColor: "#ffffff",
                                        caretColor: "#ffffff",
                                        fontSize: "15px"
                                    },
                                    "& .MuiInputLabel-root": {
                                        color: "#a5b4fc"
                                    },
                                    "& .MuiInputLabel-root.Mui-focused": {
                                        color: "#818cf8"
                                    }
                                }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={connect}
                                disabled={!username.trim()}
                                className={styles.joinButton}
                            >
                                Join Meeting
                            </Button>

                        </div>

                        <div className={styles.previewContainer}>

                            <video
                                ref={localVideoref}
                                autoPlay
                                muted
                                playsInline
                                className={styles.previewVideo}
                            />

                            {!videoAvailable && (

                                <div className={styles.previewPlaceholder}>
                                    <VideocamOffIcon />
                                    <span>Camera unavailable</span>
                                </div>

                            )}

                            <span className={styles.previewLabel}>
                                <span className={styles.liveDot}></span>
                                Camera Preview
                            </span>

                        </div>

                        <div className={styles.lobbyFooter}>
                            Secure video meetings · Real-time collaboration
                        </div>

                    </div>

                </div>

            ) : (

                <div className={styles.meetingContainer}>

                    <header className={styles.meetingHeader}>

                        <div className={styles.brand}>
                            <VideocamIcon />
                            <span>MeetSpace</span>
                        </div>

                        <div className={styles.meetingInfo}>
                            <span className={styles.liveDot}></span>
                            Live Meeting
                        </div>

                        <div className={styles.userInfo}>
                            {username}
                        </div>

                    </header>

                    <main className={styles.meetingMain}>

                        <section className={styles.conferenceArea}>

                            <div className={styles.mainVideoCard}>

                                {videos.length > 0

                                    ? renderVideo(
                                        videos[0].stream,
                                        styles.mainVideo
                                    )

                                    : renderVideo(
                                        localStreamRef.current,
                                        styles.mainVideo,
                                        true
                                    )
                                }

                                {videos.length === 0 &&
                                    !video &&
                                    !screen && (

                                        <div className={styles.mainCameraOff}>
                                            <VideocamOffIcon />
                                            <span>Camera is off</span>
                                        </div>

                                    )}

                                <div className={styles.videoName}>

                                    {videos.length > 0

                                        ? getParticipantName(
                                            videos[0].socketId
                                        )

                                        : `${username} (You)`

                                    }

                                </div>

                            </div>


                            <div className={styles.participantStrip}>

                                {videos.length > 0 && (

                                    <div className={styles.participantTile}>

                                        {renderVideo(
                                            localStreamRef.current,
                                            styles.tileVideo,
                                            true
                                        )}

                                        {!video && !screen && (

                                            <div className={styles.tileCameraOff}>
                                                <VideocamOffIcon />
                                            </div>

                                        )}

                                        <span className={styles.tileName}>
                                            {username} (You)
                                        </span>

                                    </div>

                                )}


                                {videos.slice(1).map(participant => (

                                    <div
                                        className={styles.participantTile}
                                        key={participant.socketId}
                                    >

                                        {renderVideo(
                                            participant.stream,
                                            styles.tileVideo
                                        )}

                                        <span className={styles.tileName}>
                                            {getParticipantName(
                                                participant.socketId
                                            )}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </section>


                        {showModal && (

                            <aside className={styles.chatSidebar}>

                                <div className={styles.chatHeader}>

                                    <div>
                                        <h3>Meeting Chat</h3>
                                        <p>{messages.length} messages</p>
                                    </div>

                                    <IconButton
                                        onClick={closeChat}
                                        className={styles.closeChat}
                                    >
                                        ×
                                    </IconButton>

                                </div>


                                <div className={styles.chatMessages}>

                                    {messages.length > 0 ? (

                                        messages.map((item, index) => (

                                            <div
                                                key={index}
                                                className={
                                                    item.sender === username
                                                        ? styles.ownMessage
                                                        : styles.otherMessage
                                                }
                                            >

                                                <span>{item.sender}</span>

                                                <p>{item.data}</p>

                                            </div>

                                        ))

                                    ) : (

                                        <div className={styles.emptyChat}>
                                            <ChatIcon />
                                            <p>No messages yet</p>
                                            <span>
                                                Start the conversation!
                                            </span>
                                        </div>

                                    )}

                                </div>


                                <div className={styles.chatInput}>

                                    {/* CHAT INPUT - VISIBILITY FIX */}
                                    <TextField
                                        fullWidth
                                        size="small"
                                        placeholder="Type a message..."
                                        value={message}
                                        onChange={handleMessage}
                                        onKeyDown={event => {

                                            if (event.key === "Enter") {
                                                sendMessage();
                                            }

                                        }}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                backgroundColor: "#ffffff",
                                                borderRadius: "10px",
                                                color: "#111827",
                                                "& fieldset": {
                                                    borderColor: "#d1d5db"
                                                },
                                                "&:hover fieldset": {
                                                    borderColor: "#6366f1"
                                                },
                                                "&.Mui-focused fieldset": {
                                                    borderColor: "#6366f1"
                                                }
                                            },
                                            "& .MuiInputBase-input": {
                                                color: "#111827",
                                                WebkitTextFillColor: "#111827",
                                                caretColor: "#111827",
                                                fontSize: "14px"
                                            },
                                            "& .MuiInputBase-input::placeholder": {
                                                color: "#6b7280",
                                                opacity: 1
                                            }
                                        }}
                                    />

                                    <Button
                                        variant="contained"
                                        onClick={sendMessage}
                                        disabled={!message.trim()}
                                    >
                                        Send
                                    </Button>

                                </div>

                            </aside>

                        )}

                    </main>


                    <footer className={styles.controlBar}>

                        <div className={styles.controlGroup}>

                            <IconButton
                                onClick={handleAudio}
                                disabled={!audioAvailable}
                                className={`${styles.controlButton} ${!audio ? styles.controlOff : ""}`}
                                title="Toggle microphone"
                            >
                                {audio ? <MicIcon /> : <MicOffIcon />}
                            </IconButton>


                            <IconButton
                                onClick={handleVideo}
                                disabled={!videoAvailable}
                                className={`${styles.controlButton} ${!video ? styles.controlOff : ""}`}
                                title="Toggle camera"
                            >
                                {video ? <VideocamIcon /> : <VideocamOffIcon />}
                            </IconButton>


                            {screenAvailable && (

                                <IconButton
                                    onClick={handleScreen}
                                    className={`${styles.controlButton} ${screen ? styles.controlActive : ""}`}
                                    title="Share screen"
                                >
                                    {screen
                                        ? <StopScreenShareIcon />
                                        : <ScreenShareIcon />
                                    }
                                </IconButton>

                            )}


                            <Badge
                                badgeContent={newMessages}
                                color="error"
                                invisible={!newMessages}
                            >

                                <IconButton
                                    onClick={openChat}
                                    className={`${styles.controlButton} ${showModal ? styles.controlActive : ""}`}
                                    title="Open chat"
                                >
                                    <ChatIcon />
                                </IconButton>

                            </Badge>


                            <IconButton
                                onClick={handleEndCall}
                                className={styles.endCallButton}
                                title="End meeting"
                            >
                                <CallEndIcon />
                            </IconButton>

                        </div>


                        <div className={styles.controlFooterText}>
                            Meeting in progress
                        </div>

                    </footer>

                </div>

            )}

        </div>

    );

}
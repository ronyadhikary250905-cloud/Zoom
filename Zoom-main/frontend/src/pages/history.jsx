import {
    useContext,
    useEffect,
    useState
} from "react";

import {
    AuthContext
} from "../contexts/AuthContext";

import {
    useNavigate
} from "react-router-dom";

import {
    Card,
    CardContent,
    Typography,
    IconButton,
    Button,
    Box,
    CircularProgress
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import VideocamIcon from "@mui/icons-material/Videocam";
import PeopleIcon from "@mui/icons-material/People";
import AccessTimeIcon from "@mui/icons-material/AccessTime";


export default function History() {

    const {
        getHistoryOfUser
    } = useContext(AuthContext);

    const [meetings, setMeetings] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const navigate = useNavigate();


    // FETCH MEETING HISTORY
    useEffect(() => {

        let active = true;

        const fetchHistory = async () => {

            try {

                const history = await getHistoryOfUser();

                if (active) {

                    setMeetings(
                        Array.isArray(history) ? history : []
                    );

                }

            } catch (err) {

                console.error(
                    "History Fetch Error:",
                    err
                );

                if (active) {

                    setError(
                        "Unable to load meeting history."
                    );

                }

            } finally {

                if (active) {

                    setLoading(false);

                }

            }

        };

        fetchHistory();

        return () => {
            active = false;
        };

    }, [getHistoryOfUser]);


    // FORMAT DATE
    const formatDateTime = (dateString) => {

        if (!dateString) {
            return "Date unavailable";
        }

        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return "Invalid date";
        }

        return date.toLocaleString("en-IN", {

            day: "2-digit",

            month: "2-digit",

            year: "numeric",

            hour: "2-digit",

            minute: "2-digit",

            hour12: true,

            timeZone: "Asia/Kolkata"

        });

    };


    return (

        <Box sx={{

            minHeight: "100vh",

            p: 3,

            bgcolor: "#0b1020",

            color: "white"

        }}>


            {/* HOME BUTTON */}

            <IconButton

                onClick={() => navigate("/home")}

                sx={{
                    color: "#ff9839"
                }}

            >

                <HomeIcon />

            </IconButton>


            {/* HEADING */}

            <Typography

                variant="h4"

                sx={{
                    my: 3,
                    fontWeight: "bold"
                }}

            >

                Meeting History

            </Typography>


            {/* LOADING */}

            {loading ? (

                <CircularProgress
                    sx={{
                        color: "#ff9839"
                    }}
                />

            ) : error ? (

                <Typography color="error">

                    {error}

                </Typography>

            ) : meetings.length === 0 ? (

                <Typography sx={{
                    color: "gray"
                }}>

                    No meeting history found.

                </Typography>

            ) : (


                meetings.map((meeting) => (

                    <Card

                        key={meeting._id}

                        sx={{

                            mb: 2,

                            maxWidth: 600,

                            bgcolor: "#151c2e",

                            color: "white",

                            borderRadius: 3

                        }}

                    >

                        <CardContent>


                            {/* MEETING CODE */}

                            <Typography sx={{
                                color: "#ff9839"
                            }}>

                                <VideocamIcon sx={{
                                    verticalAlign: "middle",
                                    mr: 1
                                }} />

                                Meeting Code: {meeting.meetingCode}

                            </Typography>


                            {/* PARTICIPANTS */}

                            <Typography sx={{

                                mt: 2,

                                color: "#b7bac8"

                            }}>

                                <PeopleIcon sx={{

                                    verticalAlign: "middle",

                                    mr: 1

                                }} />

                                Participants:

                            </Typography>


                            <Typography sx={{

                                mt: 1,

                                ml: 4,

                                color: "white"

                            }}>

                                {meeting.participants?.length

                                    ? meeting.participants.join(", ")

                                    : "Not available"

                                }

                            </Typography>


                            {/* DATE */}

                            <Typography sx={{

                                mt: 2,

                                color: "#b7bac8"

                            }}>

                                <AccessTimeIcon sx={{

                                    verticalAlign: "middle",

                                    mr: 1

                                }} />

                                Date & Time: {

                                    formatDateTime(meeting.date)

                                }

                            </Typography>


                            {/* JOIN AGAIN */}

                            <Button

                                sx={{

                                    mt: 2,

                                    color: "#ff9839"

                                }}

                                onClick={() =>

                                    navigate(

                                        `/${encodeURIComponent(meeting.meetingCode)}`

                                    )

                                }

                            >

                                Join Again

                            </Button>


                        </CardContent>

                    </Card>

                ))

            )}

        </Box>

    );

}
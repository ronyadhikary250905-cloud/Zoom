import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

import {
    Card,
    CardContent,
    Typography,
    IconButton,
    Button,
    Box,
    CircularProgress
} from '@mui/material';

import HomeIcon from '@mui/icons-material/Home';
import VideocamIcon from '@mui/icons-material/Videocam';
import PeopleIcon from '@mui/icons-material/People';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function History() {

    const { getHistoryOfUser } = useContext(AuthContext);

    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(Array.isArray(history) ? history : []);
            } catch (err) {
                setError('Unable to load meeting history.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [getHistoryOfUser]);

    // Format date and time
    const formatDateTime = (dateString) => {
        return new Date(dateString).toLocaleString('en-IN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
            timeZone: 'Asia/Kolkata'
        });
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            p: 3,
            bgcolor: '#0b1020',
            color: 'white'
        }}>

            {/* Home Button */}
            <IconButton
                onClick={() => navigate('/home')}
                sx={{ color: '#ff9839' }}
            >
                <HomeIcon />
            </IconButton>

            {/* Page Heading */}
            <Typography variant="h4" sx={{ my: 3, fontWeight: 'bold' }}>
                Meeting History
            </Typography>

            {/* Loading */}
            {loading ? (
                <CircularProgress sx={{ color: '#ff9839' }} />
            ) : error ? (
                <Typography color="error">
                    {error}
                </Typography>
            ) : meetings.length === 0 ? (
                <Typography color="gray">
                    No meeting history found.
                </Typography>
            ) : (

                meetings.map((meeting, index) => (

                    <Card
                        key={meeting._id || index}
                        sx={{
                            mb: 2,
                            maxWidth: 600,
                            bgcolor: '#151c2e',
                            color: 'white',
                            borderRadius: 3
                        }}
                    >

                        <CardContent>

                            {/* Meeting Code */}
                            <Typography sx={{ color: '#ff9839' }}>
                                <VideocamIcon
                                    sx={{
                                        verticalAlign: 'middle',
                                        mr: 1
                                    }}
                                />
                                Meeting Code: {meeting.meetingCode}
                            </Typography>

                            {/* Participants */}
                            <Typography sx={{
                                mt: 2,
                                color: '#b7bac8'
                            }}>
                                <PeopleIcon
                                    sx={{
                                        verticalAlign: 'middle',
                                        mr: 1
                                    }}
                                />
                                Participants:
                            </Typography>

                            <Typography sx={{
                                mt: 1,
                                ml: 4,
                                color: 'white'
                            }}>
                                {meeting.participants?.length
                                    ? meeting.participants.join(', ')
                                    : 'Not available'}
                            </Typography>

                            {/* Date and Time */}
                            <Typography sx={{
                                mt: 2,
                                color: '#b7bac8'
                            }}>
                                <AccessTimeIcon
                                    sx={{
                                        verticalAlign: 'middle',
                                        mr: 1
                                    }}
                                />
                                Date & Time: {formatDateTime(meeting.date)}
                            </Typography>

                            {/* Join Again */}
                            <Button
                                sx={{
                                    mt: 2,
                                    color: '#ff9839'
                                }}
                                onClick={() =>
                                    navigate(`/${meeting.meetingCode}`)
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


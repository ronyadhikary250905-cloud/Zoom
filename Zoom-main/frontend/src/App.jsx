import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LandingPage from './pages/landing';
import Authentication from './pages/authentication';
import HomeComponent from './pages/home';
import HistoryComponent from './pages/history';
import ProtectedRoute from './ProtectedRoute.jsx';
import { AuthProvider } from './contexts/AuthContext';
import VideoMeetComponent from './pages/VideoMeet.jsx';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/auth" element={<Authentication />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/home" element={<HomeComponent />} />
                        <Route path="/history" element={<HistoryComponent />} />
                    </Route>

                    <Route path="/:url" element={<VideoMeetComponent />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
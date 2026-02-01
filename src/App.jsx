import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/Layout/MainLayout';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Configurations from './pages/Configurations';
import GmailConfig from './pages/GmailConfig';
import CalendarConfig from './pages/CalendarConfig';
import KeepConfig from './pages/KeepConfig';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/configurations" element={<Configurations />} />
            <Route path="/config/gmail" element={<GmailConfig />} />
            <Route path="/config/calendar" element={<CalendarConfig />} />
            <Route path="/config/keep" element={<KeepConfig />} />
          </Routes>
        </MainLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;

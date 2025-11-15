import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ThemeToggle from "./components/ThemeToggle";
import { Routes, Route, useNavigate, useParams, useLocation } from "react-router-dom";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sessions, setSessions] = useState([]);
  const [theme, setTheme] = useState('light');

  // Extract sessionId from URL
  let { sessionId } = useParams();
  if (!sessionId && location.pathname.startsWith("/session/")) {
    sessionId = location.pathname.split("/")[2];
  }

  useEffect(() => {
    fetchSessions();
    setTheme(localStorage.getItem('theme') || 'light');
    document.documentElement.className = localStorage.getItem('theme') || 'light';
  }, []);

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  function fetchSessions() {
    fetch('http://localhost:5000/api/sessions')
      .then(res => res.json())
      .then(setSessions);
  }

  function startNewChat() {
    fetch('http://localhost:5000/api/sessions', { method: 'POST' })
      .then(res => res.json())
      .then(data => {
        navigate(`/session/${data.sessionId}`);
        fetchSessions();
      });
  }

  function selectSession(id) {
    navigate(`/session/${id}`);
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <Sidebar
        sessions={sessions}
        onSelect={selectSession}
        selected={sessionId}
        onNewChat={startNewChat}
      />
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex justify-between items-center p-4 border-b dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
          <h1 className="font-bold text-2xl text-gray-900 dark:text-gray-100">Demo ChatGPT App</h1>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
        <div className="flex-1 min-w-0">
          <Routes>
            <Route path="/" element={<div className="flex h-full items-center justify-center text-gray-400 text-xl">Start a new chat ➡️</div>} />
            <Route path="/session/:sessionId" element={<ChatWindow sessionId={sessionId} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;

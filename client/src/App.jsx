import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import Landing from './components/Landing';
import CreateRoom from './components/CreateRoom';
import JoinRoom from './components/JoinRoom';
import ChatRoom from './components/ChatRoom';

function App() {
  return (
    <ThemeProvider>
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1c1b1b',
            color: '#ffffff',
            borderRadius: '0px',
            border: '2px solid #1c1b1b',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '14px',
            fontWeight: '500',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
          },
          success: {
            iconTheme: {
              primary: '#8DA399',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ba1a1a',
              secondary: '#ffffff',
            },
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/create" element={<CreateRoom />} />
        <Route path="/join" element={<JoinRoom />} />
        <Route path="/join/:roomId" element={<JoinRoom />} />
        <Route path="/chat/:roomId" element={<ChatRoom />} />
      </Routes>
    </Router>
    </ThemeProvider>
  );
}

export default App;

// src/App.js
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import EditorPage from './pages/EditorPage';
import { useRef, useEffect } from 'react';
import { initSocket } from './socket';

function App() {
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = initSocket(); // only one socket connection
    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          success: { theme: { primary: '#4aed88' } },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/editor/:roomId"
            element={<EditorPage socketRef={socketRef} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminPanel from './components/AdminPanel';
import ChristianPanel from './components/ChristianPanel';
import VisitorPanel from './components/VisitorPanel';
import Footer from './components/Footer';
import NavBar from './components/NavBar'; // <-- add this import
import { Box } from '@mui/material';

function App() {
  return (
    <Router>
      <NavBar /> {/* <-- add this line */}
      <Box sx={{ minHeight: '100vh', backgroundColor: 'rgba(0,0,0,0.85)' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/visitor" />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/christian" element={<ChristianPanel />} />
          <Route path="/visitor" element={<VisitorPanel />} />
        </Routes>
        <Footer />
      </Box>
    </Router>
  );
}

export default App;

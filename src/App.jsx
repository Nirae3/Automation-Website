import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import ReceiptAutomation from './Pages/ReceiptAutomation';

function App() {
  return (
    <Router>
      <Routes>
        {/* This makes Home the default page */}
        <Route path="/" element={<Home />} />
        {/* This creates the link for the HOme page */}
        <Route path="/Home" element={<Home />} />
        {/* This creates the link for the second page */}
        <Route path="/ReceiptAutomation" element={<ReceiptAutomation />} />
      </Routes>
    </Router>
  );
}

export default App;
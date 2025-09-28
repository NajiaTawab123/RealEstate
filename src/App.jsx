// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetail from "./pages/PropertyDetail";
import Agents from "./pages/Agents";        
import AgentDetail from "./pages/AgentDetail"; 
import Gallery from "./pages/Gallery";       
import Articles from "./pages/Articles";     

function App() {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Properties */}
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/property/:id" element={<PropertyDetail />} />

        {/* Agents */}
        <Route path="/agents" element={<Agents />} />   
        <Route path="/agent/:id" element={<AgentDetail />} />

        {/* Extra pages */}
        <Route path="/gallery" element={<Gallery />} />   {/* new route */}
        <Route path="/articles" element={<Articles />} /> {/* new route */}
      </Routes>
    </Router>
  );
}

export default App;





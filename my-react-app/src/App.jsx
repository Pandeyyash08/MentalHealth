import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Components
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddEntry from "./pages/AddEntry";
import Analytics from "./pages/Analytics";
import About from "./pages/About";
import Blog from "./pages/Blog";
import CrisisHelp from "./pages/CrisisHelp";
import Login from "./pages/Login";

function App() {
  // Lazy initialization: This function runs ONLY on the first render
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Error parsing user data", error);
      return null;
    }
  });

  return (
    <Router>
      <div className="min-h-screen bg-[#f0f7f9] flex flex-col">
        <Navbar user={user} setUser={setUser} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Pass setUser to Login so it can update the global state */}
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/about" element={<About />} />

            <Route path="/add" element={<AddEntry />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/crisis" element={<CrisisHelp />} />

            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

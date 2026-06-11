import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Playlists from "./pages/Playlists";
import Watchlist from "./pages/Watchlist";
import History from "./pages/History";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ChannelDashboard from "./pages/ChannelDashboard";
import UploadVideo from "./pages/UploadVideo";

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-[#030712] text-white"
          : "min-h-screen bg-white text-black"
      }
    >
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 bg-cyan-500 px-4 py-2 rounded-lg font-semibold"
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />

          <Route
            path="/channel"
            element={<ChannelDashboard />}
          />

          <Route
            path="/upload"
            element={<UploadVideo />}
          />

          <Route
            path="/watch/:id"
            element={<Watch />}
          />

          <Route
            path="/playlists"
            element={<Playlists />}
          />

          <Route
            path="/watchlist"
            element={<Watchlist />}
          />

          <Route
            path="/history"
            element={<History />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Agents from "./pages/Agents";
import AgentDetail from "./pages/AgentDetail";
import Weapons from "./pages/Weapons";
import WeaponDetail from "./pages/WeaponDetail";
import Maps from "./pages/Maps";
import MapDetail from "./pages/MapDetail";
import Favorites from "./pages/Favorites";
import DailyGame from "./pages/DailyGame";

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("valorant_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("valorant_favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(item) {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === item.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== item.id);
      }
      return [...prev, item];
    });
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
        <Navbar favoritesCount={favorites.length} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/agents" element={<Agents />} />
            <Route
              path="/agents/:id"
              element={<AgentDetail favorites={favorites} toggleFavorite={toggleFavorite} />}
            />
            <Route path="/weapons" element={<Weapons />} />
            <Route
              path="/weapons/:id"
              element={<WeaponDetail favorites={favorites} toggleFavorite={toggleFavorite} />}
            />
            <Route path="/maps" element={<Maps />} />
            <Route
              path="/maps/:id"
              element={<MapDetail favorites={favorites} toggleFavorite={toggleFavorite} />}
            />
            <Route path="/daily" element={<DailyGame />} />
            <Route
              path="/favorites"
              element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
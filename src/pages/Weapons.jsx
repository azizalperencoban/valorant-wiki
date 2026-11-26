import { useState, useEffect } from "react";
import { getWeapons } from "../services/api";
import WeaponCard from "../components/WeaponCard";

function Weapons() {
  const [weapons, setWeapons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    async function fetchWeapons() {
      try {
        setLoading(true);
        const data = await getWeapons();
        setWeapons(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchWeapons();
  }, []);

  const categories = [
    "All",
    ...new Set(weapons.map((w) => w.shopData?.categoryText || "Melee")),
  ];

  const filteredWeapons = weapons.filter((weapon) => {
    const category = weapon.shopData?.categoryText || "Melee";
    const matchesSearch = weapon.displayName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading weapons...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-rose-400 text-xl">
        Failed to load data: {error}
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-6">Weapons</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search weapon by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-rose-500"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-rose-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>
      </div>

      {filteredWeapons.length === 0 ? (
        <p className="text-slate-400 text-center py-10">
          No weapons found matching your criteria.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWeapons.map((weapon) => (
            <WeaponCard key={weapon.uuid} weapon={weapon} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Weapons;
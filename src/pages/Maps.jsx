import { useState, useEffect } from "react";
import { getMaps } from "../services/api";
import MapCard from "../components/MapCard";

function Maps() {
  const [maps, setMaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    async function fetchMaps() {
      try {
        setLoading(true);
        const data = await getMaps();
        const validMaps = data.filter((m) => m.splash);
        setMaps(validMaps);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMaps();
  }, []);

  const filteredMaps = maps.filter((map) =>
    map.displayName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleMaps = filteredMaps.slice(0, visibleCount);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading maps...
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
      <h1 className="text-3xl font-bold text-white mb-6">Maps</h1>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Search map by name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setVisibleCount(6);
          }}
          className="w-full md:w-1/2 bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-rose-500"
        />
      </div>

      {visibleMaps.length === 0 ? (
        <p className="text-slate-400 text-center py-10">
          No maps found matching your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleMaps.map((map) => (
            <MapCard key={map.uuid} map={map} />
          ))}
        </div>
      )}

      {visibleCount < filteredMaps.length && (
        <div className="text-center mt-10">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
          >
            Load More Maps
          </button>
        </div>
      )}
    </section>
  );
}

export default Maps;
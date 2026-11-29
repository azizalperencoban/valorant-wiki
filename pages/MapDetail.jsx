import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMapById } from "../services/api";

function MapDetail({ favorites, toggleFavorite }) {
  const { id } = useParams();
  const [map, setMap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMap() {
      try {
        setLoading(true);
        const data = await getMapById(id);
        setMap(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMap();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading map details...
      </div>
    );
  }

  if (error || !map) {
    return (
      <div className="text-center py-20 text-rose-400 text-xl">
        Failed to load map details.
      </div>
    );
  }

  const isFavorite = favorites.some((item) => item.id === map.uuid);

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <Link
        to="/maps"
        className="inline-block text-rose-400 hover:text-rose-300 mb-6 font-medium"
      >
        ← Back to Maps
      </Link>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">

        <img
          src={map.splash}
          alt={map.displayName}
          className="w-full h-64 md:h-80 object-cover"
        />

        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-extrabold text-white">
                {map.displayName}
              </h1>

              {map.coordinates && (
                <p className="text-slate-400 mt-1">
                  Coordinates: {map.coordinates}
                </p>
              )}

              <button
                onClick={() =>
                  toggleFavorite({
                    id: map.uuid,
                    name: map.displayName,
                    image: map.splash,
                    type: "maps",
                  })
                }
                className={`mt-3 px-4 py-2 rounded-lg font-semibold text-sm transition cursor-pointer ${
                  isFavorite
                    ? "bg-slate-700 text-rose-300 hover:bg-slate-600"
                    : "bg-rose-600 text-white hover:bg-rose-500"
                }`}
              >
                {isFavorite ? "★ Remove from Favorites" : "☆ Add to Favorites"}
              </button>
            </div>

            {map.tacticalDescription && (
              <span className="bg-slate-900 border border-slate-700 text-rose-400 font-semibold px-4 py-2 rounded-lg">
                {map.tacticalDescription}
              </span>
            )}
          </div>

        
          {map.displayIcon && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                Tactical Minimap
              </h2>
              <div className="bg-slate-900 rounded-xl p-6 flex justify-center border border-slate-700">
                <img
                  src={map.displayIcon}
                  alt={`${map.displayName} minimap`}
                  className="max-h-96 object-contain"
                />
              </div>
            </div>
          )}

        
          {map.callouts && map.callouts.length > 0 && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                Key Callouts
              </h2>
              <div className="flex flex-wrap gap-2">
                {map.callouts.map((callout, index) => (
                  <span
                    key={index}
                    className="bg-slate-900 border border-slate-700 text-slate-300 text-sm px-3 py-1.5 rounded-lg"
                  >
                    {callout.superRegionName} — {callout.regionName}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default MapDetail;
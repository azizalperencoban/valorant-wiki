import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getWeaponById } from "../services/api";

function WeaponDetail({ favorites, toggleFavorite }) {
  const { id } = useParams();
  const [weapon, setWeapon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchWeapon() {
      try {
        setLoading(true);
        const data = await getWeaponById(id);
        setWeapon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchWeapon();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading weapon details...
      </div>
    );
  }

  if (error || !weapon) {
    return (
      <div className="text-center py-20 text-rose-400 text-xl">
        Failed to load weapon details.
      </div>
    );
  }

  const stats = weapon.weaponStats;
  const shop = weapon.shopData;
  const isFavorite = favorites.some((item) => item.id === weapon.uuid);

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <Link
        to="/weapons"
        className="inline-block text-rose-400 hover:text-rose-300 mb-6 font-medium"
      >
        ← Back to Weapons
      </Link>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-10">
        <div className="bg-slate-900 rounded-xl p-8 flex justify-center mb-8">
          <img
            src={weapon.displayIcon}
            alt={weapon.displayName}
            className="max-h-48 object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-rose-400">
              {shop?.categoryText || "Melee"}
            </span>
            <h1 className="text-4xl font-extrabold text-white mt-1">
              {weapon.displayName}
            </h1>

            <button
              onClick={() =>
                toggleFavorite({
                  id: weapon.uuid,
                  name: weapon.displayName,
                  image: weapon.displayIcon,
                  type: "weapons",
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

          <div className="bg-slate-900 border border-slate-700 px-5 py-3 rounded-xl">
            <span className="text-slate-400 text-xs block">Price</span>
            <span className="text-xl font-bold text-white">
              {shop?.cost ? `${shop.cost} Credits` : "Free"}
            </span>
          </div>
        </div>

        {stats && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Weapon Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs block">Fire Rate</span>
                <span className="text-lg font-bold text-white">
                  {stats.fireRate} / sec
                </span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs block">Magazine Size</span>
                <span className="text-lg font-bold text-white">
                  {stats.magazineSize}
                </span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs block">Reload Time</span>
                <span className="text-lg font-bold text-white">
                  {stats.reloadTimeSeconds} s
                </span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs block">Equip Time</span>
                <span className="text-lg font-bold text-white">
                  {stats.equipTimeSeconds} s
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default WeaponDetail;
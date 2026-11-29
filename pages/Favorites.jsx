import { Link } from "react-router-dom";

function Favorites({ favorites, toggleFavorite }) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-6">My Favorites</h1>

      {favorites.length === 0 ? (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-10 text-center">
          <p className="text-slate-300 text-lg mb-6">
            You haven't added any favorites yet. Start exploring!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/agents"
              className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Explore Agents
            </Link>
            <Link
              to="/weapons"
              className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Explore Weapons
            </Link>
            <Link
              to="/maps"
              className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Explore Maps
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden flex flex-col"
            >
              <Link
                to={`/${item.type}/${item.id}`}
                className="block bg-slate-900 p-4 h-44 flex items-center justify-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-36 object-contain"
                />
              </Link>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-semibold text-rose-400">
                    {item.type}
                  </span>
                  <Link
                    to={`/${item.type}/${item.id}`}
                    className="block text-lg font-bold text-white hover:text-rose-400"
                  >
                    {item.name}
                  </Link>
                </div>

                <button
                  onClick={() => toggleFavorite(item)}
                  className="text-xs bg-slate-700 hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;
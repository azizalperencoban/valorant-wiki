import { Link } from "react-router-dom";

function Navbar({ favoritesCount }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-bold tracking-wider text-rose-500">
          VALORANT <span className="text-white">WIKI</span>
        </Link>

        <ul className="flex flex-wrap items-center gap-5 text-sm md:text-base font-medium text-slate-300">
          <li>
            <Link to="/" className="hover:text-rose-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/agents" className="hover:text-rose-400 transition">
              Agents
            </Link>
          </li>
          <li>
            <Link to="/weapons" className="hover:text-rose-400 transition">
              Weapons
            </Link>
          </li>
          <li>
            <Link to="/maps" className="hover:text-rose-400 transition">
              Maps
            </Link>
          </li>
          <li>
            <Link to="/daily" className="text-rose-400 hover:text-rose-300 font-semibold transition">
              Daily Game
            </Link>
          </li>
          <li>
            <Link
              to="/favorites"
              className="hover:text-rose-400 transition flex items-center gap-1.5"
            >
              Favorites
              <span className="bg-rose-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {favoritesCount}
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/agents", label: "Agents" },
  { to: "/weapons", label: "Weapons" },
  { to: "/maps", label: "Maps" },
  { to: "/daily", label: "Daily Game", highlight: true },
];

function Navbar({ favoritesCount }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-bold tracking-wider text-rose-500">
          VALORANT <span className="text-white">WIKI</span>
        </Link>

        <ul className="flex flex-wrap items-center gap-5 text-sm md:text-base font-medium text-slate-300">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={
                  link.highlight
                    ? "text-rose-400 hover:text-rose-300 font-semibold transition"
                    : "hover:text-rose-400 transition"
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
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
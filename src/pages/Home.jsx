import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Welcome to <span className="text-rose-500">Valorant Wiki</span>
        </h1>
        <p className="text-slate-300 text-lg leading-relaxed">
          Explore playable agents, tactical weapons, and competitive maps from
          the Valorant universe. All data is fetched live from the Valorant API.
        </p>
      </div>

      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-rose-500/50 rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider bg-rose-600 text-white px-2.5 py-1 rounded">
            Daily Mini-Game
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
            Guess Today's Mystery Agent
          </h2>
          <p className="text-slate-300 mt-1">
            Test your Valorant knowledge using progressive role, ability, and
            portrait clues.
          </p>
        </div>
        <Link
          to="/daily"
          className="bg-rose-600 hover:bg-rose-500 text-white font-bold px-6 py-3 rounded-xl transition shrink-0"
        >
          Play Daily Challenge →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/agents"
          className="bg-slate-800 border border-slate-700 p-8 rounded-xl hover:border-rose-500 transition group"
        >
          <h2 className="text-2xl font-bold text-white group-hover:text-rose-400 mb-2">
            Agents
          </h2>
          <p className="text-slate-400">
            Discover all playable agents, their roles, and unique abilities.
          </p>
        </Link>

        <Link
          to="/weapons"
          className="bg-slate-800 border border-slate-700 p-8 rounded-xl hover:border-rose-500 transition group"
        >
          <h2 className="text-2xl font-bold text-white group-hover:text-rose-400 mb-2">
            Weapons
          </h2>
          <p className="text-slate-400">
            Browse rifles, pistols, snipers, and inspect their stats and prices.
          </p>
        </Link>

        <Link
          to="/maps"
          className="bg-slate-800 border border-slate-700 p-8 rounded-xl hover:border-rose-500 transition group"
        >
          <h2 className="text-2xl font-bold text-white group-hover:text-rose-400 mb-2">
            Maps
          </h2>
          <p className="text-slate-400">
            View all competitive and casual maps with coordinates and layouts.
          </p>
        </Link>
      </div>
    </section>
  );
}

export default Home;
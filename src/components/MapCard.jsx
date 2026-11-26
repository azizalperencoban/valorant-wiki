import { Link } from "react-router-dom";

function MapCard({ map }) {
  return (
    <Link
      to={`/maps/${map.uuid}`}
      className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-rose-500 transition flex flex-col group"
    >
      <div className="h-44 overflow-hidden bg-slate-900">
        <img
          src={map.splash}
          alt={map.displayName}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-xl font-bold text-white group-hover:text-rose-400">
            {map.displayName}
          </h2>
          {map.tacticalDescription && (
            <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-700 text-rose-300">
              {map.tacticalDescription}
            </span>
          )}
        </div>

        <p className="text-slate-400 text-xs">
          {map.coordinates || "Coordinates classified"}
        </p>
      </div>
    </Link>
  );
}

export default MapCard;
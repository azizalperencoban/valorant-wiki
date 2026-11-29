import { Link } from "react-router-dom";

function AgentCard({ agent }) {
  return (
    <Link
      to={`/agents/${agent.uuid}`}
      className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-rose-500 transition flex flex-col group"
    >
      <div className="bg-slate-900 p-4 flex items-center justify-center h-56">
        <img
          src={agent.displayIcon}
          alt={agent.displayName}
          className="h-44 w-44 object-contain group-hover:scale-105 transition"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-white group-hover:text-rose-400">
            {agent.displayName}
          </h2>
          {agent.role && (
            <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-700 text-rose-300">
              {agent.role.displayName}
            </span>
          )}
        </div>

        <p className="text-slate-400 text-sm line-clamp-3">
          {agent.description}
        </p>
      </div>
    </Link>
  );
}

export default AgentCard;
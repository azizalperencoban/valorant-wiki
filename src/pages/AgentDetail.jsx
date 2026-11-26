import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getAgentById } from "../services/api";

function cleanDescription(text) {
  if (!text) return "";
  return text.replace(/<[^>]*>/g, "");
}

function AgentDetail({ favorites, toggleFavorite }) {
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAgent() {
      try {
        setLoading(true);
        const data = await getAgentById(id);
        setAgent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAgent();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading agent details...
      </div>
    );
  }

  if (error || !agent) {
    return (
      <div className="text-center py-20 text-rose-400 text-xl">
        Failed to load agent details.
      </div>
    );
  }

  const isFavorite = favorites.some((item) => item.id === agent.uuid);

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <Link
        to="/agents"
        className="inline-block text-rose-400 hover:text-rose-300 mb-6 font-medium"
      >
        ← Back to Agents
      </Link>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex justify-center bg-slate-900 rounded-xl p-6">
          <img
            src={agent.fullPortrait || agent.displayIcon}
            alt={agent.displayName}
            className="max-h-96 object-contain"
          />
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-rose-400">
            {agent.role?.displayName}
          </span>
          <h1 className="text-4xl font-extrabold text-white mt-1 mb-4">
            {agent.displayName}
          </h1>

          <button
            onClick={() =>
              toggleFavorite({
                id: agent.uuid,
                name: agent.displayName,
                image: agent.displayIcon,
                type: "agents",
              })
            }
            className={`mb-6 px-4 py-2 rounded-lg font-semibold text-sm transition cursor-pointer ${
              isFavorite
                ? "bg-slate-700 text-rose-300 hover:bg-slate-600"
                : "bg-rose-600 text-white hover:bg-rose-500"
            }`}
          >
            {isFavorite ? "★ Remove from Favorites" : "☆ Add to Favorites"}
          </button>

          <p className="text-slate-300 leading-relaxed mb-6">
            {cleanDescription(agent.description)}
          </p>

          {agent.role && (
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
              <h2 className="text-sm font-bold text-slate-200 mb-1">
                Role: {agent.role.displayName}
              </h2>
              <p className="text-slate-400 text-sm">
                {cleanDescription(agent.role.description)}
              </p>
            </div>
          )}
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mt-12 mb-6">Abilities</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {agent.abilities
          .filter((ability) => ability.displayName)
          .map((ability) => (
            <div
              key={ability.slot}
              className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex gap-4 items-start"
            >
              {ability.displayIcon && (
                <img
                  src={ability.displayIcon}
                  alt={ability.displayName}
                  className="w-12 h-12 object-contain bg-slate-900 p-2 rounded-lg shrink-0"
                />
              )}
              <div>
                <h3 className="text-lg font-bold text-white">
                  {ability.displayName}
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  {cleanDescription(ability.description)}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}

export default AgentDetail;
import { useState, useEffect } from "react";
import { getAgents } from "../services/api";
import AgentCard from "../components/AgentCard";

function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    async function fetchAgents() {
      try {
        setLoading(true);
        const data = await getAgents();
        setAgents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAgents();
  }, []);

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch = agent.displayName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRole =
      selectedRole === "All" || agent.role?.displayName === selectedRole;
    return matchesSearch && matchesRole;
  });

  const visibleAgents = filteredAgents.slice(0, visibleCount);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading agents...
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
      <h1 className="text-3xl font-bold text-white mb-6">Agents</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search agent by name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setVisibleCount(8);
          }}
          className="flex-grow bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-rose-500"
        />

        <select
          value={selectedRole}
          onChange={(e) => {
            setSelectedRole(e.target.value);
            setVisibleCount(8);
          }}
          className="bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-rose-500"
        >
          <option value="All">All Roles</option>
          <option value="Duelist">Duelist</option>
          <option value="Initiator">Initiator</option>
          <option value="Controller">Controller</option>
          <option value="Sentinel">Sentinel</option>
        </select>
      </div>

      {visibleAgents.length === 0 ? (
        <p className="text-slate-400 text-center py-10">
          No agents found matching your criteria.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleAgents.map((agent) => (
            <AgentCard key={agent.uuid} agent={agent} />
          ))}
        </div>
      )}

      {visibleCount < filteredAgents.length && (
        <div className="text-center mt-10">
          <button
            onClick={() => setVisibleCount((prev) => prev + 8)}
            className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
          >
            Load More Agents
          </button>
        </div>
      )}
    </section>
  );
}

export default Agents;
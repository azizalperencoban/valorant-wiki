import { useState, useEffect } from "react";
import { getAgents } from "../services/api";

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

function getDailyIndex(total) {
  const today = getTodayString();
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) % total;
  }
  return hash;
}

function censorAgentName(text, name) {
  if (!text || !name) return "";
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(escaped, "gi"), "???");
}

function DailyGame() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isPractice, setIsPractice] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedId, setSelectedId] = useState("");
  const [guesses, setGuesses] = useState([]);
  const [won, setWon] = useState(false);

  const maxAttempts = 6;

  useEffect(() => {
    async function fetchAgents() {
      try {
        setLoading(true);
        const data = await getAgents();
        const sorted = [...data].sort((a, b) =>
          a.displayName.localeCompare(b.displayName)
        );
        setAgents(sorted);

        const savedRaw = localStorage.getItem("valorant_daily_game");
        if (savedRaw) {
          try {
            const saved = JSON.parse(savedRaw);
            if (saved.date === getTodayString()) {
              setGuesses(saved.guesses || []);
              setWon(Boolean(saved.won));
            }
          } catch {
            localStorage.removeItem("valorant_daily_game");
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAgents();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-300 text-xl">
        Loading daily challenge...
      </div>
    );
  }

  if (error || agents.length === 0) {
    return (
      <div className="text-center py-20 text-rose-400 text-xl">
        Failed to load daily challenge.
      </div>
    );
  }

  const targetIndex = isPractice ? practiceIndex : getDailyIndex(agents.length);
  const targetAgent = agents[targetIndex];
  const isGameOver = won || guesses.length >= maxAttempts;

  const availableAgents = agents.filter(
    (agent) => !guesses.includes(agent.uuid)
  );

  function handleGuess(e) {
    e.preventDefault();
    if (!selectedId || isGameOver) return;

    const updatedGuesses = [...guesses, selectedId];
    const hasWon = selectedId === targetAgent.uuid;

    setGuesses(updatedGuesses);
    setWon(hasWon);
    setSelectedId("");

    if (!isPractice) {
      localStorage.setItem(
        "valorant_daily_game",
        JSON.stringify({
          date: getTodayString(),
          guesses: updatedGuesses,
          won: hasWon,
        })
      );
    }
  }

  function startRandomPractice() {
    const randomIdx = Math.floor(Math.random() * agents.length);
    setIsPractice(true);
    setPracticeIndex(randomIdx);
    setGuesses([]);
    setWon(false);
    setSelectedId("");
  }

  function backToDaily() {
    setIsPractice(false);
    setSelectedId("");
    const savedRaw = localStorage.getItem("valorant_daily_game");
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved.date === getTodayString()) {
        setGuesses(saved.guesses || []);
        setWon(Boolean(saved.won));
        return;
      }
    }
    setGuesses([]);
    setWon(false);
  }

  let blurClass = "blur-xl";
  if (isGameOver) {
    blurClass = "blur-none";
  } else if (guesses.length >= 4) {
    blurClass = "blur-sm";
  } else if (guesses.length >= 2) {
    blurClass = "blur-md";
  }

  const basicAbility = targetAgent.abilities?.[0];
  const ultimateAbility =
    targetAgent.abilities?.find((a) => a.slot === "Ultimate") ||
    targetAgent.abilities?.[targetAgent.abilities.length - 1];

  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">
            {isPractice ? "Random Agent Practice" : "Guess Today's Agent"}
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {isPractice
              ? "Unlimited practice mode — guess the mystery agent!"
              : `Daily Challenge (${getTodayString()}) — Attempts: ${guesses.length} / ${maxAttempts}`}
          </p>
        </div>

        <div className="flex gap-2">
          {isPractice && (
            <button
              onClick={backToDaily}
              className="bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
            >
              Back to Daily
            </button>
          )}
          <button
            onClick={startRandomPractice}
            className="bg-slate-800 border border-slate-700 hover:border-rose-500 text-rose-400 text-sm font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Random Practice
          </button>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-8">
        <div className="bg-slate-900 rounded-xl p-6 flex flex-col items-center justify-center overflow-hidden">
          <img
            src={targetAgent.fullPortrait || targetAgent.displayIcon}
            alt="Mystery Agent"
            className={`h-60 object-contain transition-all duration-500 select-none ${blurClass}`}
          />
          <span className="text-xs text-slate-400 mt-3">
            {isGameOver
              ? targetAgent.displayName
              : "Image clears as you make guesses"}
          </span>
        </div>

    
        <div className="md:col-span-2 space-y-3">
          <h2 className="text-xl font-bold text-white mb-2">Clues</h2>

        
          <div className="bg-slate-900 border border-slate-700 p-3.5 rounded-xl">
            <span className="text-xs uppercase font-bold text-rose-400 block">
              Clue 1 — Role
            </span>
            <p className="text-slate-200 font-medium">
              {targetAgent.role?.displayName || "Unknown"}
            </p>
          </div>

         
          <div className="bg-slate-900 border border-slate-700 p-3.5 rounded-xl">
            <span className="text-xs uppercase font-bold text-rose-400 block">
              Clue 2 — Basic Ability
            </span>
            {guesses.length >= 1 || isGameOver ? (
              <div className="flex items-center gap-3 mt-1">
                {basicAbility?.displayIcon && (
                  <img
                    src={basicAbility.displayIcon}
                    alt="Ability"
                    className="w-8 h-8 object-contain"
                  />
                )}
                <p className="text-slate-200 font-medium">
                  {basicAbility?.displayName}
                </p>
              </div>
            ) : (
              <p className="text-slate-500 text-sm">
                Unlocks after 1 wrong guess
              </p>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-700 p-3.5 rounded-xl">
            <span className="text-xs uppercase font-bold text-rose-400 block">
              Clue 3 — Ultimate Ability
            </span>
            {guesses.length >= 2 || isGameOver ? (
              <div className="flex items-center gap-3 mt-1">
                {ultimateAbility?.displayIcon && (
                  <img
                    src={ultimateAbility.displayIcon}
                    alt="Ultimate"
                    className="w-8 h-8 object-contain"
                  />
                )}
                <p className="text-slate-200 font-medium">
                  {ultimateAbility?.displayName}
                </p>
              </div>
            ) : (
              <p className="text-slate-500 text-sm">
                Unlocks after 2 wrong guesses
              </p>
            )}
          </div>

    
          <div className="bg-slate-900 border border-slate-700 p-3.5 rounded-xl">
            <span className="text-xs uppercase font-bold text-rose-400 block">
              Clue 4 — Agent Bio
            </span>
            {guesses.length >= 3 || isGameOver ? (
              <p className="text-slate-300 text-sm mt-1">
                {censorAgentName(
                  targetAgent.description,
                  targetAgent.displayName
                )}
              </p>
            ) : (
              <p className="text-slate-500 text-sm">
                Unlocks after 3 wrong guesses
              </p>
            )}
          </div>
        </div>
      </div>

      {!isGameOver ? (
        <form onSubmit={handleGuess} className="flex flex-col sm:flex-row gap-3 mb-8">
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="flex-grow bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-rose-500"
          >
            <option value="">Select an agent to guess...</option>
            {availableAgents.map((agent) => (
              <option key={agent.uuid} value={agent.uuid}>
                {agent.displayName}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={!selectedId}
            className="bg-rose-600 hover:bg-rose-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold px-8 py-3 rounded-xl transition cursor-pointer"
          >
            Guess
          </button>
        </form>
      ) : (
        <div
          className={`p-6 rounded-2xl border mb-8 text-center ${
            won
              ? "bg-emerald-950/60 border-emerald-600 text-emerald-200"
              : "bg-rose-950/60 border-rose-600 text-rose-200"
          }`}
        >
          <h3 className="text-2xl font-extrabold mb-1">
            {won
              ? `Correct! It's ${targetAgent.displayName}!`
              : `Out of attempts! The agent was ${targetAgent.displayName}.`}
          </h3>
          <p className="text-sm opacity-90 mb-4">
            {won
              ? `You guessed it in ${guesses.length} ${guesses.length === 1 ? "try" : "tries"}.`
              : "Come back tomorrow for a new daily agent or try Random Practice!"}
          </p>
          <button
            onClick={startRandomPractice}
            className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-5 py-2.5 rounded-lg transition cursor-pointer"
          >
            Play Another Random Agent
          </button>
        </div>
      )}

      {guesses.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-white mb-3">Your Guesses</h3>
          <div className="space-y-2">
            {guesses
              .slice()
              .reverse()
              .map((guessId) => {
                const guessedAgent = agents.find((a) => a.uuid === guessId);
                if (!guessedAgent) return null;
                const isCorrect = guessedAgent.uuid === targetAgent.uuid;

                return (
                  <div
                    key={guessId}
                    className={`flex items-center justify-between p-3 rounded-xl border ${
                      isCorrect
                        ? "bg-emerald-950/50 border-emerald-600"
                        : "bg-slate-800 border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={guessedAgent.displayIcon}
                        alt={guessedAgent.displayName}
                        className="w-10 h-10 object-contain rounded-lg bg-slate-900 p-1"
                      />
                      <div>
                        <span className="font-bold text-white block">
                          {guessedAgent.displayName}
                        </span>
                        <span className="text-xs text-slate-400">
                          {guessedAgent.role?.displayName}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`text-sm font-bold px-3 py-1 rounded-lg ${
                        isCorrect
                          ? "bg-emerald-600 text-white"
                          : "bg-rose-600/20 text-rose-400"
                      }`}
                    >
                      {isCorrect ? "Correct!" : "Wrong"}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </section>
  );
}

export default DailyGame;
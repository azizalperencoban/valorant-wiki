import { Link } from "react-router-dom";

function WeaponCard({ weapon }) {
  const category = weapon.shopData?.categoryText || "Melee";
  const cost = weapon.shopData?.cost;

  return (
    <Link
      to={`/weapons/${weapon.uuid}`}
      className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-rose-500 transition flex flex-col group"
    >
      <div className="bg-slate-900 p-6 flex items-center justify-center h-44">
        <img
          src={weapon.displayIcon}
          alt={weapon.displayName}
          className="max-h-28 object-contain group-hover:scale-105 transition"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-white group-hover:text-rose-400">
            {weapon.displayName}
          </h2>
          <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-700 text-rose-300">
            {category}
          </span>
        </div>

        <p className="text-slate-400 text-sm">
          {cost ? `${cost} Credits` : "Free"}
        </p>
      </div>
    </Link>
  );
}

export default WeaponCard;
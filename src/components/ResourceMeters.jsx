import React from 'react';

export default function ResourceMeters({ morale = 100, budget = 100, techDebt = 0 }) {
  const clamp = (val) => Math.max(0, Math.min(100, val));

  const clampedMorale = clamp(morale);
  const clampedBudget = clamp(budget);
  const clampedTechDebt = clamp(techDebt);

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Team Morale */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-sm font-semibold">
          <span className="text-emerald-400">Team Morale</span>
          <span>{clampedMorale.toFixed(0)}%</span>
        </div>
        <div className="w-full h-3 bg-default-100 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)] rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${clampedMorale}%` }}
          />
        </div>
      </div>

      {/* Remaining Budget */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-sm font-semibold">
          <span className="text-amber-400">Remaining Budget</span>
          <span>{clampedBudget.toFixed(0)}%</span>
        </div>
        <div className="w-full h-3 bg-default-100 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)] rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${clampedBudget}%` }}
          />
        </div>
      </div>

      {/* Tech Debt */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-sm font-semibold">
          <span className="text-rose-500">Tech Debt</span>
          <span>{clampedTechDebt.toFixed(0)}%</span>
        </div>
        <div className="w-full h-3 bg-default-100 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.7)] rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${clampedTechDebt}%` }}
          />
        </div>
      </div>
    </div>
  );
}
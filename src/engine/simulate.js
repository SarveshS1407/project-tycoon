// engine/simulate.js
// 100% Deterministic, Math-Driven Technical Engineering Simulation Engine.
// Zero Randomness. Pure input-to-output mathematical logic.

export const ROLES = [
  { id: 'backend', name: 'Backend Engineer', specialty: 'Backend', icon: '⚙️' },
  { id: 'frontend', name: 'Frontend Engineer', specialty: 'Frontend', icon: '🎨' },
  { id: 'devops', name: 'DevOps / SRE', specialty: 'DevOps', icon: '☁️' },
  { id: 'qa', name: 'QA Specialist', specialty: 'QA', icon: '🧪' }
];

export const CATEGORIES = [
  { id: 'Backend', name: 'Backend & APIs' },
  { id: 'Frontend', name: 'Frontend & UI' },
  { id: 'DevOps', name: 'Cloud Infrastructure' },
  { id: 'QA', name: 'Testing & Refactoring' }
];

export function createTeamMember(name, { role = 'backend', speed = 5, quality = 7 } = {}) {
  return { 
    name: name || 'Dev', 
    role: role || 'backend',
    speed: Math.max(1, Math.min(10, Number(speed) || 5)), 
    quality: Math.max(1, Math.min(10, Number(quality) || 7)) 
  };
}

export function createMilestone(name, { category = 'Backend', effort = 15, assignedTo = null } = {}) {
  return { 
    name: name || 'Technical Task', 
    category: category || 'Backend',
    effort: Math.max(1, Number(effort) || 15), 
    initialEffort: Math.max(1, Number(effort) || 15),
    assignedTo: assignedTo || '', 
    status: 'pending', 
    dayCompleted: null 
  };
}

// Purely Deterministic Simulation Execution
export function runSimulation(milestones = [], team = [], deadlineDays = 30) {
  const log = [];
  let day = 0;
  const remaining = milestones.map(m => ({ ...m }));

  let morale = 100;
  let budget = 100;
  let techDebt = 0;
  const teamSize = Math.max(1, team.length);

  // Auto-assign unassigned milestones
  const defaultMemberName = team.length > 0 ? team[0].name : 'Dev';
  remaining.forEach(m => {
    if (!m.assignedTo || !team.some(t => t.name === m.assignedTo)) {
      m.assignedTo = defaultMemberName;
      log.push({ day: 1, text: `ℹ️ [AUTO-ASSIGN] "${m.name}" assigned to ${defaultMemberName}` });
    }
  });

  const maxDays = (Number(deadlineDays) || 30) + 15;

  while (remaining.some(m => m.status === 'pending') && day < maxDays) {
    day++;

    // Deterministic Rule 1: Daily Budget Burn Rate = 1% + (Team Size * 0.5%)
    const dailyBurn = 1 + (teamSize * 0.5);
    budget -= dailyBurn;

    // Process each pending milestone deterministically
    remaining.forEach(milestone => {
      if (milestone.status !== 'pending') return;

      const member = team.find(t => t.name === milestone.assignedTo) || team[0];
      if (!member) return;

      const memberRoleObj = ROLES.find(r => r.id === member.role) || ROLES[0];
      const isRoleMatched = memberRoleObj.specialty === milestone.category;
      
      // Deterministic Skill Multiplier: 1.4x bonus for role match, 0.7x penalty for mismatch
      const skillMultiplier = isRoleMatched ? 1.4 : 0.7;

      // Deterministic Efficiency = (Morale / 100) / (1 + TechDebt / 100)
      const efficiency = (morale / 100) / (1 + (techDebt / 100));

      // Deterministic Daily Work Output
      const dailyWork = (member.speed / 4) * skillMultiplier * efficiency;
      milestone.effort -= dailyWork;

      // Deterministic Tech Debt Accumulation & QA Cleanup
      const dailyDebtGen = Math.max(0, (member.speed - member.quality) * 0.4);
      const dailyRefactor = memberRoleObj.id === 'qa' ? 1.5 : (member.quality * 0.2);
      
      techDebt = Math.max(0, techDebt + dailyDebtGen - dailyRefactor);

      // Milestone Completion
      if (milestone.effort <= 0) {
        milestone.status = 'done';
        milestone.dayCompleted = day;
        morale = Math.min(100, morale + (isRoleMatched ? 8 : 4));
        log.push({ 
          day, 
          text: `✅ [DELIVERED] "${milestone.name}" (${milestone.category}) completed by ${member.name} [${memberRoleObj.name}]` 
        });
      }
    });

    // Clamp Resource Meters
    morale = Math.max(0, Math.min(100, morale));
    budget = Math.max(0, Math.min(100, budget));
    techDebt = Math.max(0, Math.min(100, techDebt));

    // Stop early if bankrupt
    if (budget <= 0) break;
  }

  const allDone = remaining.every(m => m.status === 'done');
  const success = allDone && day <= (Number(deadlineDays) || 30) && budget > 0;

  // Deterministic Competency Score Formula
  const daysAhead = Math.max(0, (Number(deadlineDays) || 30) - day);
  const rawScore = Math.round(
    (budget * 300) + 
    (morale * 200) + 
    ((100 - techDebt) * 250) + 
    (daysAhead * 600)
  );

  const finalScore = success ? rawScore : Math.round(rawScore * 0.15);

  let rank = 'F';
  let rankTitle = 'TERMINATED';
  let rankColor = 'text-rose-400 border-rose-500/50 bg-rose-500/10';

  if (success) {
    if (finalScore >= 90000) {
      rank = 'S+';
      rankTitle = 'LEGENDARY CTO';
      rankColor = 'text-amber-300 border-amber-400/80 bg-amber-500/20 shadow-[0_0_20px_rgba(251,191,36,0.6)]';
    } else if (finalScore >= 72000) {
      rank = 'A';
      rankTitle = 'PRINCIPAL ENG MANAGER';
      rankColor = 'text-purple-300 border-purple-400/80 bg-purple-500/20';
    } else if (finalScore >= 56000) {
      rank = 'B';
      rankTitle = 'SENIOR PROJECT LEAD';
      rankColor = 'text-cyan-300 border-cyan-400/80 bg-cyan-500/20';
    } else if (finalScore >= 40000) {
      rank = 'C';
      rankTitle = 'SCRUM MASTER';
      rankColor = 'text-emerald-300 border-emerald-400/80 bg-emerald-500/20';
    }
  }

  log.push({
    day: Math.max(1, day),
    text: success
      ? `🎉 MISSION SUCCESS: All deliverables shipped in ${day} days! (Score: ${finalScore.toLocaleString()} pts | Rank: ${rank} - ${rankTitle})`
      : budget <= 0
        ? `💸 BANKRUPT: Project ran out of budget on Day ${day}.`
        : `💥 DEADLINE CRASH: Exceeded target deadline on Day ${day}.`
  });

  return { 
    log, 
    success, 
    totalDays: day, 
    milestones: remaining, 
    morale: Math.round(morale), 
    budget: Math.round(budget), 
    techDebt: Math.round(techDebt), 
    score: finalScore, 
    rank, 
    rankTitle, 
    rankColor,
    daysAhead
  };
}

// Rival CTO PvP Benchmark Squad Generator
export function runPvPBenchmark(milestones = [], deadlineDays = 30) {
  // Rival AI CTO Squad (Balanced Squad)
  const rivalTeam = [
    createTeamMember('Rival_DevOps', { role: 'devops', speed: 7, quality: 8 }),
    createTeamMember('Rival_Backend', { role: 'backend', speed: 8, quality: 7 }),
    createTeamMember('Rival_Frontend', { role: 'frontend', speed: 7, quality: 8 })
  ];

  return runSimulation(milestones, rivalTeam, deadlineDays);
}
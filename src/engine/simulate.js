// engine/simulate.js

// A single team member has stats that affect simulation outcomes
export function createTeamMember(name, { speed = 5, reliability = 5, bugProneness = 3 } = {}) {
  return { name, speed, reliability, bugProneness };
}

// A milestone is a chunk of work assigned to a team member
export function createMilestone(name, { effort = 5, assignedTo = null } = {}) {
  return { name, effort, assignedTo, status: 'pending', dayCompleted: null };
}

// Random events that can occur on any given day
const RANDOM_EVENTS = [
  { text: 'Bug found in memory management logic.', delay: 1, chance: 0.15 },
  { text: 'Team member had a great focus day!', delay: -1, chance: 0.1 },
  { text: 'Unexpected server outage.', delay: 1, chance: 0.08 },
  { text: 'Client changed requirements mid-task.', delay: 2, chance: 0.05 },
];

// The core simulation function: takes milestones + team + deadline,
// returns a day-by-day log and final result
export function runSimulation(milestones, team, deadlineDays) {
  const log = [];
  let day = 0;
  const remaining = milestones.map(m => ({ ...m }));

  let morale = 100;
  let budget = 100;
  let techDebt = 0;

  while (remaining.some(m => m.status === 'pending') && day <= deadlineDays + 10) {
    day++;
    budget -= 1;

    remaining.forEach(milestone => {
      if (milestone.status !== 'pending') return;

      const member = team.find(t => t.name === milestone.assignedTo);
      if (!member) return;

      milestone.effort -= member.speed / 5;

      RANDOM_EVENTS.forEach(event => {
        const roll = Math.random();
        if (roll < event.chance * (member.bugProneness / 3)) {
          milestone.effort += event.delay;
          log.push({ day, text: `${event.text} (${milestone.name})` });

          if (event.delay > 0) {
            morale -= 3;
            budget -= 4;
            techDebt += 5;
          } else {
            morale += 3;
          }
        }
      });

      if (milestone.effort <= 0) {
        milestone.status = 'done';
        milestone.dayCompleted = day;
        morale += 2;
        log.push({ day, text: `✅ ${milestone.name} completed by ${member.name}` });
      }
    });

    morale = Math.max(0, Math.min(100, morale));
    budget = Math.max(0, Math.min(100, budget));
    techDebt = Math.max(0, Math.min(100, techDebt));
  }

  const success = day <= deadlineDays && budget > 0;
  log.push({
    day,
    text: success
      ? `🎉 Project completed on Day ${day} — before the Day ${deadlineDays} deadline!`
      : budget <= 0
        ? `💸 Project crashed — ran out of budget on Day ${day}.`
        : `💥 Project crashed — finished Day ${day}, missed deadline of Day ${deadlineDays}.`,
  });

  return { log, success, totalDays: day, milestones: remaining, morale, budget, techDebt };
}
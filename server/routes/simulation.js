import express from 'express';
import { runSimulation } from '../../src/engine/simulate.js';
import { readDb, writeDb } from '../db.js';

const router = express.Router();

// Run Server-Side Simulation
router.post('/run', (req, res) => {
  const { milestones = [], team = [], deadlineDays = 30, userId = 'usr_guest' } = req.body;

  if (team.length === 0 || milestones.length === 0) {
    return res.status(400).json({ success: false, message: 'Simulation requires at least 1 team member and 1 milestone' });
  }

  // Execute simulation engine logic on server
  const result = runSimulation(milestones, team, deadlineDays);

  // Update global stats counter in database
  const db = readDb();
  db.stats.totalSimulationsRun = (db.stats.totalSimulationsRun || 0) + 1;
  if (result.success) {
    db.stats.totalProjectsShipped = (db.stats.totalProjectsShipped || 0) + 1;
  }
  writeDb(db);

  return res.json({
    success: true,
    result,
    stats: db.stats
  });
});

export default router;

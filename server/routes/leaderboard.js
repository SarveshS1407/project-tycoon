import express from 'express';
import { readDb, writeDb } from '../db.js';

const router = express.Router();

// Get Global Leaderboard
router.get('/', (req, res) => {
  const db = readDb();
  const sorted = [...(db.leaderboard || [])].sort((a, b) => b.score - a.score);
  return res.json({ success: true, leaderboard: sorted });
});

// Submit Score to Leaderboard
router.post('/submit', (req, res) => {
  const { username = '@developer', score = 50000, projectDays = 20, successRate = 90.0 } = req.body;
  const db = readDb();

  const entry = {
    id: `lb_${Date.now()}`,
    username,
    score: Math.round(score),
    projectDays,
    successRate,
    createdAt: new Date().toISOString()
  };

  db.leaderboard.push(entry);
  db.leaderboard.sort((a, b) => b.score - a.score);
  db.leaderboard = db.leaderboard.slice(0, 50); // Keep top 50

  writeDb(db);
  return res.json({ success: true, message: 'Score submitted to leaderboard!', entry });
});

// Get Global Telemetry Stats
router.get('/stats', (req, res) => {
  const db = readDb();
  return res.json({ success: true, stats: db.stats });
});

export default router;

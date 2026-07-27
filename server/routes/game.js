import express from 'express';
import { readDb, writeDb } from '../db.js';

const router = express.Router();

// Save Game State
router.post('/save', (req, res) => {
  const { userId = 'usr_guest', team = [], milestones = [], deadline = 30, theme = 'gold' } = req.body;
  const db = readDb();

  db.saves[userId] = {
    userId,
    team,
    milestones,
    deadline,
    theme,
    updatedAt: new Date().toISOString()
  };

  writeDb(db);
  return res.json({ success: true, message: 'Game state saved to cloud database', savedAt: db.saves[userId].updatedAt });
});

// Load Game State
router.get('/load', (req, res) => {
  const userId = req.query.userId || 'usr_guest';
  const db = readDb();
  const saveState = db.saves[userId];

  if (!saveState) {
    return res.json({ success: false, message: 'No save file found for user', saveData: null });
  }

  return res.json({ success: true, saveData: saveState });
});

router.get('/load/:userId', (req, res) => {
  const userId = req.params.userId || 'usr_guest';
  const db = readDb();
  const saveState = db.saves[userId];

  if (!saveState) {
    return res.json({ success: false, message: 'No save file found for user', saveData: null });
  }

  return res.json({ success: true, saveData: saveState });
});

// Reset Game State
router.delete('/reset', (req, res) => {
  const userId = req.query.userId || 'usr_guest';
  const db = readDb();

  delete db.saves[userId];
  writeDb(db);

  return res.json({ success: true, message: 'Save state cleared successfully' });
});

router.delete('/reset/:userId', (req, res) => {
  const userId = req.params.userId || 'usr_guest';
  const db = readDb();

  delete db.saves[userId];
  writeDb(db);

  return res.json({ success: true, message: 'Save state cleared successfully' });
});

export default router;

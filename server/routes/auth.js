import express from 'express';
import { readDb, writeDb } from '../db.js';

const router = express.Router();

// Google Sign-In Endpoint
router.post('/google', (req, res) => {
  const { name = 'Alex Rivera (Google)', email = 'alex@example.com' } = req.body;
  const db = readDb();
  
  let user = db.users.find(u => u.provider === 'Google' && u.email === email);
  if (!user) {
    user = {
      id: `usr_google_${Date.now()}`,
      name,
      email,
      provider: 'Google',
      avatar: 'https://lh3.googleusercontent.com/a/default-user',
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    writeDb(db);
  }

  return res.json({
    success: true,
    message: 'Authenticated with Google successfully',
    user,
    token: `token_g_${user.id}`
  });
});

// GitHub Connect Endpoint
router.post('/github', (req, res) => {
  const { name = '@dev_lead (GitHub)', username = 'dev_lead' } = req.body;
  const db = readDb();

  let user = db.users.find(u => u.provider === 'GitHub' && u.username === username);
  if (!user) {
    user = {
      id: `usr_github_${Date.now()}`,
      name,
      username,
      provider: 'GitHub',
      avatar: 'https://github.com/identicons/dev.png',
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    writeDb(db);
  }

  return res.json({
    success: true,
    message: 'Connected with GitHub successfully',
    user,
    token: `token_gh_${user.id}`
  });
});

// Guest Operator Session Endpoint
router.post('/guest', (req, res) => {
  const user = {
    id: 'usr_guest',
    name: 'Guest Operator',
    provider: 'Guest',
    avatar: 'G',
    createdAt: new Date().toISOString()
  };
  return res.json({ success: true, user, token: 'token_guest' });
});

// Current User Profile Endpoint
router.get('/me', (req, res) => {
  const db = readDb();
  const guestUser = db.users[0];
  return res.json({ success: true, user: guestUser });
});

export default router;

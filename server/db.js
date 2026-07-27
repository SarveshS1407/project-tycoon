import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure database directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial database schema & seed data
const initialData = {
  users: [
    { id: 'usr_guest', name: 'Guest Operator', provider: 'Guest', avatar: 'G', createdAt: new Date().toISOString() },
    { id: 'usr_google_1', name: 'Alex Rivera (Google)', provider: 'Google', avatar: 'https://lh3.googleusercontent.com/a/default-user', createdAt: new Date().toISOString() },
    { id: 'usr_github_1', name: '@dev_lead (GitHub)', provider: 'GitHub', avatar: 'https://github.com/identicons/dev.png', createdAt: new Date().toISOString() }
  ],
  saves: {},
  leaderboard: [
    { id: 'lb_1', username: '@dev_god', score: 98400, projectDays: 14, successRate: 98.5, createdAt: '2026-07-26T10:00:00Z' },
    { id: 'lb_2', username: '@tech_lead_99', score: 84100, projectDays: 18, successRate: 92.1, createdAt: '2026-07-26T12:30:00Z' },
    { id: 'lb_3', username: '@cyber_tycoon', score: 79250, projectDays: 20, successRate: 89.4, createdAt: '2026-07-26T15:45:00Z' },
    { id: 'lb_4', username: '@fullstack_ninja', score: 71800, projectDays: 22, successRate: 85.0, createdAt: '2026-07-27T08:15:00Z' }
  ],
  stats: {
    totalProjectsShipped: 1420,
    totalSimulationsRun: 4890,
    globalSuccessRate: 89.4,
    averageDaysToShip: 19.2
  }
};

// Read database
export function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      writeDb(initialData);
      return initialData;
    }
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading db.json, returning fallback:', err);
    return initialData;
  }
}

// Write database
export function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing db.json:', err);
  }
}

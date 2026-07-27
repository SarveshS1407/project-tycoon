# 🏙️ Project Tycoon v3.0 PRO

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-5.2-000000?logo=express)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![HeroUI](https://img.shields.io/badge/HeroUI-v3.2-000000)](https://heroui.com/)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen)](https://github.com/SarveshS1407/project-tycoon)

> **Project Tycoon** is a full-stack, gamified software project management simulation web application built with **React 19**, **Vite**, **Tailwind CSS v4**, **HeroUI v3**, and an **Express.js REST API** backend. It models the real-world trade-offs of engineering leadership: balancing developer coding velocity against technical debt accumulation, team morale, and financial budget burn.

---

## 🌟 Core Features & Gameplay Mechanics

### 🧮 1. 100% Deterministic Mathematical Engine
Eliminates arbitrary randomness. Output is governed by strict mathematical equations:
* **Daily Work Velocity Formula**:
  $$\text{Velocity} = \frac{(\text{Dev Speed} / 4) \times \text{Skill Match Multiplier}}{1 + \frac{\text{Tech Debt}}{100}}$$
* **Skill Match Multipliers**:
  * **$1.4\times$ Velocity Bonus** when an engineer's technical role matches the deliverable category (e.g. *Backend Engineer* assigned to *Backend & APIs*).
  * **$0.7\times$ Penalty** when assigned outside specialty.
* **Technical Debt & Refactoring Mechanics**:
  $$\text{Daily Debt} = \max\left(0, \frac{\text{Dev Speed} - \text{Dev Quality}}{2} \times 0.4\right)$$
  * High-speed, low-quality engineers generate code debt daily.
  * **QA Specialists** automatically refactor and scrub $1.5\%$ Tech Debt per day.

---

### ⚔️ 2. PvP Rival CTO Head-to-Head Benchmark Arena
Pit your custom squad head-to-head against an optimized **Rival AI CTO Squad** on the exact same project scope:
* Renders a side-by-side **PvP Arena Dashboard** comparing **Final Scores**, **Total Shipping Days**, **Technical Debt %**, and **Remaining Budget %**.
* Declares the winner: **`🏆 PLAYER VICTORIOUS`** or **`🤖 RIVAL AI VICTORIOUS`**!

---

### 🏆 3. CTO Competency Rating & Executive Ranking
Evaluates management performance at project completion into official executive tiers based on a weighted competency score:
* **`S+` Rank — LEGENDARY CTO** ($\ge 90,000\text{ pts}$): Glowing Gold Badge for delivering ahead of schedule with zero tech debt and high team morale.
* **`A` Rank — PRINCIPAL ENG MANAGER** ($\ge 72,000\text{ pts}$): Outstanding delivery with minimal burn.
* **`B` Rank — SENIOR PROJECT LEAD** ($\ge 56,000\text{ pts}$): Solid execution with minor trade-offs.
* **`C` Rank — SCRUM MASTER** ($\ge 40,000\text{ pts}$): Narrowly delivered before deadline.
* **`F` Rank — TERMINATED**: Project crashed or ran out of budget.

---

### 🎮 4. Cyberpunk Game HUD & Interactive Dock
* **Circular Glowing Dock**: Rest buttons are pure circular icons (`w-12 h-12 rounded-full`). Hovering or touching an icon triggers an intense theme-colored neon halo glow (`shadow-[0_0_30px_...]`), scales the icon (`scale-125`), and reveals a floating text label badge above the dock.
* **Dynamic Theme Canvas**: Switch between **Gold Vault**, **Cyber Purple**, **Holo Cyan**, and **Alarm Red** animated canvas backgrounds.
* **Highlighted In-Game Operator Manual**: Access the full strategy guide and live calculation sandbox during active gameplay without interrupting your simulation state.

---

### 🔊 5. Retro Arcade Web Audio API Synthesizer
Zero-dependency Web Audio API sound engine providing audio feedback:
* **Tactile UI Clicks** on buttons and member recruitment.
* **Rhythmic Simulation Ticks** as days stream in real-time.
* **Warning Buzzes** on bug regressions and outages.
* **8-Bit Arpeggiated Victory Fanfares** when winning PvP battles.

---

### 🚀 6. Full Express.js REST API Backend
* **Authentication API**: Supports Google OAuth, GitHub OAuth, and Guest Operator sessions.
* **Cloud Game State API**: Save, load, and reset team rosters, deliverables, deadlines, and active themes.
* **Leaderboard & Telemetry API**: Global high score submission and community telemetry stats.

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | React 19, Tailwind CSS v4, HeroUI v3 | Modern component layout, responsive design tokens, glassmorphic HUD |
| **Icons & Visuals** | Lucide React, HTML5 Canvas | Iconography, dynamic particle systems, neon light rays, radar grids |
| **State & Audio** | React Hooks, Web Audio API | Local state management, real-time log streaming, synth sound effects |
| **Backend API** | Node.js, Express.js 5, CORS | REST API server, authentication, cloud state storage, leaderboards |
| **Persistence** | File-Based JSON DB (`server/data/db.json`) | Atomic zero-dependency database storage across server restarts |
| **Package Manager** | pnpm (with `shamefully-hoist=true`) | High-performance dependency hoisting and fast installs |

---

## 📂 Project Architecture

```
project-tycoon/
├── public/
│   ├── Project_Tycoon_Complete_Mastery_Guide.pdf
│   └── Project_Tycoon_Line_By_Line_Code_Mastery_Atlas.pdf
├── server/
│   ├── data/
│   │   └── db.json                  # Persistent JSON Database
│   ├── routes/
│   │   ├── auth.js                  # OAuth & Guest Auth APIs
│   │   ├── game.js                  # Save / Load / Reset APIs
│   │   ├── leaderboard.js           # Leaderboard & Stats APIs
│   │   └── simulation.js            # Server-Side Simulation API
│   ├── db.js                        # File Database Store Engine
│   └── index.js                     # Main Express REST API Server
├── src/
│   ├── components/
│   │   ├── AboutGame.jsx            # About the Game Info Screen
│   │   ├── AnimatedBackground.jsx   # Theme HTML5 Canvas Engine
│   │   ├── GameButton.jsx           # AAA Styled Interactive Buttons
│   │   ├── HowToPlay.jsx            # Telemetry Sandbox & Blueprint
│   │   ├── ResourceMeters.jsx       # Morale, Budget & Tech Debt Bars
│   │   └── TitleScreen.jsx          # Hero Mission Control & HUD Dock
│   ├── engine/
│   │   └── simulate.js              # Deterministic Math & PvP Engine
│   ├── utils/
│   │   └── audio.js                 # Web Audio API Synth Effects
│   ├── App.jsx                      # Main Application & PvP Arena
│   ├── index.css                    # Tailwind CSS v4 Design Tokens
│   └── main.jsx                     # Vite Application Entry Point
├── .npmrc                           # pnpm Hoisting Configuration
├── package.json
└── README.md
```

---

## 📡 REST API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns backend operational status, version, and uptime |
| `POST` | `/api/auth/google` | Google Sign-In authentication session |
| `POST` | `/api/auth/github` | GitHub Connect authentication session |
| `POST` | `/api/auth/guest` | Guest Operator session endpoint |
| `POST` | `/api/game/save` | Save active team, deliverables, deadline & theme to cloud |
| `GET` | `/api/game/load/:userId` | Load saved game state for active profile |
| `DELETE` | `/api/game/reset/:userId` | Reset cloud save state |
| `POST` | `/api/simulation/run` | Execute server-side deterministic simulation |
| `GET` | `/api/leaderboard` | Retrieve global developer high score rankings |
| `POST` | `/api/leaderboard/submit` | Submit high score to global leaderboard |

---

## 🚀 Getting Started

### Prerequisites
* **Node.js**: v18.0.0 or higher
* **pnpm**: v8.0.0 or higher

### Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/SarveshS1407/project-tycoon.git
   cd project-tycoon
   ```

2. **Install Dependencies**:
   ```bash
   npx pnpm install
   ```

3. **Start the Backend API Server**:
   ```bash
   node server/index.js
   # 🚀 Server running on http://localhost:3001
   ```

4. **Start the Frontend Dev Server** (in a second terminal):
   ```bash
   npx pnpm dev
   # ➜ Local: http://localhost:5174/
   ```

5. **Build for Production**:
   ```bash
   npx pnpm exec vite build
   # Generates optimized bundle in dist/
   ```

---

## 📜 Version Control & Conventional Commit History

All features in this repository were committed incrementally adhering to **Conventional Commits**:

| Commit Hash | Date | Type | Description |
| :--- | :--- | :--- | :--- |
| `2e5e160` | Jul 23 | `chore` | `chore(deps): configure pnpm shamefully-hoist and tailwind-variants` |
| `3046ed2` | Jul 24 | `feat` | `feat(ui): refactor index.css design tokens and animated canvas themes` |
| `72b3859` | Jul 24 | `feat` | `feat(ui): redesign TitleScreen with Game HUD circular dock and social auth` |
| `fd90530` | Jul 25 | `feat` | `feat(engine): upgrade simulation engine to 100% deterministic math model` |
| `2830eb0` | Jul 25 | `feat` | `feat(docs): build interactive telemetry sandbox and operator manual` |
| `538f1c6` | Jul 26 | `feat` | `feat(game): implement PvP Rival CTO Benchmark Arena and role specialization` |
| `8f8d16d` | Jul 27 | `feat` | `feat(api): add Express REST API server with auth, game save/load & leaderboard` |

---

## 📄 License & Study Resources

This project is open-source under the **MIT License**.

Included in the repository are two comprehensive PDF study guides:
* 📄 **[Project Tycoon Complete Mastery Guide](public/Project_Tycoon_Complete_Mastery_Guide.pdf)**
* 📄 **[Line-by-Line Code & Visual Atlas](public/Project_Tycoon_Line_By_Line_Code_Mastery_Atlas.pdf)**

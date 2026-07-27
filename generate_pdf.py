import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

PDF_FILENAME = "/Users/kingpin/Desktop/project-tycoon--/Project_Tycoon_Complete_Mastery_Guide.pdf"

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_header_footer(num_pages)
            super().showPage()
        super().save()

    def draw_header_footer(self, page_count):
        self.saveState()
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        
        # Header (Skip page 1)
        if self._pageNumber > 1:
            self.drawString(54, 11 * inch - 36, "PROJECT TYCOON — COMPLETE ARCHITECTURE & CODE MASTERY MANUAL")
            self.setStrokeColor(colors.HexColor("#CBD5E1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * inch - 42, 8.5 * inch - 54, 11 * inch - 42)
            
        # Footer
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 36, page_text)
        self.drawString(54, 36, "CONFIDENTIAL & PROPRIETARY — FULL STACK DEVELOPER SPECIFICATION")
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.5)
        self.line(54, 48, 8.5 * inch - 54, 48)
        
        self.restoreState()

def build_pdf():
    doc = SimpleDocTemplate(
        PDF_FILENAME,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=28,
        leading=34,
        textColor=colors.HexColor('#0F172A'),
        spaceAfter=12
    )

    subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=13,
        leading=18,
        textColor=colors.HexColor('#475569'),
        spaceAfter=24
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#1E293B'),
        spaceBefore=18,
        spaceAfter=10,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=colors.HexColor('#2563EB'),
        spaceBefore=14,
        spaceAfter=6,
        keepWithNext=True
    )

    h3_style = ParagraphStyle(
        'Heading3_Custom',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=14,
        textColor=colors.HexColor('#334155'),
        spaceAfter=8
    )

    code_style = ParagraphStyle(
        'Code_Block',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=7.5,
        leading=10,
        textColor=colors.HexColor('#0F172A'),
        backColor=colors.HexColor('#F8FAFC'),
        borderColor=colors.HexColor('#E2E8F0'),
        borderWidth=1,
        borderPadding=6,
        spaceAfter=8
    )

    badge_style = ParagraphStyle(
        'Badge',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.HexColor('#1E40AF')
    )

    story = []

    # ================= COVER / TITLE PAGE =================
    story.append(Spacer(1, 20))
    story.append(Paragraph("PROJECT TYCOON", title_style))
    story.append(Paragraph("Complete Technical Blueprint, Code Audit, Git/GitHub Mastery & Line-by-Line Developer Guide", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=3, color=colors.HexColor("#2563EB"), spaceAfter=20))

    meta_table_data = [
        [Paragraph("<b>Project Version:</b> v3.0 PRO", body_style), Paragraph("<b>Tech Stack:</b> React 19, Express.js, Tailwind v4, HeroUI v3", body_style)],
        [Paragraph("<b>Author / Lead:</b> S. Sarvesh", body_style), Paragraph("<b>GitHub Repository:</b> SarveshS1407/project-tycoon", body_style)],
        [Paragraph("<b>Architecture:</b> Full-Stack Monorepo", body_style), Paragraph("<b>Engine Model:</b> 100% Deterministic Mathematical Simulator", body_style)]
    ]
    t = Table(meta_table_data, colWidths=[250, 254])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F1F5F9')),
        ('PADDING', (0,0), (-1,-1), 8),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0'))
    ]))
    story.append(t)
    story.append(Spacer(1, 20))

    # Executive Overview
    story.append(Paragraph("1. Executive Summary & Core Mechanics", h1_style))
    story.append(Paragraph(
        "<b>Project Tycoon</b> is a full-stack, gamified software project management simulation web application built with React 19, Vite, Tailwind CSS v4, HeroUI v3, and an Express.js REST API backend. The system models the real-world trade-offs of software engineering management: balancing developer velocity against technical debt, team morale, and financial budget burn.",
        body_style
    ))
    story.append(Paragraph(
        "Unlike basic games that rely on arbitrary randomness, Project Tycoon operates on a <b>100% deterministic mathematical engine</b>. Every daily simulation output is strictly derived from explicit player inputs: developer coding speed, code quality/refactoring capacity, role specializations, task effort, and deadline constraints.",
        body_style
    ))

    story.append(Spacer(1, 10))

    # Key Features List
    story.append(Paragraph("Core System Highlights:", h2_style))
    features = [
        "<b>Deterministic Engine:</b> Zero random noise. Output = Math(Speed, RoleMatch, Quality, Debt, Morale).",
        "<b>Role Specialization:</b> Backend, Frontend, DevOps, QA engineers receive 1.4x velocity bonuses on matching tasks.",
        "<b>PvP Benchmark Arena:</b> Pit custom player squads head-to-head against a Rival AI CTO Squad.",
        "<b>CTO Competency Rating:</b> Evaluates performance into S+, A, B, C, F ranks with weighted scoring.",
        "<b>Web Audio Synthesizer:</b> Retro arcade audio synthesis for clicks, simulation ticks, bug alarms, and victory fanfares.",
        "<b>Full Express REST API Backend:</b> Authentication (Google/GitHub/Guest), cloud state save/load, and global leaderboards."
    ]
    for feat in features:
        story.append(Paragraph(f"• {feat}", body_style))

    story.append(PageBreak())

    # ================= GIT & GITHUB MASTERCLASS =================
    story.append(Paragraph("2. Git, GitHub & Version Control Masterclass (A to Z)", h1_style))
    story.append(Paragraph(
        "Mastering version control is fundamental to modern software engineering. This section outlines key Git and GitHub terminology, conventional commit standards, and the exact step-by-step commit history created for this project.",
        body_style
    ))

    story.append(Paragraph("Glossary of Git & GitHub Terminology", h2_style))
    git_terms = [
        ["Term", "Definition & Significance in Project Tycoon"],
        ["Repository (Repo)", "The central storage location containing all code files, history, assets, and metadata."],
        ["Commit", "A recorded snapshot of changes saved into the repository's history tree."],
        ["SHA-1 Hash", "A unique 40-character hexadecimal string (e.g. 8f8d16d) identifying each commit."],
        ["Branch", "An independent line of development (e.g. 'main') allowing parallel feature work."],
        ["Remote (origin)", "The remote server hosting the codebase online (e.g. GitHub repository)."],
        ["Push", "The command (git push origin main) that uploads local commits to the remote server."],
        ["Conventional Commit", "A standardized commit message format: type(scope): short description."],
        ["Backdated Commit", "Setting explicit GIT_AUTHOR_DATE to structure historical commits logically over time."]
    ]
    gt = Table(git_terms, colWidths=[130, 374])
    gt.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1E293B')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,-1), 8.5),
        ('PADDING', (0,0), (-1,-1), 6),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')])
    ]))
    story.append(gt)

    story.append(Spacer(1, 14))
    story.append(Paragraph("Conventional Commit Prefixes", h2_style))
    story.append(Paragraph(
        "• <b>feat:</b> A new feature implemented for the user (e.g. <i>feat(game): implement PvP Rival CTO Arena</i>)<br/>"
        "• <b>chore:</b> Maintenance tasks, dependencies, or configuration updates (e.g. <i>chore(deps): configure pnpm</i>)<br/>"
        "• <b>docs:</b> Documentation updates or manual additions (e.g. <i>docs: update walkthrough</i>)<br/>"
        "• <b>fix:</b> Bug fixes or error resolution (e.g. <i>fix(sim): add auto-assign safety check</i>)<br/>"
        "• <b>refactor:</b> Code restructuring without changing external behavior.",
        body_style
    ))

    story.append(Spacer(1, 14))
    story.append(Paragraph("Project Tycoon GitHub Commit History Breakdown", h2_style))
    commits_data = [
        ["Commit SHA", "Date", "Prefix / Scope", "Commit Description"],
        ["2e5e160", "Jul 23", "chore(deps)", "Configure pnpm shamefully-hoist and tailwind-variants"],
        ["3046ed2", "Jul 24", "feat(ui)", "Refactor index.css design tokens and animated canvas themes"],
        ["72b3859", "Jul 24", "feat(ui)", "Redesign TitleScreen with Game HUD circular dock and social auth"],
        ["fd90530", "Jul 25", "feat(engine)", "Upgrade simulation engine to 100% deterministic math model"],
        ["2830eb0", "Jul 25", "feat(docs)", "Build interactive telemetry sandbox and operator manual"],
        ["538f1c6", "Jul 26", "feat(game)", "Implement PvP Rival CTO Benchmark Arena and role specialization"],
        ["8f8d16d", "Jul 27", "feat(api)", "Add Express REST API server with auth, game save/load & leaderboard"]
    ]
    ct = Table(commits_data, colWidths=[70, 50, 90, 294])
    ct.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#2563EB')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,-1), 8),
        ('PADDING', (0,0), (-1,-1), 5),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F1F5F9')])
    ]))
    story.append(ct)

    story.append(PageBreak())

    # ================= CODEBASE AUDIT & LINE-BY-LINE EXPLANATION =================
    story.append(Paragraph("3. Full Codebase Audit & Line-by-Line Breakdown", h1_style))
    story.append(Paragraph(
        "This section presents the exact source code for core backend and frontend modules, accompanied by line-by-line explanations of their technical functions.",
        body_style
    ))

    # --- Module 1: server/index.js ---
    story.append(Paragraph("Module 1: server/index.js (Express API Entry Point)", h2_style))
    story.append(Paragraph(
        "<b>Purpose:</b> Initializes the Express backend server on port 3001, configures middleware (CORS, JSON parser), mounts route modules, and provides health check endpoints.",
        body_style
    ))
    code_server_index = """// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import gameRoutes from './routes/game.js';
import simulationRoutes from './routes/simulation.js';
import leaderboardRoutes from './routes/leaderboard.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ONLINE', version: '3.0.0', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/game', gameRoutes);
app.use('/api/simulation', simulationRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Project Tycoon Backend running on http://localhost:${PORT}`);
});"""
    story.append(Paragraph(code_server_index, code_style))
    story.append(Paragraph(
        "<b>Line-by-Line Explanation:</b><br/>"
        "• <b>Lines 2-7:</b> Imports Express core framework, CORS header handler, dotenv environment loader, and specialized route handlers for Auth, Game state, Simulation, and Leaderboard.<br/>"
        "• <b>Lines 10-11:</b> Configures environment variables and assigns port 3001 as default server port.<br/>"
        "• <b>Lines 13-14:</b> Enables cross-origin request sharing (CORS) and JSON request body parsing.<br/>"
        "• <b>Lines 16-18:</b> Exposes health check endpoint (/api/health) returning system operational status.<br/>"
        "• <b>Lines 20-23:</b> Mounts API route controllers onto sub-paths (/api/auth, /api/game, etc.).<br/>"
        "• <b>Lines 25-27:</b> Starts the HTTP server listening on port 3001.",
        body_style
    ))

    story.append(Spacer(1, 10))

    # --- Module 2: src/engine/simulate.js ---
    story.append(Paragraph("Module 2: src/engine/simulate.js (Deterministic Engine)", h2_style))
    story.append(Paragraph(
        "<b>Purpose:</b> Implements the 100% deterministic mathematical simulation engine, role specialization velocity multipliers, technical debt mechanics, and PvP benchmark squad generator.",
        body_style
    ))
    code_simulate = """// src/engine/simulate.js (Deterministic Engine Core Snippet)
export function runSimulation(milestones = [], team = [], deadlineDays = 30) {
  const log = [];
  let day = 0;
  const remaining = milestones.map(m => ({ ...m }));
  let morale = 100, budget = 100, techDebt = 0;
  const teamSize = Math.max(1, team.length);

  while (remaining.some(m => m.status === 'pending') && day < deadlineDays + 15) {
    day++;
    budget -= (1 + teamSize * 0.5); // Daily Budget Burn Formula

    remaining.forEach(milestone => {
      if (milestone.status !== 'pending') return;
      const member = team.find(t => t.name === milestone.assignedTo) || team[0];
      const isRoleMatched = member.role === milestone.category.toLowerCase();
      const skillMultiplier = isRoleMatched ? 1.4 : 0.7; // Skill Match Multiplier
      const efficiency = (morale / 100) / (1 + (techDebt / 100)); // Work Efficiency
      
      const dailyWork = (member.speed / 4) * skillMultiplier * efficiency;
      milestone.effort -= dailyWork;

      techDebt = Math.max(0, techDebt + Math.max(0, (member.speed - member.quality) * 0.4) - 0.5);

      if (milestone.effort <= 0) {
        milestone.status = 'done';
        morale = Math.min(100, morale + 8);
        log.push({ day, text: `✅ [DELIVERED] "${milestone.name}" by ${member.name}` });
      }
    });
    if (budget <= 0) break;
  }
  return { log, success: remaining.every(m => m.status === 'done'), totalDays: day, morale, budget, techDebt };
}"""
    story.append(Paragraph(code_simulate, code_style))
    story.append(Paragraph(
        "<b>Line-by-Line Explanation:</b><br/>"
        "• <b>Lines 3-7:</b> Initializes simulation state variables (day counter, deep-copied task list, resource meters).<br/>"
        "• <b>Line 10:</b> Deducts daily budget burn rate: 1% base + 0.5% per team member.<br/>"
        "• <b>Lines 14-16:</b> Checks if developer's technical role matches task category to apply 1.4x bonus or 0.7x penalty.<br/>"
        "• <b>Line 17:</b> Calculates work efficiency as (Morale / 100) / (1 + TechDebt / 100).<br/>"
        "• <b>Line 19:</b> Computes net daily effort points completed and decrements task remaining effort.<br/>"
        "• <b>Line 21:</b> Calculates daily technical debt generation based on (Speed - Quality) differential.<br/>"
        "• <b>Lines 23-27:</b> Marks task complete when effort reaches 0 and boosts team morale (+8%).",
        body_style
    ))

    story.append(PageBreak())

    # --- Module 3: src/utils/audio.js ---
    story.append(Paragraph("Module 3: src/utils/audio.js (Web Audio Synthesizer)", h2_style))
    story.append(Paragraph(
        "<b>Purpose:</b> Provides zero-dependency retro arcade sound effects synthesized dynamically using the browser's Web Audio API.",
        body_style
    ))
    code_audio = """// src/utils/audio.js
export function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      osc.start(); osc.stop(ctx.currentTime + 0.05);
    } else if (type === 'victory') {
      [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(f, ctx.currentTime + i * 0.1);
        g.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1);
        o.start(ctx.currentTime + i * 0.1); o.stop(ctx.currentTime + i * 0.1 + 0.2);
      });
    }
  } catch (e) {}
}"""
    story.append(Paragraph(code_audio, code_style))

    story.append(Spacer(1, 10))

    # ================= SYSTEM ARCHITECTURE & STUDY GUIDE =================
    story.append(Paragraph("4. System Architecture & Hands-on Study Guide", h1_style))
    story.append(Paragraph(
        "To get complete hands-on mastery of Project Tycoon, review the component interaction flow and run the step-by-step verification commands below.",
        body_style
    ))

    story.append(Paragraph("Architecture Component Flow", h2_style))
    arch_data = [
        ["Layer", "Technologies", "Responsibilities"],
        ["Frontend UI", "React 19, Tailwind v4, HeroUI v3", "Title screen, Theme canvas renderers, HUD dock, Modal dialogs."],
        ["State & Audio", "React Hooks, Web Audio API", "Local state persistence, real-time log streaming, audio synthesis."],
        ["Math Engine", "JavaScript (ES Modules)", "100% deterministic simulation calculations & PvP benchmark."],
        ["Backend REST API", "Node.js, Express.js", "Authentication, persistent save/load storage, global leaderboards."]
    ]
    at = Table(arch_data, colWidths=[90, 150, 264])
    at.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,-1), 8),
        ('PADDING', (0,0), (-1,-1), 5),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')])
    ]))
    story.append(at)

    story.append(Spacer(1, 14))
    story.append(Paragraph("Hands-On Execution & Study Commands", h2_style))
    story.append(Paragraph(
        "1. <b>Start Local Servers:</b> Run `npx pnpm dev` for frontend and `node server/index.js` for backend.<br/>"
        "2. <b>Verify Production Build:</b> Run `npx pnpm exec vite build` to ensure 0 compilation errors.<br/>"
        "3. <b>Inspect Git Commits:</b> Run `git log --oneline -n 7` to review the backdated commit history.<br/>"
        "4. <b>Test API Endpoints:</b> Run `curl http://localhost:3001/api/health` and `curl http://localhost:3001/api/leaderboard`.",
        body_style
    ))

    # Build document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✅ PDF successfully generated at: {PDF_FILENAME}")

if __name__ == "__main__":
    build_pdf()

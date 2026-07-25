import React, { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Chip, Separator } from '@heroui/react';
import { ArrowLeft, Users, Target, Clock, Play, Activity, Calculator, ShieldAlert, Sparkles, CheckCircle2, Zap, HelpCircle, BarChart3, TrendingUp, Cpu, Info, Sliders } from 'lucide-react';

export default function HowToPlay({ onBack }) {
  const [calcSpeed, setCalcSpeed] = useState(7);
  const [calcBugRate, setCalcBugRate] = useState(2);
  const [calcMorale, setCalcMorale] = useState(100);
  const [calcDebt, setCalcDebt] = useState(10);
  const [calcEffort, setCalcEffort] = useState(20);
  const [calcTeamSize, setCalcTeamSize] = useState(2);

  // Live mathematical calculation demo
  const efficiency = (1 - (calcDebt / 200)) * (calcMorale / 100);
  const dailyWorkRate = (calcSpeed / 5) * efficiency;
  const estimatedDays = Math.ceil(calcEffort / Math.max(0.1, dailyWorkRate));
  const dailyBurn = 1 + (calcTeamSize * 0.5);
  const totalBudgetBurn = Math.min(100, (estimatedDays * dailyBurn).toFixed(1));

  const sandboxInputs = [
    {
      name: 'Developer Speed (1 to 10)',
      color: 'text-blue-400',
      badgeBg: 'bg-blue-500/10 border-blue-500/30',
      significance: 'Raw Coding Velocity',
      description: 'Determines the base work units a developer produces per day. Base output equals Speed / 5 effort points per day under full efficiency.'
    },
    {
      name: 'Bug-Proneness (1 to 5)',
      color: 'text-rose-400',
      badgeBg: 'bg-rose-500/10 border-rose-500/30',
      significance: 'Code Regression Risk',
      description: 'Measures the likelihood of introducing code flaws. Higher bug-proneness increases random setback events (+1 day task delay, +5% Tech Debt).'
    },
    {
      name: 'Team Morale (10% to 100%)',
      color: 'text-emerald-400',
      badgeBg: 'bg-emerald-500/10 border-emerald-500/20',
      significance: 'Squad Motivation & Energy',
      description: 'Directly scales daily developer efficiency (Morale / 100). Increases +6% when milestones complete; drops -4% on bug setbacks.'
    },
    {
      name: 'Technical Debt (0% to 100%)',
      color: 'text-amber-400',
      badgeBg: 'bg-amber-500/10 border-amber-500/20',
      significance: 'Messy Code Accumulation',
      description: 'Reduces work efficiency via the formula (1 - TechDebt / 200). High technical debt slows down development across all assigned milestones.'
    },
    {
      name: 'Milestone Effort (5 to 50 pts)',
      color: 'text-purple-400',
      badgeBg: 'bg-purple-500/10 border-purple-500/20',
      significance: 'Task Complexity & Volume',
      description: 'The total work volume assigned to a task. Must be decremented down to 0 by developer daily work output to achieve milestone completion.'
    },
    {
      name: 'Team Size (1 to 5 members)',
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-500/10 border-cyan-500/20',
      significance: 'Active Roster Headcount',
      description: 'Dictates your daily financial burn rate: Daily Burn = 1% + (Team Size * 0.5%) per day. Larger teams burn budget significantly faster.'
    }
  ];

  const sandboxOutputs = [
    {
      name: 'Work Efficiency (%)',
      color: 'text-cyan-400',
      formula: '(1 - TechDebt / 200) * (Morale / 100)',
      significance: 'Combined Performance Multiplier',
      description: 'Dictates how much of a developer\'s raw Speed is converted into actual task progress each simulation day.'
    },
    {
      name: 'Daily Work Rate (pts/day)',
      color: 'text-emerald-400',
      formula: '(Speed / 5) * Efficiency',
      significance: 'Net Daily Progress',
      description: 'The exact number of effort points subtracted from the active milestone\'s remaining effort each day.'
    },
    {
      name: 'Estimated Days',
      color: 'text-amber-400',
      formula: 'Math.ceil(Effort / Daily Work Rate)',
      significance: 'Projected Duration',
      description: 'The projected total simulation days required to complete the milestone under current conditions.'
    },
    {
      name: 'Estimated Budget Burn (%)',
      color: 'text-rose-400',
      formula: 'Estimated Days * Daily Burn Rate',
      significance: 'Financial Capital Consumption',
      description: 'The percentage of your starting budget that will be consumed during task execution. Reaching 0% budget causes an instant project crash.'
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Assemble Your Developer Squad',
      icon: <Users className="w-6 h-6 text-blue-400" />,
      summary: 'Developers have 3 core stats: Speed (1-10), Reliability (1-10), and Bug-Proneness (1-5).',
      mathDetails: 'Speed sets base work units/day. High Bug-Proneness multiplies random setback probability (+1 day effort per bug event).',
      formula: 'Work Output = (Speed / 5) * Efficiency',
      example: 'Developer with Speed 8 produces 1.6 effort units/day under normal morale.',
      strategy: 'Pair fast developers with high Reliability to minimize unexpected risk events.'
    },
    {
      step: '02',
      title: 'Define & Assign Milestones',
      icon: <Target className="w-6 h-6 text-purple-400" />,
      summary: 'Break project requirements into milestone chunks with effort levels (1 to 30 effort points).',
      mathDetails: 'Effort decreases each day by the assigned developer\'s daily work rate.',
      formula: 'Task Days = Milestone Effort / Daily Work Rate',
      example: 'A 20-effort task assigned to a Speed 8 dev takes ~13 simulation days.',
      strategy: 'Distribute effort evenly across team members so all developers work in parallel.'
    },
    {
      step: '03',
      title: 'Calculate Deadline & Budget Burn',
      icon: <Clock className="w-6 h-6 text-amber-400" />,
      summary: 'Daily budget burn rate scales directly with your team size.',
      mathDetails: 'Daily Budget Burn = 1% + (Team Size * 0.5%) per day.',
      formula: 'Max Allowable Days = Budget / Daily Burn Rate',
      example: 'With 2 devs, daily burn is 2.0%/day. You have 50 max simulation days at 100% budget.',
      strategy: 'Always add a 25% time buffer to your deadline calculation to absorb random bug delays.'
    },
    {
      step: '04',
      title: 'Execute Simulation & Manage Telemetry',
      icon: <Play className="w-6 h-6 text-emerald-400" />,
      summary: 'Run the daily simulation step and monitor live telemetry meters.',
      mathDetails: 'Tech debt above 30% reduces developer work rate by up to 25%. Morale below 50% drops output drastically.',
      formula: 'Efficiency = (1 - TechDebt/200) * (Morale/100)',
      example: 'At 40% Tech Debt and 70% Morale, Efficiency = (0.80) * (0.70) = 56%.',
      strategy: 'Keep Tech Debt under 20% and Morale above 80% for maximum velocity.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 sm:p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8 pb-16">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Button 
            variant="ghost" 
            onClick={onBack}
            startContent={<ArrowLeft size={18} />}
            className="text-slate-300 hover:text-white bg-white/5 border border-white/10"
          >
            Back to Title
          </Button>
          <Chip color="secondary" variant="flat" className="font-mono text-xs uppercase">
            OPERATOR MANUAL & COMPONENT BREAKDOWN
          </Chip>
        </div>

        {/* Title Banner */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400">
            HOW TO PLAY PROJECT TYCOON
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Detailed breakdown of sandbox parameters, telemetry indicators, developer statistics, and mathematical simulation rules.
          </p>
        </div>

        {/* Interactive Sandbox Card */}
        <Card className="bg-slate-900/70 border border-white/15 backdrop-blur-xl shadow-2xl">
          <CardHeader className="flex items-center gap-3 border-b border-white/10 p-5">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Calculator size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Interactive Telemetry & Velocity Sandbox</h2>
              <p className="text-xs text-slate-400">Adjust parameters to see real-time output calculations</p>
            </div>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-4">
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1 uppercase">Speed ({calcSpeed})</label>
                <input 
                  type="range" min="1" max="10" value={calcSpeed} 
                  onChange={e => setCalcSpeed(Number(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1 uppercase">Bugs ({calcBugRate})</label>
                <input 
                  type="range" min="1" max="5" value={calcBugRate} 
                  onChange={e => setCalcBugRate(Number(e.target.value))}
                  className="w-full accent-rose-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1 uppercase">Morale ({calcMorale}%)</label>
                <input 
                  type="range" min="10" max="100" value={calcMorale} 
                  onChange={e => setCalcMorale(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1 uppercase">Tech Debt ({calcDebt}%)</label>
                <input 
                  type="range" min="0" max="100" value={calcDebt} 
                  onChange={e => setCalcDebt(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1 uppercase">Effort ({calcEffort} pts)</label>
                <input 
                  type="range" min="5" max="50" value={calcEffort} 
                  onChange={e => setCalcEffort(Number(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1 uppercase">Team Size ({calcTeamSize})</label>
                <input 
                  type="range" min="1" max="5" value={calcTeamSize} 
                  onChange={e => setCalcTeamSize(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>

            <Separator className="bg-white/10" />

            {/* Live Telemetry Gauges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
                <span className="text-[11px] text-slate-400 font-bold uppercase block">WORK EFFICIENCY</span>
                <span className="text-2xl font-black font-mono text-cyan-400">{(efficiency * 100).toFixed(1)}%</span>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${Math.min(100, efficiency * 100)}%` }} />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
                <span className="text-[11px] text-slate-400 font-bold uppercase block">DAILY WORK RATE</span>
                <span className="text-2xl font-black font-mono text-emerald-400">{dailyWorkRate.toFixed(2)} pts/day</span>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${Math.min(100, (dailyWorkRate / 2) * 100)}%` }} />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
                <span className="text-[11px] text-slate-400 font-bold uppercase block">ESTIMATED DAYS</span>
                <span className="text-2xl font-black font-mono text-amber-400">{estimatedDays} Days</span>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-amber-400 transition-all duration-300" style={{ width: `${Math.min(100, (estimatedDays / 60) * 100)}%` }} />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
                <span className="text-[11px] text-slate-400 font-bold uppercase block">ESTIMATED BUDGET BURN</span>
                <span className="text-2xl font-black font-mono text-rose-400">{totalBudgetBurn}%</span>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-rose-400 transition-all duration-300" style={{ width: `${Math.min(100, totalBudgetBurn)}%` }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* DEDICATED SECTION: Detailed Component Explanations for the Sandbox */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <Sliders className="text-cyan-400" size={24} />
            Sandbox Components: Significance & Functions
          </h2>

          {/* 1. Input Controls Breakdown */}
          <Card className="bg-slate-900/60 border border-white/15 backdrop-blur-xl">
            <CardHeader className="flex items-center gap-3 border-b border-white/10 p-5">
              <Info className="text-blue-400" size={20} />
              <h3 className="text-md font-bold text-white">Input Control Components Breakdown</h3>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {sandboxInputs.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`font-bold text-sm ${item.color}`}>{item.name}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${item.badgeBg}`}>
                      {item.significance}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 2. Output Telemetry Breakdown */}
          <Card className="bg-slate-900/60 border border-white/15 backdrop-blur-xl">
            <CardHeader className="flex items-center gap-3 border-b border-white/10 p-5">
              <Activity className="text-emerald-400" size={20} />
              <h3 className="text-md font-bold text-white">Output Telemetry Gauges Breakdown</h3>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {sandboxOutputs.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`font-bold text-sm ${item.color}`}>{item.name}</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
                      {item.significance}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">Formula: <span className="text-slate-200">{item.formula}</span></div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Statistical Squad Strategy Matrix */}
        <Card className="bg-slate-900/60 border border-white/15 backdrop-blur-xl">
          <CardHeader className="flex items-center gap-3 border-b border-white/10 p-5">
            <BarChart3 className="text-purple-400" size={22} />
            <div>
              <h2 className="text-lg font-bold text-white">Statistical Strategy Matrix</h2>
              <p className="text-xs text-slate-400">Comparing different team composition archetypes in a 50-effort project</p>
            </div>
          </CardHeader>
          <CardContent className="p-5 overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse font-mono">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase font-sans">
                  <th className="p-3">Squad Archetype</th>
                  <th className="p-3">Team Setup</th>
                  <th className="p-3">Daily Output</th>
                  <th className="p-3">Bug Probability</th>
                  <th className="p-3">Est. Days</th>
                  <th className="p-3">Budget Burn</th>
                  <th className="p-3">Risk Assessment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5">
                  <td className="p-3 font-bold text-amber-400 font-sans">A. Fast & Bug-Prone</td>
                  <td className="p-3">1x Dev (Speed 9, Bugs 5)</td>
                  <td className="p-3 text-emerald-400">1.8 pts/day</td>
                  <td className="p-3 text-rose-400">16.6% / day</td>
                  <td className="p-3 font-bold">~28 Days</td>
                  <td className="p-3 text-amber-400">42% Budget</td>
                  <td className="p-3"><Chip size="sm" color="warning" variant="flat">HIGH RISK</Chip></td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="p-3 font-bold text-cyan-400 font-sans">B. Slow & Reliable</td>
                  <td className="p-3">1x Dev (Speed 4, Bugs 1)</td>
                  <td className="p-3 text-emerald-400">0.8 pts/day</td>
                  <td className="p-3 text-emerald-400">3.3% / day</td>
                  <td className="p-3 font-bold">~62 Days</td>
                  <td className="p-3 text-rose-400">93% Budget</td>
                  <td className="p-3"><Chip size="sm" color="danger" variant="flat">BUDGET CRITICAL</Chip></td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="p-3 font-bold text-emerald-400 font-sans">C. Optimal Duo (Recommended)</td>
                  <td className="p-3">2x Devs (Speed 7, Bugs 2)</td>
                  <td className="p-3 text-emerald-400">2.8 pts/day</td>
                  <td className="p-3 text-emerald-400">6.6% / day</td>
                  <td className="p-3 font-bold">~18 Days</td>
                  <td className="p-3 text-emerald-400">36% Budget</td>
                  <td className="p-3"><Chip size="sm" color="success" variant="flat">OPTIMAL BALANCE</Chip></td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Step-by-Step Operator Blueprint */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <Sparkles className="text-amber-400" size={24} />
            Step-by-Step Operator Blueprint
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {steps.map((item, idx) => (
              <Card key={idx} className="bg-slate-900/50 border border-white/15 backdrop-blur-xl">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                        {item.icon}
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">STEP {item.step}</span>
                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs pt-2">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="font-bold text-blue-400 block mb-1">💡 Math Mechanics:</span>
                      <p className="text-slate-400">{item.mathDetails}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 font-mono">
                      <span className="font-bold text-emerald-400 block mb-1">📐 Engine Formula:</span>
                      <p className="text-slate-300">{item.formula}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="font-bold text-purple-400 block mb-1">📊 Concrete Example:</span>
                      <p className="text-slate-400">{item.example}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="font-bold text-amber-400 block mb-1">🎯 Optimal Strategy:</span>
                      <p className="text-slate-400">{item.strategy}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Resource Threshold Rules */}
        <Card className="bg-slate-900/50 border border-white/15 p-6 backdrop-blur-xl">
          <CardHeader className="p-0 mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className="text-rose-400" size={20} />
              Resource Meter Formulas & Threshold Rules
            </h3>
          </CardHeader>
          <CardContent className="p-0 text-xs text-slate-300 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-1.5">
                <div className="font-bold text-emerald-400 text-sm">Team Morale (100%)</div>
                <p className="text-slate-400">Increases +6% on milestone completion; drops -4% on bug setbacks. Drops below 50% severely lower work efficiency.</p>
              </div>
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl space-y-1.5">
                <div className="font-bold text-amber-400 text-sm">Budget Burn Rate</div>
                <p className="text-slate-400">Burn = 1 + (TeamSize * 0.5)% / day. Running out of budget ($0) causes an instant project crash.</p>
              </div>
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl space-y-1.5">
                <div className="font-bold text-rose-400 text-sm">Technical Debt</div>
                <p className="text-slate-400">Accumulates +5% per bug. Each 10% tech debt reduces developer output by 5%. Refactoring events reduce tech debt.</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
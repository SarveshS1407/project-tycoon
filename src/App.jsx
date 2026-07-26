import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardContent, CardFooter, Button, Input, Chip, Avatar, Separator, Tooltip } from "@heroui/react";
import { Users, Target, Play, Plus, Trash2, Clock, Sparkles, CheckCircle2, AlertTriangle, ArrowLeft, Zap, Bug, Activity, BookOpen, X, Trophy, Swords, ShieldCheck, Flame, Cpu } from 'lucide-react';

import { createTeamMember, createMilestone, runSimulation, runPvPBenchmark, ROLES, CATEGORIES } from './engine/simulate';
import TitleScreen from './components/TitleScreen';
import HowToPlay from './components/HowToPlay';
import AboutGame from './components/AboutGame';
import ResourceMeters from './components/ResourceMeters';
import { playSound } from './utils/audio';

export default function App() {
  const [screen, setScreen] = useState('title');
  const [theme, setTheme] = useState(localStorage.getItem('project-tycoon-theme') || 'gold');
  
  const [team, setTeam] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pt-team')) || [];
    } catch (e) {
      return [];
    }
  });
  const [milestones, setMilestones] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pt-milestones')) || [];
    } catch (e) {
      return [];
    }
  });
  const [deadline, setDeadline] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pt-deadline')) || 30;
    } catch (e) {
      return 30;
    }
  });
  
  // Custom Developer inputs
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('backend');
  const [newMemberSpeed, setNewMemberSpeed] = useState(7);
  const [newMemberQuality, setNewMemberQuality] = useState(8);

  // Custom Task inputs
  const [newMilestoneName, setNewMilestoneName] = useState('');
  const [newMilestoneCategory, setNewMilestoneCategory] = useState('Backend');
  const [newMilestoneEffort, setNewMilestoneEffort] = useState(15);
  const [newMilestoneAssignee, setNewMilestoneAssignee] = useState('');

  const [simulationResult, setSimulationResult] = useState(null);
  const [pvpResult, setPvpResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [displayedLog, setDisplayedLog] = useState([]);
  const [showInGameHowTo, setShowInGameHowTo] = useState(false);
  const [simError, setSimError] = useState('');

  const simIntervalRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.add('dark');
    localStorage.setItem('project-tycoon-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('pt-team', JSON.stringify(team));
      localStorage.setItem('pt-milestones', JSON.stringify(milestones));
      localStorage.setItem('pt-deadline', JSON.stringify(deadline));
    } catch (e) {
      console.warn('LocalStorage save warning:', e);
    }
  }, [team, milestones, deadline]);

  useEffect(() => {
    return () => {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    };
  }, []);

  const handleAddMember = () => {
    if (!newMemberName.trim()) return;
    playSound('click');
    const member = createTeamMember(newMemberName.trim(), { 
      role: newMemberRole, 
      speed: Number(newMemberSpeed), 
      quality: Number(newMemberQuality) 
    });
    setTeam(prev => [...prev, member]);
    setNewMemberName('');
    if (!newMilestoneAssignee) setNewMilestoneAssignee(member.name);
  };

  const handleRemoveMember = (name) => {
    playSound('click');
    setTeam(prev => prev.filter(m => m.name !== name));
    setMilestones(prev => prev.map(m => m.assignedTo === name ? { ...m, assignedTo: '' } : m));
    if (newMilestoneAssignee === name) setNewMilestoneAssignee('');
  };

  const handleAddMilestone = () => {
    if (!newMilestoneName.trim() || !newMilestoneAssignee) return;
    playSound('click');
    const ms = createMilestone(newMilestoneName.trim(), { 
      category: newMilestoneCategory, 
      effort: Number(newMilestoneEffort) || 15, 
      assignedTo: newMilestoneAssignee 
    });
    setMilestones(prev => [...prev, ms]);
    setNewMilestoneName('');
    setNewMilestoneEffort(15);
  };

  const handleRemoveMilestone = (name) => {
    playSound('click');
    setMilestones(prev => prev.filter(m => m.name !== name));
  };

  const handleRunSimulation = () => {
    if (team.length === 0 || milestones.length === 0 || deadline <= 0) return;
    playSound('click');
    
    if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    setSimError('');
    setIsSimulating(true);
    setDisplayedLog([]);
    setSimulationResult(null);
    setPvpResult(null);

    try {
      const validMilestones = milestones.map(m => {
        const hasValidAssignee = team.some(t => t.name === m.assignedTo);
        return hasValidAssignee ? m : { ...m, assignedTo: team[0].name };
      });

      const playerRes = runSimulation(
        JSON.parse(JSON.stringify(validMilestones)), 
        JSON.parse(JSON.stringify(team)), 
        Number(deadline) || 30
      );

      const rivalRes = runPvPBenchmark(
        JSON.parse(JSON.stringify(validMilestones)), 
        Number(deadline) || 30
      );
      
      let currentLogIndex = 0;
      simIntervalRef.current = setInterval(() => {
        if (playerRes && playerRes.log && currentLogIndex < playerRes.log.length) {
          const entry = playerRes.log[currentLogIndex];
          if (entry) {
            setDisplayedLog(prev => [...prev, entry]);
            playSound('tick');
          }
          currentLogIndex++;
        } else {
          if (simIntervalRef.current) clearInterval(simIntervalRef.current);
          setIsSimulating(false);
          setSimulationResult(playerRes);
          setPvpResult(rivalRes);

          if (playerRes && playerRes.success && playerRes.score >= rivalRes.score) {
            playSound('victory');
          } else {
            playSound('defeat');
          }
        }
      }, 100);
    } catch (err) {
      console.error('Simulation Execution Error:', err);
      setIsSimulating(false);
      setSimError('Simulation calculation error. Please verify input parameters.');
    }
  };

  const cardClasses = "bg-default-50/40 backdrop-blur-md border border-default-200/20 shadow-lg";

  if (screen === 'title') {
    return <TitleScreen 
      onPlay={() => { playSound('click'); setScreen('game'); }} 
      onContinue={() => { playSound('click'); setScreen('game'); }} 
      onAbout={() => { playSound('click'); setScreen('about'); }} 
      onHowTo={() => { playSound('click'); setScreen('howto'); }} 
      hasSave={team.length > 0 || milestones.length > 0} 
      theme={theme} 
      onThemeChange={setTheme} 
    />;
  }
  
  if (screen === 'howto') return <HowToPlay onBack={() => { playSound('click'); setScreen('title'); }} />;
  if (screen === 'about') return <AboutGame onBack={() => { playSound('click'); setScreen('title'); }} />;

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8 font-sans relative">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Sticky Header */}
        <header className="sticky top-4 z-40 flex flex-wrap items-center justify-between gap-3 bg-default-50/80 backdrop-blur-md border border-default-200 p-4 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <Button isIconOnly variant="ghost" onClick={() => { playSound('click'); setScreen('title'); }} aria-label="Back to title">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                Project Tycoon
              </h1>
              <p className="text-xs text-default-500 font-mono">TECHNICAL PvP MISSION CONTROL</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={() => { playSound('click'); setShowInGameHowTo(true); }}
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 text-white font-extrabold text-xs shadow-[0_0_20px_rgba(168,85,247,0.6)] border border-purple-300/40 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer animate-pulse"
              title="Open In-Game Operator Manual & Formulas"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <BookOpen className="w-4 h-4 text-purple-200" />
              <span>How to Play</span>
            </button>

            <Chip color="primary" variant="flat" startContent={<Users className="w-4 h-4" />}>
              {team.length} Members
            </Chip>
            <Chip color="secondary" variant="flat" startContent={<Target className="w-4 h-4" />}>
              {milestones.length} Tasks
            </Chip>
            <Chip color="warning" variant="flat" startContent={<Clock className="w-4 h-4" />}>
              {deadline} Days
            </Chip>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Detailed Developer Recruitment Card */}
            <Card className={cardClasses}>
              <CardHeader className="flex gap-3">
                <Users className="w-6 h-6 text-primary" />
                <div className="flex flex-col">
                  <p className="text-md font-bold">Engineer Roster & Role Specialization</p>
                  <p className="text-small text-default-500">Configure exact developer technical parameters</p>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input 
                    placeholder="Developer Name (e.g. Sarah)" 
                    value={newMemberName} 
                    onChange={e => setNewMemberName(e.target.value)}
                  />
                  <select 
                    value={newMemberRole} 
                    onChange={e => setNewMemberRole(e.target.value)}
                    className="bg-default-100 text-foreground border border-default-200 rounded-medium px-3 py-2 text-sm h-10 w-full font-bold"
                  >
                    {ROLES.map(r => (
                      <option key={r.id} value={r.id}>{r.icon} {r.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-default-100/40 p-3 rounded-xl border border-default-200/20">
                  <div>
                    <label className="text-xs font-bold text-default-500 block mb-1">Coding Speed ({newMemberSpeed}/10)</label>
                    <input 
                      type="range" min="1" max="10" value={newMemberSpeed} 
                      onChange={e => setNewMemberSpeed(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-default-500 block mb-1">Code Quality / Refactor ({newMemberQuality}/10)</label>
                    <input 
                      type="range" min="1" max="10" value={newMemberQuality} 
                      onChange={e => setNewMemberQuality(Number(e.target.value))}
                      className="w-full accent-secondary"
                    />
                  </div>
                </div>

                <Button color="primary" className="w-full font-bold" onClick={handleAddMember} startContent={<Plus className="w-4 h-4" />}>
                  Recruit Engineer
                </Button>

                <div className="space-y-2">
                  {team.map(member => {
                    const roleObj = ROLES.find(r => r.id === member.role) || ROLES[0];
                    return (
                      <div key={member.name} className="flex items-center justify-between p-3 bg-default-100/50 rounded-lg border border-default-200/20">
                        <div className="flex items-center gap-3">
                          <Avatar name={member.name} size="sm" className="bg-primary/20 text-primary font-bold" />
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-sm">{member.name}</p>
                              <Chip size="sm" variant="flat" color="secondary" className="font-mono text-[10px]">
                                {roleObj.icon} {roleObj.name}
                              </Chip>
                            </div>
                            <div className="flex gap-2 mt-1">
                              <Chip size="sm" variant="flat" color="success" startContent={<Zap className="w-3 h-3" />}>
                                Speed: {member.speed}
                              </Chip>
                              <Chip size="sm" variant="flat" color="warning" startContent={<ShieldCheck className="w-3 h-3" />}>
                                Quality: {member.quality}
                              </Chip>
                            </div>
                          </div>
                        </div>
                        <Button isIconOnly size="sm" color="danger" variant="light" onClick={() => handleRemoveMember(member.name)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    );
                  })}
                  {team.length === 0 && (
                    <p className="text-center text-default-400 py-4">No engineers recruited yet. Configure stats above!</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Technical Tasks Card */}
            <Card className={cardClasses}>
              <CardHeader className="flex gap-3">
                <Target className="w-6 h-6 text-secondary" />
                <div className="flex flex-col">
                  <p className="text-md font-bold">Technical Deliverables & Task Categorization</p>
                  <p className="text-small text-default-500">Assign specialized tasks to engineers</p>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input 
                    placeholder="Task (e.g. OAuth JWT Pipeline)" 
                    value={newMilestoneName} 
                    onChange={e => setNewMilestoneName(e.target.value)}
                  />
                  <select 
                    value={newMilestoneCategory} 
                    onChange={e => setNewMilestoneCategory(e.target.value)}
                    className="bg-default-100 text-foreground border border-default-200 rounded-medium px-3 py-2 text-sm h-10 w-full font-bold"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input 
                    type="number" 
                    placeholder="Effort Points" 
                    value={newMilestoneEffort} 
                    onChange={e => setNewMilestoneEffort(e.target.value)}
                  />
                  <select 
                    value={newMilestoneAssignee} 
                    onChange={e => setNewMilestoneAssignee(e.target.value)}
                    className="bg-default-100 text-foreground border border-default-200 rounded-medium px-3 py-2 text-sm h-10 w-full font-bold"
                  >
                    <option value="" disabled>Select Assignee</option>
                    {team.map(m => (
                      <option key={m.name} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>

                <Button color="secondary" className="w-full font-bold" onClick={handleAddMilestone} isDisabled={team.length === 0} startContent={<Plus className="w-4 h-4" />}>
                  Create Deliverable
                </Button>

                <div className="space-y-2">
                  {milestones.map(ms => (
                    <div key={ms.name} className="flex items-center justify-between p-3 bg-default-100/50 rounded-lg border border-default-200/20">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm">{ms.name}</p>
                          <Chip size="sm" variant="dot" color="primary" className="text-[10px]">
                            {ms.category}
                          </Chip>
                        </div>
                        <div className="flex gap-2 mt-1">
                          <Chip size="sm" variant="flat" color="default">
                            Effort: {ms.effort} pts
                          </Chip>
                          <Chip size="sm" variant="flat" color="secondary">
                            Assigned: {ms.assignedTo || 'Unassigned'}
                          </Chip>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button isIconOnly size="sm" color="danger" variant="light" onClick={() => handleRemoveMilestone(ms.name)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {milestones.length === 0 && (
                    <p className="text-center text-default-400 py-4">No technical tasks defined yet. Add deliverables above!</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Simulation Launcher */}
            <Card className={cardClasses}>
              <CardHeader className="flex gap-3">
                <Play className="w-6 h-6 text-success" />
                <div className="flex flex-col">
                  <p className="text-md font-bold">Simulation & PvP Launcher</p>
                  <p className="text-small text-default-500">Run deterministic engine vs Rival AI CTO</p>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="space-y-4 pt-4">
                <div className="flex gap-4 items-end">
                  <Input 
                    type="number"
                    label="Deadline (Days)"
                    value={deadline}
                    onChange={e => setDeadline(Number(e.target.value))}
                    className="flex-1"
                  />
                  <Button 
                    color="success" 
                    size="lg"
                    className="flex-1 font-bold"
                    onClick={handleRunSimulation} 
                    isDisabled={team.length === 0 || milestones.length === 0 || deadline <= 0 || isSimulating}
                    startContent={<Swords className="w-5 h-5" />}
                  >
                    {isSimulating ? 'Running...' : 'Run PvP Battle'}
                  </Button>
                </div>
                {(team.length === 0 || milestones.length === 0) && (
                  <div className="flex items-center gap-2 text-warning text-sm p-3 bg-warning/10 rounded-lg border border-warning/20">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>You need at least 1 engineer and 1 task to run the simulation.</span>
                  </div>
                )}
                {simError && (
                  <div className="flex items-center gap-2 text-danger text-sm p-3 bg-danger/10 rounded-lg border border-danger/20">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>{simError}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results, PvP Battle Arena & Telemetry */}
            {(isSimulating || simulationResult || displayedLog.length > 0) && (
              <Card className={cardClasses}>
                <CardHeader className="flex justify-between items-center">
                  <div className="flex gap-3 items-center">
                    <Sparkles className="w-6 h-6 text-primary" />
                    <div className="flex flex-col">
                      <p className="text-md font-bold">Telemetry & PvP Battle Arena</p>
                      <p className="text-small text-default-500 font-mono">Deterministic output dashboard</p>
                    </div>
                  </div>
                </CardHeader>
                <Separator />
                <CardContent className="space-y-6 pt-4">

                  {/* PvP Battle Arena Results Banner */}
                  {simulationResult && pvpResult && !isSimulating && (
                    <div className="p-4 rounded-2xl bg-slate-900 border border-white/20 space-y-4 shadow-2xl animate-in zoom-in-95 duration-300">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm uppercase tracking-wider font-mono">
                          <Trophy size={18} />
                          <span>PVP CTO BENCHMARK RESULT</span>
                        </div>
                        <Chip 
                          color={simulationResult.score >= pvpResult.score ? "success" : "danger"}
                          variant="shadow"
                          className="font-bold text-xs"
                        >
                          {simulationResult.score >= pvpResult.score ? "🏆 PLAYER VICTORIOUS" : "🤖 RIVAL AI VICTORIOUS"}
                        </Chip>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs font-mono text-center">
                        {/* Player Squad Card */}
                        <div className={`p-3 rounded-xl border ${simulationResult.score >= pvpResult.score ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-white/5 border-white/10'}`}>
                          <div className="font-bold text-white uppercase mb-1">PLAYER SQUAD</div>
                          <div className="text-2xl font-black text-emerald-400">{simulationResult.score.toLocaleString()}</div>
                          <div className="text-[10px] text-slate-400 mt-1">RANK: <span className="text-white font-bold">{simulationResult.rank}</span></div>
                          <div className="text-[10px] text-slate-400">DAYS: <span className="text-white font-bold">{simulationResult.totalDays}d</span> | DEBT: <span className="text-white font-bold">{simulationResult.techDebt}%</span></div>
                        </div>

                        {/* Rival CTO Squad Card */}
                        <div className={`p-3 rounded-xl border ${pvpResult.score > simulationResult.score ? 'bg-rose-500/10 border-rose-500/40' : 'bg-white/5 border-white/10'}`}>
                          <div className="font-bold text-white uppercase mb-1">RIVAL CTO SQUAD</div>
                          <div className="text-2xl font-black text-rose-400">{pvpResult.score.toLocaleString()}</div>
                          <div className="text-[10px] text-slate-400 mt-1">RANK: <span className="text-white font-bold">{pvpResult.rank}</span></div>
                          <div className="text-[10px] text-slate-400">DAYS: <span className="text-white font-bold">{pvpResult.totalDays}d</span> | DEBT: <span className="text-white font-bold">{pvpResult.techDebt}%</span></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Current Resource Meters */}
                  <ResourceMeters 
                    morale={simulationResult && typeof simulationResult.morale === 'number' ? simulationResult.morale : 100}
                    budget={simulationResult && typeof simulationResult.budget === 'number' ? simulationResult.budget : 100}
                    techDebt={simulationResult && typeof simulationResult.techDebt === 'number' ? simulationResult.techDebt : 0}
                  />

                  {/* Terminal Log Output */}
                  <div className="bg-black/50 border border-default-200/20 rounded-lg p-3 font-mono text-sm h-64 overflow-y-auto space-y-1 custom-scrollbar">
                    {displayedLog.map((log, idx) => {
                      if (!log || typeof log !== 'object') return null;
                      const dayNum = typeof log.day === 'number' ? log.day : 1;
                      const textStr = typeof log.text === 'string' ? log.text : '';
                      const isComplete = textStr.includes('DELIVERED') || textStr.includes('SUCCESS');

                      return (
                        <div key={idx} className="flex gap-3 border-b border-default-200/10 pb-1">
                          <span className="text-default-500 whitespace-nowrap">Day {dayNum.toString().padStart(3, '0')}</span>
                          <span className={isComplete ? 'text-success font-semibold' : 'text-default-300'}>
                            {textStr}
                          </span>
                        </div>
                      );
                    })}
                    {displayedLog.length === 0 && !isSimulating && (
                      <p className="text-default-400 italic">Awaiting simulation start...</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* In-Game How to Play Overlay Drawer */}
      {showInGameHowTo && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl overflow-y-auto p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex justify-between items-center bg-slate-900/90 border border-white/20 p-4 rounded-2xl sticky top-0 z-50 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <BookOpen className="text-purple-400" size={24} />
                <div>
                  <h2 className="text-lg font-bold text-white uppercase tracking-wider">Operator Manual & Reference</h2>
                  <p className="text-xs text-slate-400">Reference manual active — your game session remains intact in background</p>
                </div>
              </div>
              <Button 
                color="danger" 
                variant="flat" 
                onClick={() => { playSound('click'); setShowInGameHowTo(false); }}
                startContent={<X size={18} />}
                className="font-bold text-xs"
              >
                Close Manual & Resume Game
              </Button>
            </div>

            <HowToPlay onBack={() => { playSound('click'); setShowInGameHowTo(false); }} />
          </div>
        </div>
      )}
    </div>
  );
}
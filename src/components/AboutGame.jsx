import React from 'react';
import { Card, CardHeader, CardContent, Button, Chip, Separator } from '@heroui/react';
import { ArrowLeft, Gamepad2, Users, Target, Timer, Zap, Shield, Trophy, Info, Heart } from 'lucide-react';

export default function AboutGame({ onBack }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 md:p-8 overflow-y-auto flex flex-col">
      <div className="max-w-4xl mx-auto w-full space-y-8 pb-12">
        <div className="flex items-center mb-8">
          <Button 
            variant="ghost" 
            onClick={onBack}
            startContent={<ArrowLeft size={20} />}
            className="text-slate-400 hover:text-white"
          >
            Back to Title
          </Button>
        </div>

        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 mb-4">
            <Gamepad2 size={48} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            ABOUT PROJECT TYCOON
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A strategic project management simulation where every decision impacts your team, your product, and your budget.
          </p>
        </div>

        <Card className="bg-white/5 border-white/10 backdrop-blur-lg">
          <CardHeader className="flex gap-3">
            <Info className="text-blue-400" />
            <h2 className="text-xl font-bold">What is Project Tycoon?</h2>
          </CardHeader>
          <CardContent className="text-slate-300 space-y-4">
            <p>
              Project Tycoon puts you in the shoes of a lead developer or project manager tasked with shipping a software product. 
              It's a delicate balancing act of managing scope, maintaining team morale, avoiding technical debt, and hitting your deadline before the budget runs dry.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 backdrop-blur-lg">
          <CardHeader className="flex gap-3">
            <Target className="text-emerald-400" />
            <h2 className="text-xl font-bold">How to Play</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30">
                    <Users className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">1. Build Your Team</h3>
                    <p className="text-sm text-slate-400">Recruit developers with varying stats. Balance speed, cost, and code quality.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30">
                    <Target className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">2. Assign Milestones</h3>
                    <p className="text-sm text-slate-400">Break down the project and assign tasks to team members based on their strengths.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/30">
                    <Timer className="text-amber-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">3. Run the Simulation</h3>
                    <p className="text-sm text-slate-400">Set your deadline and hit play. Watch as days pass and progress is made.</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 border border-red-500/30">
                    <Zap className="text-red-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">4. Handle Events</h3>
                    <p className="text-sm text-slate-400">React to random occurrences like production bugs, server outages, or sudden focus days.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0 border border-cyan-500/30">
                    <Shield className="text-cyan-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">5. Manage Resources</h3>
                    <p className="text-sm text-slate-400">Keep an eye on the budget. Maintain team morale to avoid burnout, and manage tech debt to prevent slowdowns.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Trophy className="text-emerald-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">6. Win the Game</h3>
                    <p className="text-sm text-slate-400">Ship all features before the deadline and without going bankrupt.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 backdrop-blur-lg">
          <CardHeader className="flex gap-3">
            <Heart className="text-pink-400" />
            <h2 className="text-xl font-bold">Pro Tips</h2>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-6">
              <Chip color="primary" variant="flat">Balance is Key</Chip>
              <Chip color="warning" variant="flat">Watch Morale</Chip>
              <Chip color="danger" variant="flat">Tech Debt Kills</Chip>
            </div>
            <ul className="list-disc list-inside space-y-2 text-slate-300 ml-2">
              <li>Don't just hire the fastest developers; bug-prone code increases Technical Debt rapidly.</li>
              <li>Avoid assigning too many milestones to a single person. It tanks their morale.</li>
              <li>Set realistic deadlines. Rushing the project causes stress and mistakes.</li>
              <li>Keep some budget in reserve for unexpected random events.</li>
            </ul>
          </CardContent>
        </Card>
        
        <div className="text-center text-sm text-slate-500 pt-8 pb-4">
          <Separator className="bg-white/10 mb-8" />
          <p>Project Tycoon v3.0 &copy; {new Date().getFullYear()}</p>
          <p className="mt-1">Built with React, Tailwind CSS, and HeroUI</p>
        </div>
      </div>
    </div>
  );
}

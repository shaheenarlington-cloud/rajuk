import React from 'react';
import { Building2, Calculator, BookOpen, Bot, Layers, Save, FileText } from 'lucide-react';

interface HeaderProps {
  activeTab: 'calculator' | 'visualizer' | 'rules' | 'ai' | 'projects';
  setActiveTab: (tab: 'calculator' | 'visualizer' | 'rules' | 'ai' | 'projects') => void;
  projectName: string;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, projectName }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 md:h-20">
          <div className="flex items-center space-x-3.5">

            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight">D4S DhakaArch AI</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono border border-emerald-500/30">
                  D4S Platform
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">A D4S Platform Suite • BNBC & RAJUK Compliance</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('calculator')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'calculator'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>FAR & Zoning</span>
            </button>

            <button
              onClick={() => setActiveTab('visualizer')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'visualizer'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Massing & Setbacks</span>
            </button>

            <button
              onClick={() => setActiveTab('rules')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'rules'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>BNBC / RAJUK Rules</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'ai'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>AI Code Expert</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'projects'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Save className="w-4 h-4" />
              <span>Saved Projects</span>
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <div className="text-right hidden lg:block bg-slate-800/80 px-3.5 py-1.5 rounded-xl border border-slate-700/60">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Active Project</div>
              <div className="text-xs font-semibold text-emerald-400 truncate max-w-[150px]">
                {projectName}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex overflow-x-auto px-4 py-2 border-t border-slate-800 space-x-2 bg-slate-900/90">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
            activeTab === 'calculator' ? 'bg-emerald-500 text-slate-950 font-semibold' : 'text-slate-300'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Calculator</span>
        </button>
        <button
          onClick={() => setActiveTab('visualizer')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
            activeTab === 'visualizer' ? 'bg-emerald-500 text-slate-950 font-semibold' : 'text-slate-300'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Massing</span>
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
            activeTab === 'rules' ? 'bg-emerald-500 text-slate-950 font-semibold' : 'text-slate-300'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Rules</span>
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
            activeTab === 'ai' ? 'bg-emerald-500 text-slate-950 font-semibold' : 'text-slate-300'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI Expert</span>
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
            activeTab === 'projects' ? 'bg-emerald-500 text-slate-950 font-semibold' : 'text-slate-300'
          }`}
        >
          <Save className="w-3.5 h-3.5" />
          <span>Projects</span>
        </button>
      </div>
    </header>
  );
};

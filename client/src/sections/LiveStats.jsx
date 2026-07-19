import React from 'react';
import { useF1Data } from '../context/F1DataContext';
import { StatCounter } from '../components/StatCounter';
import { RefreshCw, Trophy, Flag, Hash, Calendar, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const LiveStats = () => {
  const { stats, loading, error, refresh } = useF1Data();

  const getPositionSuffix = (pos) => {
    const val = parseInt(pos, 10);
    if (val === 1) return 'st';
    if (val === 2) return 'nd';
    if (val === 3) return 'rd';
    return 'th';
  };

  return (
    <section id="stats" className="pt-32 pb-24 relative z-10 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
          <div>
            <span className="font-display text-[#00A19B] tracking-[0.2em] text-xs uppercase font-bold flex items-center gap-1.5">
              <Zap size={12} className="animate-pulse" />
              LIVE TELEMETRY
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl mt-2 tracking-tight">
              DRIVER <span className="text-[#E2E8F0] text-glow-silver">STATISTICS</span>
            </h2>
          </div>

          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 border border-slate-700/60 rounded-md bg-slate-900/40 text-slate-400 hover:text-white hover:border-[#00A19B]/40 disabled:opacity-50 transition-all duration-300 text-xs font-display uppercase tracking-wider"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Updating...' : 'Sync Telemetry'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-950/20 border border-red-500/20 text-red-400 text-xs rounded-lg mb-8">
            {error} (Showing latest cached/verified data)
          </div>
        )}

        {loading && !stats ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <RefreshCw size={40} className="text-[#00A19B] animate-spin" />
            <span className="font-display text-xs uppercase tracking-widest text-slate-500">
              Reading Mercedes AMG ECU Logs...
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Primary Grid Stats */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              
              {/* Standings Position */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between aspect-video sm:aspect-auto">
                <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-wider font-semibold">
                  Championship Standing
                </span>
                <div className="my-2">
                  <span className="font-display font-black text-5xl sm:text-7xl text-white">
                    P{stats.position}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                  WDC 2026 Season
                </span>
                <Trophy size={45} className="absolute -bottom-2 -right-2 text-[#00A19B] opacity-5 pointer-events-none" />
              </div>

              {/* Total points */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
                <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-wider font-semibold">
                  Championship Points
                </span>
                <div className="my-2">
                  <span className="font-display font-black text-5xl sm:text-7xl text-[#00A19B] text-glow">
                    <StatCounter endValue={stats.points} />
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                  Points Total
                </span>
                <Hash size={45} className="absolute -bottom-2 -right-2 text-[#00A19B] opacity-5 pointer-events-none" />
              </div>

              {/* Driver Number */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
                <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-wider font-semibold">
                  Driver Number
                </span>
                <div className="my-2">
                  <span className="font-display font-black text-5xl sm:text-7xl text-white">
                    #{stats.driverNumber}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                  Permanent F1 ID
                </span>
                <Hash size={45} className="absolute -bottom-2 -right-2 text-white opacity-5 pointer-events-none" />
              </div>

              {/* Team */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
                <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-wider font-semibold">
                  Current Constructor
                </span>
                <div className="my-2">
                  <span className="font-display font-bold text-lg sm:text-xl text-white uppercase leading-tight tracking-wide block">
                    {stats.team}
                  </span>
                </div>
                <span className="text-[10px] text-[#00A19B] uppercase tracking-widest font-bold font-mono">
                  AMG Petronas F1
                </span>
                <Flag size={45} className="absolute -bottom-2 -right-2 text-[#00A19B] opacity-5 pointer-events-none" />
              </div>

            </div>

            {/* Career Totals & Last Race Column */}
            <div className="flex flex-col gap-6">
              
              {/* Career Summary */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden bg-gradient-to-b from-slate-900/50 to-slate-950/20">
                <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                  Career Totals
                </h3>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <span className="block font-display font-black text-2xl sm:text-3xl text-white">
                      <StatCounter endValue={stats.wins} />
                    </span>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Wins</span>
                  </div>
                  <div>
                    <span className="block font-display font-black text-2xl sm:text-3xl text-[#00A19B]">
                      <StatCounter endValue={stats.podiums} />
                    </span>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Podiums</span>
                  </div>
                  <div>
                    <span className="block font-display font-black text-2xl sm:text-3xl text-white">
                      <StatCounter endValue={stats.poles} />
                    </span>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Poles</span>
                  </div>
                </div>
              </div>

              {/* Last Race Details */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
                <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2 flex justify-between items-center">
                  <span>Last GP Result</span>
                  <span className="text-[10px] font-mono text-slate-500">S{stats.lastRace?.season} R{stats.lastRace?.round}</span>
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400 text-xs">Grand Prix</span>
                    <span className="text-white font-bold text-xs uppercase tracking-wide">{stats.lastRace?.raceName}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400 text-xs">Grid Position</span>
                    <span className="text-white font-bold text-xs">P{stats.lastRace?.grid}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400 text-xs">Finish Position</span>
                    <span className="text-[#00A19B] font-black text-sm">
                      P{stats.lastRace?.position}{getPositionSuffix(stats.lastRace?.position)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-xs">Points Earned</span>
                    <span className="text-white font-bold text-xs">+{stats.lastRace?.points} PTS</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}
      </div>
    </section>
  );
};

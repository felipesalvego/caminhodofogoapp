
import React from 'react';
import { UserData, Trophy, TrophyRarity } from '../types';
import { TROPHIES, LEVEL_TASKS } from '../App';

export default function Achievements({ userData, onClaimTask }: { userData: UserData, onClaimTask: (id: string) => void }) {
  const userTrophies = TROPHIES.filter(t => userData.stats.unlockedTrophies.includes(t.id));
  const currentLevelTasks = LEVEL_TASKS.filter(t => t.level === userData.stats.level);

  const getRarityStyles = (rarity: TrophyRarity) => {
    switch (rarity) {
      case 'comum': return 'border-zinc-700 text-zinc-400 bg-zinc-900/50';
      case 'raro': return 'border-blue-500/30 text-blue-400 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.1)]';
      case 'epico': return 'border-yellow-500/30 text-yellow-500 bg-yellow-500/5 shadow-[0_0_15px_rgba(234,179,8,0.1)]';
      case 'reliquia': return 'border-red-600/50 text-red-600 bg-red-600/5 shadow-[0_0_30px_rgba(220,38,38,0.2)] animate-pulse';
      default: return 'border-zinc-800 text-zinc-500';
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-24 max-w-6xl mx-auto">
      
      {/* Tactical Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <h2 className="text-6xl font-black font-oswald italic uppercase tracking-tighter leading-none">Arsenal de Glória</h2>
          <p className="text-zinc-600 uppercase tracking-[0.5em] text-[10px] font-black">Patentes e Conquistas — Registro de Soberania e Honra</p>
        </div>
        <div className="flex gap-4">
           <div className="px-8 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl flex flex-col items-center">
              <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest">Patente</span>
              <span className="text-xl font-black font-oswald text-red-500 uppercase italic">Nível {userData.stats.level}</span>
           </div>
           <div className="px-8 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl flex flex-col items-center">
              <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest">FP Total</span>
              <span className="text-xl font-black font-oswald text-white">{userData.stats.firePoints}</span>
           </div>
        </div>
      </header>

      {/* Patente Progress Card */}
      <section className="glass p-12 rounded-[60px] border-zinc-900 bg-zinc-950/30 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 blur-[100px] rounded-full group-hover:bg-red-600/10 transition-all"></div>
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="relative w-48 h-48 flex items-center justify-center">
             <svg className="w-full h-full rotate-[-90deg]">
               <circle cx="96" cy="96" r="88" fill="transparent" stroke="#18181b" strokeWidth="12" />
               <circle cx="96" cy="96" r="88" fill="transparent" stroke="#ef4444" strokeWidth="12" 
                 strokeDasharray={553} strokeDashoffset={553 - (553 * 0.45)} // Progresso ficticio para demo
                 className="transition-all duration-1000 shadow-[0_0_20px_rgba(239,68,68,0.5)]"
               />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Evolução</span>
                <span className="text-4xl font-black font-oswald text-white">45%</span>
             </div>
          </div>
          <div className="flex-1 space-y-6 text-center md:text-left">
             <div className="space-y-2">
               <h4 className="text-4xl font-black font-oswald uppercase italic text-white tracking-tight">Caminho do Soberano</h4>
               <p className="text-zinc-500 text-xs font-black uppercase tracking-[0.3em]">Status da Patente: Em Ascensão</p>
             </div>
             <p className="text-sm text-zinc-500 leading-relaxed max-w-xl italic">
               "A ascensão não é garantida por tempo, mas por provas superadas. Cada troféu desbloqueado aumenta permanentemente sua resistência a impulsos biológicos de baixo nível. Sua honra é seu único ativo real."
             </p>
             <div className="flex gap-4 justify-center md:justify-start">
                <div className="px-4 py-2 bg-zinc-900 rounded-lg border border-zinc-800 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                  Troféus: {userTrophies.length} / {TROPHIES.length}
                </div>
                <div className="px-4 py-2 bg-zinc-900 rounded-lg border border-zinc-800 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                  Tasks: {userData.stats.completedTasks.length}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Tasks do Nível Atual */}
      <section className="space-y-8">
        <div className="flex items-center justify-between px-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500 flex items-center gap-4">
            <i className="fa-solid fa-list-check text-xl"></i> Objetivos de Patente
          </h3>
          <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Nível {userData.stats.level}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentLevelTasks.map(task => {
            const isCompleted = userData.stats.completedTasks.includes(task.id);
            return (
              <div 
                key={task.id} 
                className={`p-8 rounded-[45px] border transition-all duration-500 flex items-center justify-between group ${
                  isCompleted ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-700'
                }`}
              >
                <div className="space-y-2">
                  <h4 className={`text-lg font-black font-oswald uppercase italic tracking-tight ${isCompleted ? 'text-emerald-500 line-through' : 'text-zinc-100'}`}>
                    {task.title}
                  </h4>
                  <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">{task.description}</p>
                </div>
                <div className="flex flex-col items-end gap-3">
                   <div className="px-3 py-1 bg-zinc-900 rounded-lg border border-zinc-800 text-[9px] font-black text-white">
                     +{task.xpValue} FP
                   </div>
                   {isCompleted ? (
                     <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                       <i className="fa-solid fa-check font-black"></i>
                     </div>
                   ) : (
                     <div className="w-10 h-10 rounded-full border-2 border-zinc-800 flex items-center justify-center group-hover:border-red-600 transition-colors">
                       <div className="w-2 h-2 rounded-full bg-zinc-800 group-hover:bg-red-600"></div>
                     </div>
                   )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hall dos Troféus */}
      <section className="space-y-10">
        <div className="flex items-center justify-between px-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-yellow-500 flex items-center gap-4">
            <i className="fa-solid fa-trophy text-xl"></i> Hall da Fama
          </h3>
          <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Coleção de Glória</span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {TROPHIES.map(trophy => {
            const isUnlocked = userData.stats.unlockedTrophies.includes(trophy.id);
            return (
              <div 
                key={trophy.id}
                className={`flex flex-col items-center p-10 rounded-[50px] border transition-all duration-500 text-center gap-6 relative overflow-hidden group ${
                  isUnlocked ? getRarityStyles(trophy.rarity) : 'border-zinc-900 bg-zinc-950/20 grayscale opacity-20'
                }`}
              >
                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-2 transition-all duration-700 ${isUnlocked ? 'group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-2xl' : ''}`}>
                  <i className={`fa-solid ${trophy.icon}`}></i>
                </div>
                <div className="space-y-1">
                   <h4 className="text-[11px] font-black uppercase tracking-widest leading-none text-white">{trophy.title}</h4>
                   <p className="text-[8px] font-black uppercase opacity-40 tracking-widest">{trophy.rarity}</p>
                </div>
                
                {/* Tooltip Hover Effect */}
                <div className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none translate-y-4 group-hover:translate-y-0">
                  <p className="text-[10px] font-black text-white uppercase mb-4 leading-relaxed tracking-widest">{trophy.description}</p>
                  <div className="px-4 py-2 bg-red-600 text-white text-[10px] font-black rounded-xl shadow-xl">
                    +{trophy.xpValue} FP
                  </div>
                </div>

                {isUnlocked && (
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/20"></div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer Motivation */}
      <footer className="text-center py-12 border-t border-zinc-900">
         <p className="text-[10px] text-zinc-700 font-black uppercase tracking-[1.5em]">Soberania é o Destino Final</p>
      </footer>
    </div>
  );
}

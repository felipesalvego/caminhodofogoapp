
import React, { useState } from 'react';
import { UserData, Pillar, StrategyArtifact } from '../types';
// Added missing Link import from react-router-dom
import { Link } from 'react-router-dom';

type ViewMode = 'Dia' | 'Semana' | 'Mês' | 'Ano';

export default function StrategicComand({ userData }: { userData: UserData }) {
  const [view, setView] = useState<ViewMode>('Semana');
  const [selectedDay, setSelectedDay] = useState<number>(new Date().getDay());

  const daysShort = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const today = new Date();

  const activePlan = userData.artifacts.find(a => a.isActive);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black font-oswald italic uppercase text-white tracking-tighter">Matriz de Comando</h2>
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em] mt-2">Orquestração de Soberania e Ordem</p>
        </div>
        <div className="flex bg-zinc-900/50 p-1.5 rounded-2xl border border-zinc-800 overflow-x-auto no-scrollbar">
          {['Dia', 'Semana', 'Mês', 'Ano'].map((mode) => (
            <button 
              key={mode}
              onClick={() => setView(mode as ViewMode)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest font-oswald whitespace-nowrap ${view === mode ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-300'}`}
            >
              {mode}
            </button>
          ))}
        </div>
      </header>

      {view === 'Semana' && (
        <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
          {daysShort.map((day, i) => {
            const isToday = i === today.getDay();
            return (
              <div 
                key={day} 
                onClick={() => setSelectedDay(i)}
                className={`glass p-6 rounded-[35px] border-zinc-900 flex flex-col items-center gap-6 transition-all cursor-pointer group ${isToday ? 'bg-red-600/5 border-red-600/30 ring-1 ring-red-600/20 shadow-2xl' : 'hover:border-zinc-700'}`}
              >
                <div className="text-center">
                  <span className={`text-[10px] font-black uppercase tracking-[0.3em] block mb-1 ${isToday ? 'text-red-500' : 'text-zinc-700'}`}>{day}</span>
                  <span className={`text-3xl font-oswald font-black italic ${isToday ? 'text-white' : 'text-zinc-600'}`}>
                    {new Date(today.getTime() + (i - today.getDay()) * 86400000).getDate()}
                  </span>
                </div>
                
                <div className="flex flex-col gap-2 w-full">
                   <div className="grid grid-cols-2 gap-1.5 w-full">
                     {userData.missions.slice(0, 4).map(m => (
                       <div key={m.id} className={`h-1 rounded-full ${m.completed ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-zinc-900'}`}></div>
                     ))}
                   </div>
                   {activePlan && (
                      <div className="pt-3 border-t border-zinc-900 flex justify-center">
                         <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                      </div>
                   )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Planejador Diário Integrado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-10 rounded-[50px] border-zinc-900">
           <h3 className="text-xl font-oswald font-black uppercase italic mb-8 flex items-center gap-4">
             <i className="fa-solid fa-list-check text-red-600"></i>
             Protocolos de {daysShort[selectedDay]}
           </h3>
           <div className="space-y-4">
              {userData.missions.map(m => (
                <div key={m.id} className="flex items-center justify-between p-5 bg-zinc-950/50 rounded-3xl border border-zinc-900 hover:border-zinc-700 transition-all">
                   <span className={`text-xs font-bold uppercase tracking-widest ${m.completed ? 'text-emerald-500 line-through' : 'text-zinc-500'}`}>{m.title}</span>
                   <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${m.completed ? 'bg-emerald-500 border-emerald-500' : 'border-zinc-800'}`}>
                      {m.completed && <i className="fa-solid fa-check text-[8px] text-black"></i>}
                   </div>
                </div>
              ))}
           </div>
        </div>

        <div className="glass p-10 rounded-[50px] border-zinc-900 bg-zinc-950/20 flex flex-col">
           <h3 className="text-xl font-oswald font-black uppercase italic mb-8 flex items-center gap-4">
             <i className="fa-solid fa-scroll text-orange-600"></i>
             Diretriz Ativa do Arsenal
           </h3>
           {activePlan ? (
              <div className="flex-1 space-y-6">
                <div className="p-8 rounded-[40px] border border-red-600/20 bg-red-600/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                     <i className={`fa-solid ${
                        activePlan.type === 'treino' ? 'fa-dumbbell' : 
                        activePlan.type === 'cronograma' ? 'fa-calendar-day' : 'fa-chess-knight'
                     } text-4xl`}></i>
                  </div>
                  <h4 className="text-2xl font-black font-oswald uppercase text-white tracking-tight mb-4">{activePlan.title}</h4>
                  <div className="text-[11px] text-zinc-500 font-mono leading-relaxed max-h-48 overflow-y-auto no-scrollbar whitespace-pre-wrap">
                    {activePlan.content}
                  </div>
                  <div className="mt-8 flex gap-3">
                     <span className="px-4 py-1.5 bg-zinc-900 rounded-lg text-[9px] font-black text-red-500 uppercase tracking-widest border border-red-500/20">Protocolo Alpha</span>
                     <span className="px-4 py-1.5 bg-zinc-900 rounded-lg text-[9px] font-black text-zinc-500 uppercase tracking-widest border border-zinc-800">{activePlan.type}</span>
                  </div>
                </div>
              </div>
           ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-12 opacity-30 border-2 border-dashed border-zinc-900 rounded-[40px]">
                 <i className="fa-solid fa-ghost text-5xl mb-6"></i>
                 <p className="text-[10px] font-black uppercase tracking-[0.4em] max-w-[180px]">Nenhum plano ativo no comando central.</p>
                 {/* Link component below requires the Link import added above */}
                 <Link to="/vault" className="mt-6 text-[8px] font-black uppercase tracking-widest text-red-600 hover:text-white transition-all underline">Visitar Arsenal</Link>
              </div>
           )}
        </div>
      </div>
    </div>
  );
}

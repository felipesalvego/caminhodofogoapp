
import React from 'react';
import { UserData } from '../types';
import { TROPHIES, LEVEL_DEFINITIONS } from '../App';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

export default function Dashboard({ userData, onAscend }: { userData: UserData, onAscend: () => void, onAction: (action: any) => void }) {
  const currentLevel = LEVEL_DEFINITIONS.find(l => l.level === userData.stats.level) || LEVEL_DEFINITIONS[0];
  const xpThresholds = [0, 1000, 3000, 7000, 15000, 30000, 60000, 100000];
  const progressPercent = Math.min(100, (userData.stats.firePoints / (xpThresholds[userData.stats.level] || 1000)) * 100);

  const attributes = [
    { key: 'forca', label: 'Força', icon: 'fa-dumbbell' },
    { key: 'consciencia', label: 'Consciência', icon: 'fa-eye' },
    { key: 'energia', label: 'Energia', icon: 'fa-bolt' },
    { key: 'foco', label: 'Foco', icon: 'fa-bullseye' },
    { key: 'coragem', label: 'Coragem', icon: 'fa-shield-halved' },
    { key: 'criatividade', label: 'Criatividade', icon: 'fa-fire' },
  ];

  const radarData = attributes.map(attr => ({
    subject: attr.label,
    A: userData.stats.attributes[attr.key as keyof typeof userData.stats.attributes],
    fullMark: 100,
  }));

  const recentTrophies = TROPHIES.filter(t => userData.stats.unlockedTrophies.includes(t.id)).slice(-4);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-24">
      
      {/* Tactical Header */}
      <header className="flex items-center justify-between gap-4 p-2">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
            <h2 className="text-4xl font-black font-oswald italic uppercase text-white tracking-tighter leading-none">
              {userData.name}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] bg-red-600 text-white px-2 py-0.5 rounded-sm font-black uppercase tracking-widest">{currentLevel.title}</span>
            <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest italic">Sincronia: Estável</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
           <div className="flex items-baseline gap-1">
             <span className="text-3xl font-black font-oswald text-white leading-none">{userData.stats.streak}</span>
             <span className="text-xs font-black font-oswald text-red-600">D</span>
           </div>
           <span className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Streak de Fogo</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Progress & Milestones */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Main Progress Card */}
          <div className="glass p-8 rounded-[40px] border-zinc-900 bg-zinc-950/40 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <i className="fa-solid fa-fire text-9xl"></i>
             </div>
             
             <div className="flex justify-between items-end mb-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Nível {userData.stats.level} • Evolução</span>
                  <h3 className="text-2xl font-black font-oswald text-white uppercase italic">{currentLevel.goal}</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black font-oswald text-red-500 italic">{userData.stats.firePoints} FP</span>
                  <p className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Acumulados</p>
                </div>
             </div>

             <div className="h-4 bg-zinc-900 rounded-full overflow-hidden border border-white/5 p-[2px] mb-6">
                <div className="h-full bg-gradient-to-r from-red-800 to-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-1000 rounded-full relative" style={{ width: `${progressPercent}%` }}>
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-950/50 rounded-2xl border border-zinc-900">
                   <p className="text-[8px] text-zinc-600 uppercase font-black tracking-widest mb-1">Foco Atual</p>
                   <p className="text-xs font-bold text-zinc-300 uppercase">{currentLevel.focus}</p>
                </div>
                <div className="p-4 bg-zinc-950/50 rounded-2xl border border-zinc-900">
                   <p className="text-[8px] text-zinc-600 uppercase font-black tracking-widest mb-1">Requisito</p>
                   <p className="text-xs font-bold text-zinc-300 uppercase">{currentLevel.requirement}</p>
                </div>
             </div>

             {progressPercent >= 100 && (
               <button onClick={onAscend} className="w-full mt-8 bg-white text-black py-6 rounded-2xl font-black uppercase tracking-[0.6em] text-[10px] animate-pulse hover:bg-red-600 hover:text-white transition-all shadow-2xl">
                 INICIAR RITUAL DE ASCENSÃO
               </button>
             )}
          </div>

          {/* Attributes Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {attributes.map((attr) => (
              <div key={attr.key} className="glass p-6 rounded-[35px] border-zinc-900 bg-zinc-950/20 flex flex-col gap-4 group hover:border-red-600/30 transition-all">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 group-hover:text-red-500 transition-colors">
                    <i className={`fa-solid ${attr.icon}`}></i>
                  </div>
                  <span className="text-2xl font-black font-oswald text-white">
                    {userData.stats.attributes[attr.key as keyof typeof userData.stats.attributes]}
                  </span>
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{attr.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Tactical Radar & Trophies */}
        <div className="space-y-8">
          
          {/* Radar Chart Card */}
          <div className="glass p-8 rounded-[40px] border-zinc-900 bg-zinc-950/40 aspect-square flex flex-col items-center justify-center">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-6">Assinatura Biométrica</span>
            <div className="w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 8, fontWeight: 900 }} />
                  <Radar
                    name="Atributos"
                    dataKey="A"
                    stroke="#dc2626"
                    fill="#dc2626"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* User Vision Card */}
          <div className="glass p-8 rounded-[40px] border-zinc-900 bg-red-600/5 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[60px] rounded-full group-hover:bg-red-600/20 transition-all"></div>
             <div className="relative z-10 space-y-4">
               <span className="text-[8px] text-zinc-600 font-black uppercase tracking-[0.6em]">Visão de Soberania</span>
               <p className="text-xl font-black font-oswald uppercase italic text-white tracking-tighter leading-tight">
                 "{userData.profile.paraísoPessoal || userData.target || 'NÃO DEFINIDO'}"
               </p>
               <div className="h-1 w-12 bg-red-600"></div>
             </div>
          </div>

          {/* Trophies Section */}
          <div className="space-y-4">
            <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-600 px-4">Glória Recente</h3>
            <div className="grid grid-cols-2 gap-3">
              {recentTrophies.map(t => (
                <div key={t.id} className="glass p-5 rounded-3xl border-zinc-900 flex flex-col items-center gap-3 text-center group hover:border-yellow-500/30 transition-all">
                   <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
                      <i className={`fa-solid ${t.icon} text-xl`}></i>
                   </div>
                   <span className="text-[9px] font-black uppercase text-zinc-100 truncate w-full tracking-tighter">{t.title}</span>
                </div>
              ))}
              {recentTrophies.length === 0 && (
                <div className="col-span-2 p-8 border border-dashed border-zinc-900 rounded-3xl text-center">
                  <p className="text-[10px] text-zinc-700 uppercase italic font-bold">Nenhum troféu registrado.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

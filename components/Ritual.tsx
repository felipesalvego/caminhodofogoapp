
import React, { useState, useEffect } from 'react';
import { UserData } from '../types';

interface BreathingTechnique {
  id: string;
  name: string;
  description: string;
  cycle: { phase: string; duration: number }[];
  benefit: string;
  color: string;
}

const TECHNIQUES: BreathingTechnique[] = [
  {
    id: 'box',
    name: 'Box Breathing',
    description: 'Protocolo Navy SEAL para calma sob fogo cruzado. Calibração de resposta tática.',
    cycle: [
      { phase: 'Inalar', duration: 4 },
      { phase: 'Reter', duration: 4 },
      { phase: 'Exalar', duration: 4 },
      { phase: 'Vazio', duration: 4 }
    ],
    benefit: 'Foco Absoluto',
    color: 'from-red-600 to-red-900'
  },
  {
    id: '478',
    name: '4-7-8',
    description: 'Aterramento profundo. Silencia o ruído mental e ansiedade em situações de alta tensão.',
    cycle: [
      { phase: 'Inalar', duration: 4 },
      { phase: 'Reter', duration: 7 },
      { phase: 'Exalar', duration: 8 }
    ],
    benefit: 'Calma Profunda',
    color: 'from-blue-600 to-blue-900'
  },
  {
    id: 'power',
    name: 'Respiração de Fogo',
    description: 'Oxigenação rápida para prontidão imediata. Explosão de vigor e clareza matinal.',
    cycle: [
      { phase: 'Inalar', duration: 2 },
      { phase: 'Exalar', duration: 2 }
    ],
    benefit: 'Vigor Bruto',
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 'sovereign',
    name: 'Soberania',
    description: 'Ancoragem de estado. Ritmo ideal para presença inabalável e tomada de decisão.',
    cycle: [
      { phase: 'Inalar', duration: 6 },
      { phase: 'Reter', duration: 2 },
      { phase: 'Exalar', duration: 6 },
      { phase: 'Vazio', duration: 2 }
    ],
    benefit: 'Presença Real',
    color: 'from-emerald-600 to-emerald-900'
  }
];

const HABITS = {
  matinal: [
    { id: 'm1', title: 'Exposição Solar', desc: '10min de luz natural para reset circadiano.', icon: 'fa-sun' },
    { id: 'm2', title: 'Hidratação Iônica', desc: '500ml de água com sal marinho e limão.', icon: 'fa-glass-water' },
    { id: 'm3', title: 'Banho de Gelo', desc: '2min de choque térmico para resiliência neural.', icon: 'fa-snowflake' },
    { id: 'm4', title: 'Movimento Primordial', desc: 'Alongamento ou mobilidade de combate.', icon: 'fa-person-running' },
  ],
  noturno: [
    { id: 'n1', title: 'Blackout Digital', desc: 'Zero telas 60min antes do repouso.', icon: 'fa-mobile-screen-button' },
    { id: 'n2', title: 'Diário de Guerra', desc: 'Registrar 3 vitórias e 1 lição do dia.', icon: 'fa-book' },
    { id: 'n3', title: 'Magnésio / Chá', desc: 'Suplementação para relaxamento muscular.', icon: 'fa-mug-hot' },
    { id: 'n4', title: 'Planejamento Alpha', desc: 'Definir a Missão Crítica de amanhã.', icon: 'fa-map' },
  ]
};

export default function Ritual({ userData }: { userData: UserData }) {
  const [activeTab, setActiveTab] = useState<'matinal' | 'noturno' | 'respirar'>('respirar');
  const [selectedTech, setSelectedTech] = useState<BreathingTechnique>(TECHNIQUES[0]);
  const [isActive, setIsActive] = useState(false);
  const [currentPhaseIdx, setCurrentPhaseIdx] = useState(0);
  const [counter, setCounter] = useState(TECHNIQUES[0].cycle[0].duration);
  const [scale, setScale] = useState(1);
  const [totalCycles, setTotalCycles] = useState(0);
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);

  useEffect(() => {
    let interval: any = null;
    if (isActive && activeTab === 'respirar') {
      interval = setInterval(() => {
        setCounter((prev) => {
          if (prev <= 1) {
            const nextIdx = (currentPhaseIdx + 1) % selectedTech.cycle.length;
            if (nextIdx === 0) setTotalCycles(t => t + 1);
            setCurrentPhaseIdx(nextIdx);
            return selectedTech.cycle[nextIdx].duration;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
      if (!isActive) {
        setCounter(selectedTech.cycle[0].duration);
        setCurrentPhaseIdx(0);
        setScale(1);
        setTotalCycles(0);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, activeTab, currentPhaseIdx, selectedTech]);

  useEffect(() => {
    if (!isActive) {
      setScale(1);
      return;
    }
    
    const phase = selectedTech.cycle[currentPhaseIdx].phase;
    const duration = selectedTech.cycle[currentPhaseIdx].duration;
    
    if (phase === 'Inalar') {
      const progress = (duration - counter + 1) / duration;
      setScale(1 + (0.5 * progress));
    } else if (phase === 'Exalar') {
      const progress = (counter - 1) / duration;
      setScale(1 + (0.5 * progress));
    } else if (phase === 'Reter') {
      setScale(1.5);
    } else {
      setScale(1);
    }
  }, [counter, currentPhaseIdx, isActive, selectedTech]);

  const toggleHabit = (id: string) => {
    setCompletedHabits(prev => 
      prev.includes(id) ? prev.filter(h => h !== id) : [...prev, id]
    );
  };

  const currentPhase = selectedTech.cycle[currentPhaseIdx];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-24 max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></div>
            <h2 className="text-7xl font-black font-oswald italic uppercase tracking-tighter leading-none">Bio-Ritual</h2>
          </div>
          <p className="text-zinc-600 uppercase tracking-[0.5em] text-[10px] font-black">Sincronização Neural — Recalibragem de Frequência Biológica</p>
        </div>
        <div className="flex bg-zinc-900/50 p-2 rounded-[30px] border border-zinc-800 backdrop-blur-xl shadow-2xl">
          {['matinal', 'noturno', 'respirar'].map((tab) => (
            <button 
              key={tab}
              onClick={() => { setActiveTab(tab as any); setIsActive(false); }}
              className={`px-10 py-4 rounded-[24px] text-[10px] font-black transition-all uppercase tracking-widest font-oswald ${activeTab === tab ? 'bg-red-600 text-white shadow-xl scale-105' : 'text-zinc-600 hover:text-white'}`}
            >
              {tab === 'respirar' ? 'Respiração' : tab}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'respirar' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
             <div className="flex items-center justify-between px-4">
               <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Módulos de Bio-Hack</h3>
               <span className="text-[8px] font-black text-zinc-800 uppercase tracking-widest">v2.5.0</span>
             </div>
             <div className="space-y-4">
               {TECHNIQUES.map((tech) => (
                 <button
                   key={tech.id}
                   disabled={isActive}
                   onClick={() => setSelectedTech(tech)}
                   className={`w-full p-8 text-left border rounded-[40px] transition-all group relative overflow-hidden ${
                     selectedTech.id === tech.id 
                      ? 'bg-zinc-900 border-red-600 shadow-2xl scale-[1.02]' 
                      : 'bg-zinc-950/30 border-zinc-900 opacity-40 hover:opacity-100 hover:border-zinc-700'
                   }`}
                 >
                   <div className="flex items-center justify-between mb-3">
                     <h4 className="text-2xl font-black font-oswald uppercase text-white tracking-tight">{tech.name}</h4>
                     <span className="text-[10px] font-black uppercase text-red-500 tracking-widest">{tech.benefit}</span>
                   </div>
                   <p className="text-[12px] text-zinc-500 leading-relaxed font-medium mb-5">{tech.description}</p>
                   {selectedTech.id === tech.id && (
                     <div className="absolute top-0 right-0 w-2 h-full bg-red-600"></div>
                   )}
                   <div className="flex gap-1.5 h-1 opacity-20">
                     {tech.cycle.map((_, i) => (
                       <div key={i} className="flex-1 bg-zinc-700 rounded-full"></div>
                     ))}
                   </div>
                 </button>
               ))}
             </div>
          </div>

          <div className="lg:col-span-2 glass rounded-[80px] border-zinc-800 flex flex-col items-center justify-center p-10 md:p-24 relative overflow-hidden min-h-[700px] shadow-4xl bg-zinc-950/40">
            <div className={`absolute inset-0 bg-gradient-to-t ${selectedTech.color} opacity-0 transition-opacity duration-2000 ${isActive ? 'opacity-10' : ''}`}></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

            <div className="relative flex items-center justify-center w-full h-full z-10">
              <div 
                className="w-72 h-72 md:w-96 md:h-96 rounded-full border-[12px] border-white/5 flex items-center justify-center relative transition-transform duration-1000 ease-linear shadow-[0_0_150px_rgba(0,0,0,0.9)] bg-zinc-950/95 backdrop-blur-3xl"
                style={{ transform: `scale(${scale})` }}
              >
                <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${selectedTech.color} opacity-30 blur-3xl transition-all duration-1000 ${currentPhase.phase === 'Inalar' ? 'scale-150 opacity-50' : 'scale-95 opacity-20'}`}></div>
                <div className={`absolute inset-[-30px] rounded-full border border-white/5 transition-all duration-700 ${currentPhase.phase === 'Inalar' ? 'scale-115 opacity-50' : 'scale-100 opacity-20'}`}></div>
                
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                   <span className="text-[11px] md:text-sm uppercase font-black tracking-[1em] text-red-500 mb-4 transition-all duration-500 drop-shadow-xl">
                     {isActive ? currentPhase.phase : 'Terminal em Standby'}
                   </span>
                   <span className="text-9xl md:text-[12rem] font-black font-oswald tabular-nums text-white leading-none drop-shadow-3xl">
                     {isActive ? counter : '0'}
                   </span>
                   <div className="h-1 w-12 bg-red-600/40 my-8"></div>
                   {isActive && (
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Ciclo Integrado</span>
                        <span className="text-sm font-black font-oswald text-white bg-zinc-900 px-4 py-1 rounded-lg border border-zinc-800">{totalCycles + 1}</span>
                      </div>
                   )}
                </div>

                {isActive && currentPhase.phase === 'Inalar' && (
                  <div className="absolute inset-0 rounded-full border-4 border-red-600/30 animate-ping"></div>
                )}
              </div>
            </div>

            <div className="mt-24 flex flex-col items-center gap-12 w-full z-20">
              <div className="flex flex-col items-center gap-5">
                 <h3 className="text-3xl md:text-4xl font-black font-oswald italic uppercase text-white tracking-tighter">
                   {isActive ? 'Ritual de Soberania Ativo' : 'Pronto para Recalibração?'}
                 </h3>
                 <p className="text-zinc-600 text-[11px] font-bold uppercase tracking-[0.5em] max-w-md text-center leading-relaxed">
                   {isActive ? 'Mantenha a sincronia biológica com o núcleo central.' : 'Escolha seu módulo de frequência e estabilize seu estado neural para o próximo cerco.'}
                 </p>
              </div>

              <button 
                onClick={() => setIsActive(!isActive)}
                className={`group relative px-24 py-10 rounded-full font-black uppercase tracking-[1em] text-[10px] transition-all duration-700 overflow-hidden ${
                  isActive ? 'bg-zinc-900 text-zinc-600 border border-zinc-800' : 'bg-white text-black hover:scale-110 shadow-[0_40px_100px_rgba(255,255,255,0.15)]'
                }`}
              >
                <span className="relative z-10">{isActive ? 'Cessar Protocolo' : 'Iniciar Conexão'}</span>
                {!isActive && (
                  <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom duration-700">
          <div className="glass p-12 rounded-[60px] border-zinc-900 bg-zinc-950/40 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-5">
                <i className={`fa-solid ${activeTab === 'matinal' ? 'fa-sun' : 'fa-moon'} text-9xl`}></i>
             </div>
             <div className="relative z-10 space-y-10">
                <div className="space-y-3">
                  <h3 className="text-4xl font-black font-oswald uppercase italic text-white tracking-tighter">
                    Checklist de {activeTab === 'matinal' ? 'Prontidão' : 'Descompressão'}
                  </h3>
                  <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">
                    {activeTab === 'matinal' ? 'Protocolo de Início de Operação' : 'Protocolo de Encerramento de Ciclo'}
                  </p>
                </div>

                <div className="space-y-4">
                  {(activeTab === 'matinal' ? HABITS.matinal : HABITS.noturno).map((habit) => (
                    <button
                      key={habit.id}
                      onClick={() => toggleHabit(habit.id)}
                      className={`w-full p-6 rounded-[30px] border flex items-center gap-6 transition-all text-left group ${
                        completedHabits.includes(habit.id)
                          ? 'bg-emerald-600/10 border-emerald-500/30'
                          : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl transition-all ${
                        completedHabits.includes(habit.id)
                          ? 'bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                          : 'bg-zinc-800 text-zinc-500 group-hover:text-zinc-300'
                      }`}>
                        <i className={`fa-solid ${habit.icon}`}></i>
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-black uppercase tracking-tight ${completedHabits.includes(habit.id) ? 'text-emerald-500' : 'text-white'}`}>
                          {habit.title}
                        </h4>
                        <p className="text-[10px] text-zinc-500 font-medium">{habit.desc}</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        completedHabits.includes(habit.id)
                          ? 'border-emerald-500 bg-emerald-500 text-black'
                          : 'border-zinc-800'
                      }`}>
                        {completedHabits.includes(habit.id) && <i className="fa-solid fa-check text-[10px]"></i>}
                      </div>
                    </button>
                  ))}
                </div>
             </div>
          </div>

          <div className="glass p-12 rounded-[60px] border-zinc-900 bg-zinc-950/40 flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 to-transparent opacity-30"></div>
             <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700 rounded-3xl rotate-12 shadow-3xl relative z-10">
                <i className="fa-solid fa-brain text-4xl"></i>
             </div>
             <div className="space-y-4 relative z-10">
                <h3 className="text-3xl font-black font-oswald uppercase italic text-white tracking-tighter">Estado de Fluxo</h3>
                <p className="text-zinc-500 text-xs leading-relaxed max-w-xs mx-auto font-medium">
                  "A consistência é a única métrica que importa. Complete seu checklist para estabilizar sua assinatura neural."
                </p>
             </div>
             <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden p-[1px] border border-white/5 relative z-10">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-1000 shadow-[0_0_15px_rgba(16,185,129,0.5)]" 
                  style={{ width: `${(completedHabits.filter(h => h.startsWith(activeTab === 'matinal' ? 'm' : 'n')).length / 4) * 100}%` }}
                ></div>
             </div>
             <p className="text-[9px] text-zinc-600 font-black uppercase tracking-[0.5em] relative z-10">
                Sincronia: {(completedHabits.filter(h => h.startsWith(activeTab === 'matinal' ? 'm' : 'n')).length / 4) * 100}%
             </p>
          </div>
        </div>
      )}
    </div>
  );
}

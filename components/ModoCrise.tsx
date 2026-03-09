
import React, { useState, useEffect } from 'react';
import ArbonAI from './ArbonAI';
import { UserData } from '../types';

export default function ModoCrise({ userData, onUpdate }: { userData: UserData, onUpdate: (data: Partial<UserData>) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [counter, setCounter] = useState(4);
  const [phase, setPhase] = useState<'Inalar' | 'Reter' | 'Exalar' | 'Vazio'>('Inalar');
  const [cycles, setCycles] = useState(0);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isOpen && step === 1) {
      interval = setInterval(() => {
        setCounter((prev) => {
          if (prev <= 1) {
            if (phase === 'Inalar') { setPhase('Reter'); return 4; }
            if (phase === 'Reter') { setPhase('Exalar'); return 4; }
            if (phase === 'Exalar') { setPhase('Vazio'); return 4; }
            if (phase === 'Vazio') { 
              setPhase('Inalar'); 
              setCycles(c => {
                if (c >= 3) {
                  setGlitch(true);
                  setTimeout(() => {
                    setGlitch(false);
                    setStep(2);
                  }, 500);
                }
                return c + 1;
              });
              return 4; 
            }
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, step, phase]);

  const handleOpen = () => {
    setIsOpen(true);
    setStep(1);
    setCycles(0);
    setCounter(4);
    setPhase('Inalar');
    
    // Track crisis
    onUpdate({
      stats: {
        ...userData.stats,
        crisisCount: (userData.stats.crisisCount || 0) + 1,
        lastCrisisAt: new Date().toISOString()
      }
    });
  };

  if (isOpen) {
    return (
      <div className={`fixed inset-0 z-[3000] bg-black flex flex-col items-center justify-center p-6 md:p-10 animate-in fade-in duration-500 transition-all ${glitch ? 'invert' : ''}`}>
        <div className="absolute inset-0 bg-red-950/20 animate-pulse pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

        <div className="max-w-2xl w-full space-y-12 relative z-10">
          
          {step === 1 && (
            <div className="text-center space-y-12 animate-in slide-in-from-bottom duration-700">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-red-600 animate-ping"></div>
                  <h2 className="text-6xl font-black font-oswald italic text-red-600 uppercase tracking-tighter">ESTABILIZE O NÚCLEO</h2>
                </div>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.5em]">Protocolo de Respiração Tática (Box Breathing)</p>
              </div>

              <div className="relative w-72 h-72 mx-auto flex items-center justify-center">
                <div className={`absolute inset-0 rounded-full border-[16px] border-zinc-900 transition-all duration-1000 ${phase === 'Inalar' ? 'scale-110' : 'scale-95'}`}></div>
                <div className={`absolute inset-0 rounded-full border-4 border-red-600/30 transition-all duration-1000 ${phase === 'Inalar' ? 'scale-125 opacity-100' : 'scale-90 opacity-20'}`}></div>
                <div className="text-center relative z-10">
                  <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 animate-pulse">{phase}</p>
                  <p className="text-9xl font-black font-oswald text-white tabular-nums leading-none">{counter}</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-6">
                <div className="flex justify-center gap-3">
                  {[0, 1, 2, 3].map(i => (
                    <div key={i} className={`w-16 h-1.5 rounded-full transition-all duration-700 ${i < cycles ? 'bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'bg-zinc-900'}`}></div>
                  ))}
                </div>
                <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em]">Ciclo {cycles + 1} / 4</p>
              </div>

              <p className="text-zinc-500 text-xs italic max-w-sm mx-auto leading-relaxed font-medium">
                "O homem que domina sua respiração, domina seu destino. Não ceda ao impulso primitivo. Você é o Comandante desta máquina biológica."
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="text-center space-y-12 animate-in fade-in duration-1000">
              <div className="space-y-4">
                <h2 className="text-6xl font-black font-oswald italic text-white uppercase tracking-tighter leading-none">O CONFRONTO FINAL</h2>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.5em]">Escolha seu destino agora</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass p-10 rounded-[50px] border-emerald-500/20 bg-emerald-500/5 space-y-6 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] rounded-full"></div>
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-emerald-500">Paraíso Pessoal</span>
                  <p className="text-2xl font-black font-oswald text-white uppercase italic leading-tight relative z-10">
                    "{userData.profile.paraísoPessoal || userData.target}"
                  </p>
                  <div className="h-1 w-12 bg-emerald-500"></div>
                </div>
                <div className="glass p-10 rounded-[50px] border-red-600/20 bg-red-600/5 space-y-6 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[60px] rounded-full"></div>
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-red-500">Custo da Inércia</span>
                  <p className="text-2xl font-black font-oswald text-white uppercase italic leading-tight relative z-10">
                    "{userData.profile.custoDaInercia || 'O COLAPSO TOTAL DA SUA IDENTIDADE'}"
                  </p>
                  <div className="h-1 w-12 bg-red-600"></div>
                </div>
              </div>

              <div className="space-y-8">
                <button 
                  onClick={() => setStep(3)}
                  className="w-full py-10 bg-white text-black font-black uppercase tracking-[1em] text-[10px] rounded-full hover:bg-red-600 hover:text-white transition-all shadow-[0_40px_100px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95"
                >
                  EU ESCOLHO A SOBERANIA
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-700 text-[9px] font-black uppercase tracking-[1em] hover:text-zinc-500 transition-colors"
                >
                  Abortar Protocolo (Eu venci o impulso)
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex-1 min-h-[600px] animate-in zoom-in duration-700 flex flex-col">
               <div className="flex items-center justify-between mb-10 px-4">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                    <h3 className="text-2xl font-black font-oswald text-red-600 uppercase italic tracking-tight">MENTOR ARBON: INTERVENÇÃO</h3>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
                    <i className="fa-solid fa-xmark text-xl"></i>
                  </button>
               </div>
               <div className="flex-1 glass rounded-[60px] border-zinc-900 overflow-hidden bg-zinc-950/50">
                 <ArbonAI userData={userData} isCrisisDefault={true} />
               </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleOpen}
      className="fixed bottom-24 right-6 lg:bottom-10 lg:right-10 w-20 h-20 rounded-full bg-red-600 shadow-[0_0_60px_rgba(220,38,38,0.7)] flex items-center justify-center text-white z-[60] transition-all hover:scale-110 active:scale-90 group animate-pulse border-4 border-black"
    >
      <i className="fa-solid fa-fire-extinguisher text-3xl group-hover:rotate-12 transition-transform"></i>
      <span className="absolute -top-14 right-0 bg-red-600 text-white text-[10px] font-black px-6 py-3 rounded-2xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 uppercase tracking-[0.4em] font-oswald shadow-4xl">
        MODO CRISE
      </span>
    </button>
  );
}


import React, { useState } from 'react';
import { Mission, Pillar, Quest, UserData } from '../types';

export default function MissionsList({ 
  userData,
  missions, 
  onToggle, 
  streak,
  personalQuests = [],
  onAddQuest,
  onToggleQuest
}: { 
  userData: UserData,
  missions: Mission[], 
  onToggle: (id: string) => void,
  streak: number,
  personalQuests?: Quest[],
  onAddQuest?: (quest: Partial<Quest>) => void,
  onToggleQuest?: (id: string) => void
}) {
  const [showPacto, setShowPacto] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [pendingType, setPendingType] = useState<'mission' | 'quest'>('mission');
  const [showAddQuest, setShowAddQuest] = useState(false);
  const [newQuestTitle, setNewQuestTitle] = useState('');

  const pillars = [Pillar.BODY, Pillar.MENTE, Pillar.ENERGIA, Pillar.ESPIRITO];
  const allCompleted = missions.every(m => m.completed);

  const handleToggleClick = (id: string, type: 'mission' | 'quest') => {
    const item = type === 'mission' ? missions.find(m => m.id === id) : personalQuests.find(q => q.id === id);
    if (item && !item.completed) {
      setPendingId(id);
      setPendingType(type);
      setShowPacto(true);
    } else {
      type === 'mission' ? onToggle(id) : onToggleQuest?.(id);
    }
  };

  const confirmarVerdade = () => {
    if (pendingId) {
      pendingType === 'mission' ? onToggle(pendingId) : onToggleQuest?.(pendingId);
      setPendingId(null);
    }
    setShowPacto(false);
  };

  const handleAddQuest = () => {
    if (newQuestTitle.trim() && onAddQuest) {
      onAddQuest({
        title: newQuestTitle,
        type: 'personal',
        xpValue: 150,
        completed: false
      });
      setNewQuestTitle('');
      setShowAddQuest(false);
    }
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom duration-500 pb-24 relative">
      
      {/* Tactical Briefing */}
      <div className="glass p-8 rounded-[40px] border-zinc-900 bg-zinc-950/40 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-red-600"></div>
        <div className="w-20 h-20 rounded-3xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 shrink-0">
          <i className="fa-solid fa-tower-broadcast text-3xl animate-pulse"></i>
        </div>
        <div className="flex-1 space-y-2 text-center md:text-left">
          <h3 className="text-xl font-black font-oswald uppercase italic text-white tracking-tight">Briefing de Operações</h3>
          <p className="text-zinc-500 text-xs leading-relaxed max-w-xl">
            "Comandante {userData.name}, o cerco fecha a cada segundo. Sua integridade neural depende da execução impecável destes pilares. Não há espaço para hesitação."
          </p>
        </div>
        <div className="flex gap-4 shrink-0">
           <div className="px-6 py-3 bg-zinc-900 rounded-2xl border border-zinc-800 text-center">
              <p className="text-[8px] font-black uppercase text-zinc-600 tracking-widest">Streak</p>
              <p className="text-xl font-black font-oswald text-white">{streak}D</p>
           </div>
           <div className="px-6 py-3 bg-zinc-900 rounded-2xl border border-zinc-800 text-center">
              <p className="text-[8px] font-black uppercase text-zinc-600 tracking-widest">Status</p>
              <p className={`text-xl font-black font-oswald ${allCompleted ? 'text-emerald-500' : 'text-red-500'}`}>
                {allCompleted ? 'OK' : 'PEND'}
              </p>
           </div>
        </div>
      </div>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2" id="tour-missions-header">
        <div className="space-y-2">
          <h2 className="text-4xl font-black font-oswald italic uppercase text-white tracking-tighter">Campo de Batalha</h2>
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">Protocolo de Execução Diária</p>
        </div>
      </header>

      {/* Missões Diárias (Pilares) */}
      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 px-2">Missões de Base (Pilares)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="tour-missions-grid">
          {pillars.map((pillar) => (
            <div key={pillar} className="glass rounded-[40px] border-zinc-900 p-8 hover:border-zinc-800 transition-colors">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-red-600">
                  <i className={`fa-solid ${
                    pillar === Pillar.BODY ? 'fa-dumbbell' : 
                    pillar === Pillar.MENTE ? 'fa-brain' : 
                    pillar === Pillar.ENERGIA ? 'fa-bolt' : 'fa-hand-peace'
                  }`}></i>
                </div>
                <h3 className="font-black text-xl uppercase font-oswald tracking-widest text-zinc-200">{pillar}</h3>
              </div>

              <div className="space-y-4">
                {missions.filter(m => m.pillar === pillar).map((mission) => (
                  <button
                    key={mission.id}
                    onClick={() => handleToggleClick(mission.id, 'mission')}
                    className={`w-full flex items-center justify-between p-6 rounded-[30px] border transition-all duration-500 text-left relative overflow-hidden group ${
                      mission.completed 
                        ? 'bg-emerald-600/5 border-emerald-500/30 text-emerald-100' 
                        : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:border-zinc-700'
                    }`}
                  >
                    <span className={`text-sm font-bold tracking-tight ${mission.completed ? 'line-through opacity-40' : ''}`}>
                      {mission.title}
                    </span>
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                      mission.completed ? 'bg-emerald-500 border-emerald-500 rotate-[360deg]' : 'border-zinc-800 group-hover:border-red-600'
                    }`}>
                      {mission.completed && <i className="fa-solid fa-check text-xs text-black font-black"></i>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quests Pessoais */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Quests Pessoais (Objetivos Próprios)</h3>
          <button 
            onClick={() => setShowAddQuest(true)}
            className="text-[9px] font-black uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors"
          >
            + Nova Quest
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personalQuests.map((quest) => (
            <button
              key={quest.id}
              onClick={() => handleToggleClick(quest.id, 'quest')}
              className={`flex items-center justify-between p-8 rounded-[40px] border transition-all duration-500 text-left relative overflow-hidden group ${
                quest.completed 
                  ? 'bg-emerald-600/5 border-emerald-500/30 text-emerald-100' 
                  : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:border-zinc-700'
              }`}
            >
              <div className="space-y-1">
                <span className={`text-lg font-black font-oswald uppercase italic tracking-tight ${quest.completed ? 'line-through opacity-40' : 'text-white'}`}>
                  {quest.title}
                </span>
                <p className="text-[8px] font-black uppercase tracking-widest text-zinc-600">Quest Pessoal • {quest.xpValue} FP</p>
              </div>
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                quest.completed ? 'bg-emerald-500 border-emerald-500 rotate-[360deg]' : 'border-zinc-800 group-hover:border-red-600'
              }`}>
                {quest.completed && <i className="fa-solid fa-check text-sm text-black font-black"></i>}
              </div>
            </button>
          ))}
          {personalQuests.length === 0 && (
            <div className="col-span-full glass p-12 rounded-[40px] border-dashed border-zinc-800 text-center">
              <p className="text-zinc-700 text-[10px] font-black uppercase tracking-widest">Nenhuma quest pessoal ativa.</p>
              <button onClick={() => setShowAddQuest(true)} className="mt-4 text-red-500 text-xs font-black uppercase tracking-widest hover:underline">Forjar Objetivo</button>
            </div>
          )}
        </div>
      </div>

      {/* Modal: Adicionar Quest */}
      {showAddQuest && (
        <div className="fixed inset-0 z-[1200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
          <div className="glass max-w-md w-full p-10 rounded-[40px] border-zinc-800 space-y-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-black font-oswald italic uppercase text-white tracking-tighter">Forjar Quest</h3>
              <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Defina um objetivo real para hoje</p>
            </div>
            <input 
              autoFocus
              value={newQuestTitle}
              onChange={(e) => setNewQuestTitle(e.target.value)}
              placeholder="Ex: Terminar roteiro do vídeo"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-white font-bold placeholder:text-zinc-700 focus:border-red-600 outline-none transition-all"
            />
            <div className="flex gap-4">
              <button 
                onClick={handleAddQuest}
                className="flex-1 bg-red-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px]"
              >
                Confirmar
              </button>
              <button 
                onClick={() => setShowAddQuest(false)}
                className="flex-1 bg-zinc-900 text-zinc-500 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px]"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: O Pacto da Verdade (Confronto Brutal) */}
      {showPacto && (
        <div className="fixed inset-0 z-[1300] bg-black flex items-center justify-center p-6 animate-in fade-in zoom-in duration-300">
          <div className="max-w-xl w-full text-center space-y-12">
            <div className="w-24 h-24 bg-red-600 rounded-[40px] rotate-45 flex items-center justify-center text-white mx-auto shadow-[0_0_120px_rgba(239,68,68,0.6)] animate-pulse">
              <i className="fa-solid fa-eye text-5xl -rotate-45"></i>
            </div>
            <div className="space-y-6">
              <h3 className="text-5xl md:text-6xl font-black font-oswald italic uppercase text-white tracking-tighter leading-none">
                MENTIR PARA SI MESMO É O CAMINHO MAIS CURTO PARA O FRACASSO.
              </h3>
              <p className="text-zinc-500 text-lg font-bold uppercase tracking-[0.4em] leading-tight text-red-500 italic">
                VOCÊ TEM HONRA?
              </p>
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest max-w-sm mx-auto opacity-50">
                O Mentor Arbon está observando seus padrões. Cada falso check-in corrompe sua integridade neural.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <button 
                onClick={confirmarVerdade}
                className="w-full bg-white text-black py-8 rounded-3xl font-black uppercase tracking-[1em] text-[10px] hover:bg-red-600 hover:text-white transition-all shadow-3xl transform active:scale-95"
              >
                EU SELO A MINHA VERDADE
              </button>
              <button 
                onClick={() => { setShowPacto(false); setPendingId(null); }}
                className="text-zinc-700 hover:text-white transition-colors text-[9px] font-black uppercase tracking-widest pt-4 border-t border-zinc-900"
              >
                Recuar (Eu estava me enganando)
              </button>
            </div>
          </div>
        </div>
      )}

      {allCompleted && (
        <div className="glass p-12 rounded-[50px] border-emerald-500/30 bg-emerald-500/5 text-center space-y-6 animate-in zoom-in duration-500 shadow-[0_0_80px_rgba(16,185,129,0.1)]">
           <div className="w-20 h-20 bg-emerald-500 text-black flex items-center justify-center rounded-3xl rotate-45 mx-auto mb-8 shadow-2xl">
              <i className="fa-solid fa-medal -rotate-45 text-4xl"></i>
           </div>
           <h3 className="text-3xl font-black font-oswald uppercase italic text-emerald-500">CONFORMIDADE TOTAL</h3>
           <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.5em] max-w-sm mx-auto">
             Seu personagem real subiu +1 degrau hoje. <br />A soberania é uma construção lenta.
           </p>
        </div>
      )}
    </div>
  );
}

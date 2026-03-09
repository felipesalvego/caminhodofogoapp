
import React, { useState } from 'react';
import { StrategyArtifact } from '../types';

export default function StrategyVault({ 
  artifacts, 
  onDelete, 
  onActivate 
}: { 
  artifacts: StrategyArtifact[], 
  onDelete: (id: string) => void,
  onActivate: (artifact: StrategyArtifact) => void
}) {
  const [selected, setSelected] = useState<StrategyArtifact | null>(null);

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-24 max-w-6xl mx-auto">
      
      {/* Tactical Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <h2 className="text-6xl font-black font-oswald italic uppercase tracking-tighter leading-none">Arsenal Tático</h2>
          <p className="text-zinc-600 uppercase tracking-[0.5em] text-[10px] font-black">Repositório de Inteligência — Protocolos de Cerco e Forja</p>
        </div>
        <div className="flex gap-4">
           <div className="px-8 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl flex flex-col items-center">
              <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest">Ativos</span>
              <span className="text-xl font-black font-oswald text-white">{artifacts.filter(a => a.isActive).length}</span>
           </div>
           <div className="px-8 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl flex flex-col items-center">
              <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest">Total</span>
              <span className="text-xl font-black font-oswald text-white">{artifacts.length}</span>
           </div>
        </div>
      </header>

      {/* Forge Section (Visual Only) */}
      <div className="glass p-10 rounded-[50px] border-zinc-900 bg-zinc-950/20 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-[80px] rounded-full group-hover:bg-red-600/10 transition-all"></div>
        <div className="w-24 h-24 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700 shrink-0 group-hover:text-red-600 transition-colors">
          <i className="fa-solid fa-anvil text-4xl"></i>
        </div>
        <div className="flex-1 space-y-3 text-center md:text-left">
          <h3 className="text-2xl font-black font-oswald uppercase italic text-white tracking-tight">Forja de Inteligência</h3>
          <p className="text-zinc-500 text-xs leading-relaxed max-w-xl italic">
            "Comandante, o Arsenal não é apenas um depósito. É onde seus planos de guerra são refinados. Use o Mentor Arbon para forjar novos protocolos de treino e cronogramas de elite."
          </p>
        </div>
        <div className="shrink-0">
           <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-[0.6em] text-[10px] rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-2xl">
              FORJAR NOVO PLANO
           </button>
        </div>
      </div>

      {artifacts.length === 0 ? (
        <div className="h-[400px] glass rounded-[60px] border-dashed border-zinc-800 flex flex-col items-center justify-center text-center p-12 space-y-8">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-zinc-800 flex items-center justify-center text-zinc-800">
            <i className="fa-solid fa-box-open text-4xl"></i>
          </div>
          <div className="space-y-2">
            <p className="text-zinc-400 font-black uppercase tracking-[0.4em] text-sm">Arsenal em Standby</p>
            <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest max-w-xs mx-auto leading-relaxed">
              Nenhum artefato estratégico detectado. Inicie uma sessão com o Arbon AI para gerar seu primeiro protocolo.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artifacts.map((a) => (
            <div
              key={a.id}
              className={`glass p-8 rounded-[45px] border transition-all duration-500 text-left group relative overflow-hidden flex flex-col ${
                a.isActive 
                  ? 'bg-red-600/5 border-red-600/30 ring-1 ring-red-600/20 shadow-[0_0_50px_rgba(220,38,38,0.1)]' 
                  : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-2xl transition-all duration-500 ${a.isActive ? 'text-red-500 scale-110 rotate-12' : 'text-zinc-600 group-hover:text-zinc-300'}`}>
                    <i className={`fa-solid ${
                      a.type === 'treino' ? 'fa-dumbbell' : 
                      a.type === 'cronograma' ? 'fa-calendar-day' : 
                      a.type === 'plano_mestre' ? 'fa-chess-knight' : 'fa-scroll'
                    }`}></i>
                  </div>
                  <div>
                    <h4 className="font-black text-xl text-zinc-100 uppercase font-oswald tracking-tight truncate w-32">{a.title}</h4>
                    <p className="text-[9px] text-zinc-500 font-black uppercase tracking-[0.3em]">{a.type}</p>
                  </div>
                </div>
                {a.isActive && (
                  <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
                )}
              </div>

              <div className="flex-1 space-y-4">
                <div className="h-24 overflow-hidden text-[11px] text-zinc-500 leading-relaxed font-mono opacity-60 relative">
                  {a.content}
                  <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-zinc-950/0 to-transparent"></div>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-zinc-900/50">
                   <span className="text-[8px] text-zinc-700 font-black uppercase tracking-widest">ID: {a.id.toUpperCase()}</span>
                   <button onClick={() => setSelected(a)} className="text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors flex items-center gap-2">
                     Expandir <i className="fa-solid fa-chevron-right text-[8px]"></i>
                   </button>
                </div>
              </div>

              <div className="mt-8">
                <button 
                  onClick={() => onActivate(a)}
                  className={`w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.5em] transition-all duration-500 ${
                    a.isActive 
                      ? 'bg-zinc-900 text-zinc-600 border border-zinc-800' 
                      : 'bg-white text-black hover:bg-red-600 hover:text-white shadow-xl'
                  }`}
                >
                  {a.isActive ? 'EM EXECUÇÃO' : 'ATIVAR PROTOCOLO'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-[1000] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-6 animate-in fade-in duration-500">
          <div className="max-w-4xl w-full max-h-[85vh] glass rounded-[60px] border-zinc-800 overflow-hidden flex flex-col animate-in zoom-in duration-500 shadow-4xl">
            <div className="p-10 border-b border-zinc-900 flex items-center justify-between bg-zinc-950/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-3xl bg-red-600 flex items-center justify-center text-white text-2xl shadow-2xl rotate-3">
                  <i className="fa-solid fa-scroll"></i>
                </div>
                <div>
                  <h3 className="text-3xl font-black font-oswald uppercase italic tracking-tight text-white">{selected.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] text-red-500 uppercase font-black tracking-[0.4em]">{selected.type}</span>
                    <span className="w-1 h-1 rounded-full bg-zinc-800"></span>
                    <span className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">Sincronizado</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                 <button 
                   onClick={() => { onDelete(selected.id); setSelected(null); }} 
                   className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-600 hover:text-red-600 hover:border-red-600/30 flex items-center justify-center transition-all"
                   title="Deletar Artefato"
                 >
                   <i className="fa-solid fa-trash-can"></i>
                 </button>
                 <button 
                   onClick={() => setSelected(null)} 
                   className="w-12 h-12 rounded-2xl bg-white text-black hover:bg-red-600 hover:text-white flex items-center justify-center transition-all shadow-xl"
                 >
                   <i className="fa-solid fa-xmark text-xl"></i>
                 </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-12 font-mono text-sm text-zinc-400 whitespace-pre-wrap leading-relaxed bg-zinc-950/20">
              {selected.content}
            </div>
            <div className="p-8 bg-zinc-950/80 border-t border-zinc-900 flex justify-center">
               <p className="text-[9px] text-zinc-700 font-black uppercase tracking-[1em]">Fim do Protocolo de Inteligência</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

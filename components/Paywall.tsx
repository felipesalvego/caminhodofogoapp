
import React from 'react';

export default function Paywall({ onUpgrade }: { onUpgrade: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] bg-black/98 backdrop-blur-2xl flex items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="max-w-xl w-full glass p-10 md:p-16 rounded-[60px] border-zinc-800 text-center space-y-10">
        <div className="w-16 h-16 fire-gradient rounded-2xl flex items-center justify-center text-white mx-auto shadow-[0_0_50px_rgba(239,68,68,0.4)]">
           <i className="fa-solid fa-crown text-2xl"></i>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-4xl font-oswald font-bold uppercase italic tracking-tighter">O CAMINHO DA <br /><span className="fire-text">SOBERANIA.</span></h2>
          <p className="text-zinc-500 text-sm leading-relaxed">
            O nível gratuito te deu a estrutura básica. Para acessar a <span className="text-white font-bold">Alquimia Sexual (Nível 3)</span> e o <span className="text-white font-bold">Mentor Arbon em Tempo Real</span>, você deve se tornar um Soberano.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 text-left p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
             <i className="fa-solid fa-check text-red-500"></i>
             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Acesso a todos os 7 Níveis</span>
          </div>
          <div className="flex items-center gap-4 text-left p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
             <i className="fa-solid fa-check text-red-500"></i>
             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Consultas Ilimitadas com Arbon AI</span>
          </div>
          <div className="flex items-center gap-4 text-left p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
             <i className="fa-solid fa-check text-red-500"></i>
             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Planos Táticos Personalizados 24/7</span>
          </div>
        </div>

        <div className="space-y-4 pt-6">
          <button onClick={onUpgrade} className="w-full bg-white text-black font-bold uppercase tracking-[0.5em] py-6 rounded-2xl hover:bg-red-600 hover:text-white transition-all text-xs shadow-2xl">
            TORNAR-SE SOBERANO
          </button>
          <p className="text-[9px] text-zinc-600 uppercase font-bold tracking-widest italic">Apenas R$ 1,90/dia por sua nova vida.</p>
        </div>
      </div>
    </div>
  );
}

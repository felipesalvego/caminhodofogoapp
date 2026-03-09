
import React, { useState, useEffect, useRef } from 'react';

const TOUR_STEPS = [
  {
    title: "SISTEMA DE SOBERANIA",
    text: "Bem-vindo ao Terminal Arbon. Este é o seu centro de comando. Aqui você monitora o que realmente importa: seus Atributos de Sobrevivência.",
    icon: "fa-shield-halved",
    targetId: "stats-attributes-card"
  },
  {
    title: "ENERGIA VITAL",
    text: "A retenção seminal e a transmutação são o XP do seu jogo. Este círculo indica quanta potência você acumulou para criar sua realidade.",
    icon: "fa-bolt",
    targetId: "stats-energy-circle"
  },
  {
    title: "MISSÕES DE CAMPO",
    text: "Aqui é onde você sela o Pacto da Verdade. Marque suas vitórias diárias, mas cuidado: mentir aqui é trair sua própria evolução.",
    icon: "fa-fire-sharp",
    targetId: "nav-missions"
  },
  {
    title: "MATRIZ ESTRATÉGICA",
    text: "No Arsenal, você acessa as planilhas e cronogramas que o Comandante Arbon forjou para você. Ative-os para vê-los na aba Comando.",
    icon: "fa-folder-open",
    targetId: "nav-vault"
  },
  {
    title: "LINK COM O COMANDO",
    text: "Precisa de uma estratégia nova? Chame o Comandante Arbon. Use o Mentor para chat ou o Link de Voz para ordens diretas.",
    icon: "fa-brain",
    targetId: "nav-mentor"
  }
];

export default function Tour({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState<DOMRect | null>(null);
  const [windowSize, setWindowSize] = useState({ w: window.innerWidth, h: window.innerHeight });

  useEffect(() => {
    const updateRect = () => {
      const targetId = TOUR_STEPS[step].targetId;
      // Tenta achar versão mobile ou desktop
      let el = document.getElementById(targetId) || document.getElementById(`${targetId}-mobile`);
      
      if (el) {
        setSpotlightRect(el.getBoundingClientRect());
      } else {
        setSpotlightRect(null); // Fallback para centro
      }
    };

    updateRect();
    window.addEventListener('resize', () => {
      setWindowSize({ w: window.innerWidth, h: window.innerHeight });
      updateRect();
    });
    
    return () => window.removeEventListener('resize', updateRect);
  }, [step]);

  const next = () => {
    if (step < TOUR_STEPS.length - 1) setStep(step + 1);
    else onComplete();
  };

  const current = TOUR_STEPS[step];

  // Calculando o spotlight hole
  const getHoleStyle = () => {
    if (!spotlightRect) return {};
    const padding = 10;
    return {
      clipPath: `polygon(0% 0%, 0% 100%, ${spotlightRect.left - padding}px 100%, ${spotlightRect.left - padding}px ${spotlightRect.top - padding}px, ${spotlightRect.right + padding}px ${spotlightRect.top - padding}px, ${spotlightRect.right + padding}px ${spotlightRect.bottom + padding}px, ${spotlightRect.left - padding}px ${spotlightRect.bottom + padding}px, ${spotlightRect.left - padding}px 100%, 100% 100%, 100% 0%)`
    };
  };

  return (
    <div className="fixed inset-0 z-[1000] pointer-events-none overflow-hidden">
      {/* Dark Overlay with Hole */}
      <div 
        className="absolute inset-0 bg-black/85 transition-all duration-700 ease-in-out pointer-events-auto"
        style={getHoleStyle()}
      ></div>

      {/* Spotlight Borders (Tactical UI) */}
      {spotlightRect && (
        <div 
          className="absolute border-2 border-red-600/50 transition-all duration-700 ease-in-out pointer-events-none"
          style={{
            top: spotlightRect.top - 10,
            left: spotlightRect.left - 10,
            width: spotlightRect.width + 20,
            height: spotlightRect.height + 20,
            boxShadow: '0 0 50px rgba(239, 68, 68, 0.3)'
          }}
        >
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-red-600"></div>
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-red-600"></div>
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-red-600"></div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-red-600"></div>
        </div>
      )}

      {/* Info Panel */}
      <div 
        className={`absolute pointer-events-auto glass p-8 md:p-12 rounded-[50px] border-red-600/30 w-full max-w-sm transition-all duration-700 ease-in-out shadow-3xl ${
          !spotlightRect 
            ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' 
            : spotlightRect.top > windowSize.h / 2 
              ? 'bottom-[20%] left-1/2 -translate-x-1/2' 
              : 'top-[30%] left-1/2 -translate-x-1/2'
        }`}
      >
        <div className="space-y-6 text-center">
          <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center text-red-600 mx-auto shadow-2xl animate-pulse">
            <i className={`fa-solid ${current.icon} text-xl`}></i>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-oswald font-black uppercase italic text-white tracking-tighter leading-none">
              {current.title}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed italic font-medium">
              "{current.text}"
            </p>
          </div>

          <div className="pt-4 flex flex-col gap-4">
            <button 
              onClick={next}
              className="w-full bg-white text-black py-4 rounded-2xl font-black uppercase tracking-[0.6em] text-[9px] hover:bg-red-600 hover:text-white transition-all shadow-2xl relative group overflow-hidden"
            >
              <span className="relative z-10">{step === TOUR_STEPS.length - 1 ? "ASSUMIR COMANDO" : "ENTENDIDO"}</span>
              <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
            <div className="flex gap-1 justify-center">
              {TOUR_STEPS.map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all duration-700 ${i === step ? 'bg-red-600 w-8' : 'bg-zinc-800 w-2'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

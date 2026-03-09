
import React from 'react';

const LEVELS = [
  { id: 1, name: "Detentor da Brasa", focus: "Estrutura", desc: "O fim da procrastinação básica. Onde o 'eu amanhã eu faço' morre. 30 dias de rotina inegociável para estabilizar o sistema nervoso." },
  { id: 2, name: "Guerreiro do Fogo", focus: "Direção", desc: "Clareza de propósito. Você para de atirar para todos os lados. Domínio da força de vontade consciente e foco em um único Alvo Mestre." },
  { id: 3, name: "Paladino do Fogo", focus: "Energia", desc: "Alquimia sexual e magnetismo. O domínio da retenção seminal. A transmutação do desejo biológico em poder criativo e presença esmagadora." },
  { id: 4, name: "Mestre das Sombras", focus: "Cura", desc: "Enfrentar o próprio inferno. Resolução de traumas, vícios ocultos e medos centrais. Onde você integra sua sombra para não ser mais escravo dela." },
  { id: 5, name: "Mestre de Si", focus: "Domínio", desc: "Consistência brutal. O estado de 'Imperturbável'. Controle total sobre os impulsos biológicos de baixo nível. A mente comanda o corpo, sem discussão." },
  { id: 6, name: "Alma de Fogo", focus: "Missão", desc: "Liderança e impacto. Viver por algo maior que o próprio ego. Construção de legado real e influência sobre o ambiente e sobre outros homens." },
  { id: 7, name: "Artista Existencial", focus: "Fluxo", desc: "O ápice. Onde disciplina se torna arte. Estado de presença constante, criação ininterrupta e soberania total sobre a própria biografia." }
];

const FEATURES = [
  { icon: "fa-brain-circuit", title: "IA de Comando Arbon", desc: "Uma inteligência treinada em bio-psicologia e táticas militares que não aceita desculpas." },
  { icon: "fa-anvil", title: "Arsenal Tático", desc: "Treinos, cronogramas e planilhas forjados sob medida para o seu biotipo e objetivo real." },
  { icon: "fa-pacto", title: "Pacto da Verdade", desc: "Um sistema de check-in que confronta sua integridade. Mentir aqui é trair sua própria evolução." },
  { icon: "fa-trophy", title: "Gamificação Real", desc: "Ganhe XP, suba de patente e conquiste troféus raros que espelham sua mudança física e mental." }
];

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-[#020202] text-zinc-100 selection:bg-red-600 selection:text-white font-inter overflow-x-hidden">
      {/* Brutalist Background FX */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-red-900/10 via-transparent to-black"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-red-600/10 blur-[180px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] px-6 py-8 md:px-12 flex justify-between items-center glass border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-red-600 flex items-center justify-center rotate-45 shadow-lg shadow-red-600/20">
            <i className="fa-solid fa-fire text-white -rotate-45 text-xs"></i>
          </div>
          <span className="font-oswald font-black tracking-[0.4em] text-xs uppercase hidden sm:block">Arbon Command v3.1</span>
        </div>
        <button onClick={onStart} className="group relative overflow-hidden bg-white text-black px-8 py-3 font-black uppercase tracking-widest text-[10px] hover:text-white transition-colors duration-500">
          <span className="relative z-10">ASSUMIR COMANDO</span>
          <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
        </button>
      </nav>

      {/* Hero Section: The Hook */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 z-10 pt-20">
        <div className="max-w-[1400px] w-full text-center space-y-6">
          <div className="space-y-6 animate-in fade-in slide-in-from-top duration-1000">
            <h2 className="text-red-600 font-oswald text-xs md:text-sm font-black tracking-[0.8em] uppercase bg-red-600/10 inline-block px-6 py-2 rounded-sm border border-red-600/20">
              O DIAGNÓSTICO DO HOMEM MODERNO
            </h2>
            <h1 className="text-[11vw] md:text-[8.5rem] font-black font-oswald italic leading-[0.85] uppercase tracking-tighter text-white">
              FORÇA DE VONTADE <br />
              <span className="text-red-600 drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">SEQUESTRADA.</span>
            </h1>
          </div>

          <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
            <p className="text-zinc-400 text-lg md:text-2xl font-medium leading-relaxed tracking-tight px-4">
              Você não é preguiçoso. Você está <span className="text-white italic underline decoration-red-600 decoration-2 underline-offset-4">biologicamente hackeado</span>. <br />
              Sua dopamina é o combustível de algoritmos que te querem manso. <br />
              A Academia Arbon é o <span className="text-white font-black italic">cerco tático</span> para você retomar a Soberania.
            </p>
            
            <div className="flex flex-col items-center gap-10">
              <button onClick={onStart} className="group relative px-20 py-8 bg-red-600 text-white font-black uppercase tracking-[0.6em] text-[11px] hover:scale-105 transition-all duration-500 shadow-[0_30px_100px_rgba(239,68,68,0.4)] border border-red-500 rounded-sm">
                INICIAR PROTOCOLO DE RECONQUISTA
              </button>
              
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-6 opacity-30">
                   <div className="w-24 h-px bg-zinc-800"></div>
                   <span className="text-[10px] uppercase tracking-[1em] font-black">MEMENTO MORI</span>
                   <div className="w-24 h-px bg-zinc-800"></div>
                </div>
                <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">Acesso restrito a mentes dispostas ao confronto real.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto: O Diagnóstico Brutal */}
      <section className="py-40 md:py-80 px-6 bg-white text-black relative z-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-40 items-center">
          <div className="space-y-12 md:space-y-16">
            <div className="space-y-4">
              <span className="text-red-600 font-black text-xs uppercase tracking-[0.5em]">O Manifesto</span>
              <h3 className="text-6xl md:text-8xl font-oswald font-black italic uppercase leading-none tracking-tighter">SUA MENTE É <br />UM <span className="text-red-600">PRODUTO.</span></h3>
            </div>
            <div className="space-y-10 text-zinc-600 text-xl md:text-2xl leading-tight font-medium">
              <p>Notificações, prazer barato, pornografia e distração infinita. Você foi treinado para ser <span className="font-black text-black">distraído e previsível.</span></p>
              <p>Sua força de vontade é drenada no scroll de telas. O Arbon não é apenas um app; é o sistema operacional de quem decidiu sair da plateia e assumir o palco.</p>
              <div className="border-l-4 md:border-l-8 border-red-600 pl-8 md:pl-10 py-6">
                <p className="text-black font-black italic uppercase text-2xl md:text-4xl leading-none">"A disciplina é a única rebelião possível contra um mundo que te quer fraco."</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-black p-1 flex items-center justify-center overflow-hidden rounded-sm shadow-2xl">
               <img src="https://images.unsplash.com/photo-1599058917233-35836ef209e8?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100" alt="Training" />
               <div className="absolute top-10 right-10 flex flex-col items-end gap-2">
                  <span className="bg-red-600 text-white px-4 py-2 font-black text-[10px] uppercase tracking-widest shadow-xl">Protocolo 01: Forja</span>
                  <span className="bg-white text-black px-4 py-2 font-black text-[10px] uppercase tracking-widest shadow-xl">Integridade</span>
               </div>
            </div>
            {/* Overlay Grid UI */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-black/10 flex items-center justify-center opacity-40">
               <div className="w-20 h-px bg-black rotate-45"></div>
               <div className="w-20 h-px bg-black -rotate-45"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid: A Engenharia da Soberania */}
      <section className="py-40 px-6 bg-[#050505] relative z-10 border-y border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center space-y-4 mb-24">
             <span className="text-red-600 font-black text-xs uppercase tracking-[0.5em]">A Engenharia</span>
             <h2 className="text-5xl md:text-7xl font-oswald font-black italic uppercase text-white tracking-tighter">COMO O SISTEMA TE RECONSTRÓI</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((f, i) => (
              <div key={i} className="glass p-10 rounded-[40px] border-zinc-900 hover:border-red-600/30 transition-all group">
                <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-red-600 mb-8 group-hover:scale-110 transition-transform">
                  <i className={`fa-solid ${f.icon} text-xl`}></i>
                </div>
                <h4 className="text-xl font-black font-oswald uppercase text-white mb-4 tracking-tight">{f.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium italic">"{f.desc}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The 7 Levels: Matrix de Ascensão */}
      <section className="py-40 md:py-80 px-6 bg-[#020202] relative z-10">
        <div className="max-w-[1400px] mx-auto space-y-32 md:space-y-40">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div className="space-y-4">
                 <span className="text-red-600 font-black text-xs uppercase tracking-[0.5em]">O Mapa</span>
                 <h2 className="text-8xl md:text-9xl font-oswald font-black italic uppercase leading-[0.8] tracking-tighter text-white">OS 7 NÍVEIS <br /><span className="text-red-600">DA SOBERANIA.</span></h2>
              </div>
              <p className="text-zinc-500 max-w-sm text-sm md:text-lg uppercase font-bold tracking-widest leading-relaxed">
                NÃO É UM JOGO. É UMA ESCALA DE REALIDADE. CADA NÍVEL É UMA MORTE DA SUA VERSÃO ANTERIOR PARA O NASCIMENTO DO SOBERANO.
              </p>
           </div>
           
           <div className="grid grid-cols-1 gap-px bg-zinc-900 border border-zinc-900 shadow-2xl">
              {LEVELS.map((level, i) => (
                <div key={level.id} className="group relative bg-[#020202] p-10 md:p-20 flex flex-col md:flex-row md:items-center gap-10 hover:bg-zinc-950 transition-all duration-500 border-b border-zinc-900/50">
                  <span className="text-5xl md:text-7xl font-oswald font-black text-zinc-900 group-hover:text-red-600 transition-colors duration-500">0{level.id}</span>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-3xl md:text-4xl font-black font-oswald uppercase text-white group-hover:translate-x-4 transition-transform duration-500 tracking-tighter">{level.name}</h3>
                    <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.6em]">{level.focus}</p>
                  </div>
                  <p className="md:max-w-md text-zinc-500 text-sm md:text-lg leading-relaxed italic group-hover:text-zinc-300 transition-colors">
                    {level.desc}
                  </p>
                  <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all hidden md:block">
                     <i className="fa-solid fa-chevron-right text-2xl text-red-600"></i>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Final CTA: The Pact */}
      <section className="py-40 md:py-80 px-6 relative overflow-hidden bg-red-600 z-20">
        <div className="max-w-4xl mx-auto text-center space-y-20 relative z-10">
          <h2 className="text-[12vw] md:text-9xl font-oswald font-black italic uppercase leading-[0.8] tracking-tighter text-white animate-pulse">O PREÇO É <br />A VERDADE.</h2>
          <div className="space-y-12">
            <p className="text-black text-2xl md:text-4xl font-black uppercase tracking-tight leading-none">"VOCÊ ESTÁ A UMA DECISÃO DE NUNCA MAIS SER O MESMO."</p>
            <div className="space-y-6">
              <button 
                onClick={onStart}
                className="w-full md:w-auto px-20 md:px-32 py-10 md:py-12 bg-black text-white font-black uppercase tracking-[0.8em] text-xs md:text-sm hover:scale-110 hover:shadow-[0_40px_100px_rgba(0,0,0,0.5)] transition-all duration-700 border-2 border-black"
              >
                ACEITAR O CONFRONTO
              </button>
              <p className="text-black/60 text-[10px] font-black uppercase tracking-[0.4em]">Sessões limitadas disponíveis para o nível gratuito.</p>
            </div>
          </div>
        </div>
        {/* Decorative Text Overlay */}
        <div className="absolute bottom-0 left-0 w-full opacity-10 pointer-events-none overflow-hidden whitespace-nowrap">
           <span className="text-[20rem] font-black font-oswald text-black uppercase leading-none select-none">ARBON COMMAND ARBON COMMAND</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 bg-black border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
             <div className="w-6 h-6 bg-red-600 rotate-45"></div>
             <span className="text-[12px] font-black uppercase tracking-[0.4em] font-oswald">Arbon Command</span>
          </div>
          <span className="text-[8px] font-black uppercase tracking-[0.5em] text-zinc-700 italic">© 2024 Academia Arbon • Todos os Direitos Reservados</span>
        </div>
        <div className="flex gap-8 md:gap-12 text-[9px] font-black uppercase tracking-widest text-zinc-600 flex-wrap justify-center">
           <a href="#" className="hover:text-red-500 transition-colors">Código de Ética</a>
           <a href="#" className="hover:text-red-500 transition-colors">Protocolos</a>
           <a href="#" className="hover:text-red-500 transition-colors">Comando Central</a>
           <a href="#" className="hover:text-red-500 transition-colors">Suporte</a>
        </div>
      </footer>
    </div>
  );
}

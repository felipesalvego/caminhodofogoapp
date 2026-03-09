
import React, { useState, useEffect } from 'react';
import { UserData, UserAttributes } from '../types';
import { LEVEL_DEFINITIONS } from '../App';

export default function LevelRitual({ 
  userData, 
  onComplete, 
  onCancel 
}: { 
  userData: UserData, 
  onComplete: (attrs: UserAttributes) => void, 
  onCancel: () => void 
}) {
  const [step, setStep] = useState(1);
  const [allocatedPoints, setAllocatedPoints] = useState<UserAttributes>(userData.stats.attributes);
  const [remainingPoints, setRemainingPoints] = useState(10);
  const [declaration, setDeclaration] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextLevel = LEVEL_DEFINITIONS.find(l => l.level === userData.stats.level + 1) || LEVEL_DEFINITIONS[LEVEL_DEFINITIONS.length - 1];

  const handleAllocate = (key: keyof UserAttributes, val: number) => {
    if (val > 0 && remainingPoints <= 0) return;
    if (val < 0 && allocatedPoints[key] <= userData.stats.attributes[key]) return;

    setAllocatedPoints(prev => ({ ...prev, [key]: prev[key] + val }));
    setRemainingPoints(prev => prev - val);
  };

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setStep(4);
    }, 2500);
  };

  const attributes = [
    { key: 'forca', label: 'Força', icon: 'fa-dumbbell' },
    { key: 'consciencia', label: 'Consciência', icon: 'fa-eye' },
    { key: 'energia', label: 'Energia', icon: 'fa-bolt' },
    { key: 'foco', label: 'Foco', icon: 'fa-bullseye' },
    { key: 'coragem', label: 'Coragem', icon: 'fa-shield-halved' },
    { key: 'criatividade', label: 'Criatividade', icon: 'fa-fire' },
  ];

  return (
    <div className="fixed inset-0 z-[2000] bg-black/98 flex items-center justify-center p-6 animate-in fade-in duration-700 backdrop-blur-3xl overflow-y-auto">
      <div className={`max-w-3xl w-full glass p-10 md:p-20 rounded-[80px] border-red-600/30 text-center relative overflow-hidden transition-all duration-150 ${glitch ? 'translate-x-1 skew-x-1 opacity-90' : ''}`}>
        
        {/* Tactical Background Elements */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-1.5 bg-zinc-900">
          <div className="h-full bg-red-600 transition-all duration-1000 shadow-[0_0_15px_rgba(220,38,38,0.8)]" style={{ width: `${(step/4)*100}%` }}></div>
        </div>

        {step === 1 && (
          <div className="space-y-12 animate-in slide-in-from-bottom duration-700">
            <div className="relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full animate-pulse"></div>
              <div className="w-full h-full bg-red-600 flex items-center justify-center rounded-[40px] rotate-45 relative z-10 shadow-[0_0_80px_rgba(239,68,68,0.5)]">
                <i className="fa-solid fa-fire text-white -rotate-45 text-5xl"></i>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-6xl font-black font-oswald italic uppercase text-white tracking-tighter leading-none">RITUAL DE ASCENSÃO</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="h-[1px] w-12 bg-zinc-800"></div>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.5em]">Protocolo de Evolução Alpha</p>
                <div className="h-[1px] w-12 bg-zinc-800"></div>
              </div>
              <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed font-medium">
                Você atingiu o ápice do Nível {userData.stats.level}. <br />
                Para se tornar um <span className="text-red-500 font-black uppercase tracking-widest">{nextLevel.title}</span>, você deve provar sua soberania.
              </p>
              <div className="bg-zinc-950/50 p-8 rounded-[40px] border border-zinc-900 mt-10 relative group">
                <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-3">Requisito de Nível</p>
                <p className="text-white text-xl font-black font-oswald uppercase italic tracking-tight">{nextLevel.requirement}</p>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <button 
                onClick={() => setStep(2)}
                className="px-24 py-10 bg-white text-black font-black uppercase tracking-[0.8em] text-[10px] rounded-full hover:bg-red-600 hover:text-white transition-all shadow-[0_40px_100px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95"
              >
                INICIAR PROVA
              </button>
              <button onClick={onCancel} className="text-zinc-700 text-[9px] font-black uppercase tracking-[1em] hover:text-zinc-500 transition-colors">Abortar Sequência</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-10 animate-in fade-in duration-700 text-left">
            <div className="space-y-3">
              <h3 className="text-4xl font-black font-oswald uppercase italic text-white tracking-tighter">O PACTO DA VERDADE</h3>
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">O que mudou em sua essência?</p>
            </div>
            <div className="relative">
              <textarea
                autoFocus
                value={declaration}
                onChange={(e) => setDeclaration(e.target.value)}
                placeholder="Escreva sua declaração de soberania... O que você conquistou? O que você destruiu em si mesmo?"
                className="w-full h-64 bg-zinc-950/50 border border-zinc-900 rounded-[50px] p-10 text-zinc-100 focus:outline-none focus:border-red-600 transition-all font-mono text-sm leading-relaxed shadow-inner"
              />
              <div className="absolute bottom-8 right-10 text-[10px] font-black text-zinc-800 uppercase tracking-widest">
                {declaration.length} / 20 MIN
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
               <button onClick={() => setStep(1)} className="text-zinc-600 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">Voltar</button>
               <button 
                disabled={declaration.length < 20}
                onClick={() => setStep(3)}
                className="w-full md:w-auto px-16 py-8 bg-red-600 text-white font-black uppercase tracking-[0.6em] text-[10px] rounded-full disabled:opacity-20 shadow-2xl hover:scale-105 active:scale-95 transition-all"
               >
                 SELAR COMPROMISSO
               </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-in fade-in duration-700">
            <div className="space-y-3 text-center">
              <h3 className="text-4xl font-black font-oswald uppercase italic text-white tracking-tighter">EVIDÊNCIA DE PODER</h3>
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">Upload de prova real (Vídeo/Foto/Texto)</p>
            </div>

            <div 
              className="w-full h-80 border-2 border-dashed border-zinc-900 rounded-[60px] flex flex-col items-center justify-center gap-6 hover:border-red-600 transition-all cursor-pointer bg-zinc-950/30 group relative overflow-hidden"
              onClick={() => document.getElementById('evidence-upload')?.click()}
            >
              <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {isUploading ? (
                <div className="flex flex-col items-center gap-6">
                  <div className="w-16 h-16 border-4 border-zinc-900 border-t-red-600 rounded-full animate-spin shadow-[0_0_30px_rgba(220,38,38,0.3)]"></div>
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 animate-pulse">Criptografando Prova...</p>
                </div>
              ) : (
                <>
                  <div className="w-20 h-20 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700 group-hover:text-red-600 group-hover:scale-110 transition-all">
                    <i className="fa-solid fa-cloud-arrow-up text-4xl"></i>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Clique para selecionar arquivo</p>
                    <p className="text-[8px] text-zinc-700 uppercase font-black tracking-widest">Formatos aceitos: MP4, JPG, PNG, PDF</p>
                  </div>
                  <input 
                    id="evidence-upload" 
                    type="file" 
                    className="hidden" 
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleUpload();
                      }
                    }} 
                  />
                </>
              )}
            </div>

            <div className="flex justify-center">
               <button onClick={() => setStep(2)} className="text-zinc-600 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">Retornar ao Pacto</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-12 animate-in fade-in duration-700">
            <div className="space-y-3 text-center">
              <h3 className="text-4xl font-black font-oswald uppercase italic text-white tracking-tighter">FORJAR EVOLUÇÃO</h3>
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">Distribua seus 10 pontos de Soberania.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {attributes.map((attr) => (
                <div key={attr.key} className="p-8 bg-zinc-950/50 border border-zinc-900 rounded-[40px] flex items-center justify-between group hover:border-zinc-700 transition-all">
                  <div className="flex items-center gap-6">
                     <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 group-hover:text-red-500 transition-all">
                        <i className={`fa-solid ${attr.icon}`}></i>
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">{attr.label}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <button onClick={() => handleAllocate(attr.key as keyof UserAttributes, -1)} className="w-10 h-10 rounded-2xl border border-zinc-800 flex items-center justify-center text-zinc-600 hover:text-white hover:bg-zinc-800 transition-all">-</button>
                    <span className="text-2xl font-black font-oswald text-white w-10 text-center">{allocatedPoints[attr.key as keyof UserAttributes]}</span>
                    <button onClick={() => handleAllocate(attr.key as keyof UserAttributes, 1)} className="w-10 h-10 rounded-2xl border border-zinc-800 flex items-center justify-center text-zinc-600 hover:text-white hover:bg-zinc-800 transition-all">+</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-10 pt-10 border-t border-zinc-900">
              <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] text-red-500 font-black uppercase tracking-[1em]">Pontos de Soberania</p>
                <div className="flex gap-2">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full border border-red-600/30 transition-all ${i < (10 - remainingPoints) ? 'bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'bg-transparent'}`}></div>
                  ))}
                </div>
              </div>
              <button 
                disabled={remainingPoints > 0}
                onClick={() => onComplete(allocatedPoints)}
                className="w-full py-10 bg-white text-black font-black uppercase tracking-[1em] text-[10px] rounded-full hover:bg-red-600 hover:text-white transition-all disabled:opacity-10 shadow-[0_40px_100px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95"
              >
                ASCENDER AGORA
              </button>
            </div>
          </div>
        )}

        {/* Encryption Label */}
        <div className="mt-12 pt-8 border-t border-zinc-900/50 w-full text-center">
           <p className="text-[8px] text-zinc-800 font-black uppercase tracking-[1.5em]">Protocolo de Ascensão Criptografado</p>
        </div>
      </div>
    </div>
  );
}

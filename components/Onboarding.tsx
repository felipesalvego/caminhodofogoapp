
import React, { useState, useEffect } from 'react';
import { UserData } from '../types';

export default function Onboarding({ onComplete }: { onComplete: (data: Partial<UserData>) => void }) {
  const [step, setStep] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bodyType: 'mesomorfo',
    limitations: '',
    target: '',
    dorPrincipal: '',
    custoDaInercia: '',
    paraísoPessoal: '',
    sombra: '',
    sabotagePatterns: '',
    truthCheck: false
  });

  const quizSteps = [
    {
      id: "name",
      title: "IDENTIDADE",
      question: "Como você será chamado na Academia?",
      type: "text",
      placeholder: "Seu nome ou arquétipo...",
      icon: "fa-fingerprint",
      description: "Precisamos registrar sua presença no sistema central."
    },
    {
      id: "bodyType",
      title: "BIOLOGIA",
      question: "Qual o seu Biotipo predominante?",
      type: "select",
      options: [
        { value: "ectomorfo", label: "ECTOMORFO", sub: "Dificuldade em ganhar peso/massa" },
        { value: "mesomorfo", label: "MESOMORFO", sub: "Facilidade atlética e força natural" },
        { value: "endomorfo", label: "ENDOMORFO", sub: "Metabolismo lento e reserva fácil" }
      ],
      icon: "fa-dna",
      description: "Isso define a intensidade da sua forja inicial."
    },
    {
      id: "dorPrincipal",
      title: "DIAGNÓSTICO",
      question: "Qual o seu maior 'calcanhar de aquiles' hoje?",
      type: "choice",
      options: [
        { value: "disciplina", label: "Falta de Disciplina", sub: "Começo e nunca termino nada" },
        { value: "corpo", label: "Vergonha do Corpo", sub: "Me sinto fraco e sem vigor" },
        { value: "vicio", label: "Vício em Dopamina", sub: "Escravo de telas e prazer barato" },
        { value: "direcao", label: "Falta de Direção", sub: "Trabalho muito mas sem propósito" }
      ],
      icon: "fa-fire-pulse",
      description: "Identificar o dreno de energia é o primeiro passo da cura."
    },
    {
      id: "custoDaInercia",
      title: "REALIDADE",
      question: "Se você continuar como está, onde estará em 1 ano?",
      type: "choice",
      options: [
        { value: "igual", label: "No mesmo lugar", sub: "Mais frustrado e mais velho" },
        { value: "pior", label: "Em colapso", sub: "Saúde e mente destruídas" },
        { value: "arrependido", label: "Em agonia", sub: "Vendo outros vencerem enquanto assisto" }
      ],
      icon: "fa-skull",
      description: "Encare o monstro que você está alimentando."
    },
    {
      id: "paraísoPessoal",
      title: "VISÃO",
      question: "Qual o seu Paraíso Pessoal (Visão de Longo Prazo)?",
      type: "text",
      placeholder: "Descreva sua vida ideal...",
      icon: "fa-mountain-sun",
      description: "Sem visão, o povo perece. Onde você quer chegar?"
    },
    {
      id: "sombra",
      title: "SOMBRA",
      question: "Qual o seu maior vício ou padrão de fuga hoje?",
      type: "text",
      placeholder: "Ex: Pornografia, Procrastinação, Álcool...",
      icon: "fa-ghost",
      description: "Identificar a sombra é o primeiro passo para dominá-la."
    },
    {
      id: "target",
      title: "ALVO",
      question: "Qual o seu maior alvo nos próximos 90 dias?",
      type: "text",
      placeholder: "Ex: 10kg a menos, faturar R$ 20k, handstand...",
      icon: "fa-bullseye",
      description: "Defina o ponto de impacto da sua nova força."
    },
    {
      id: "truthCheck",
      title: "O PACTO",
      question: "Você aceita o confronto direto do Mentor Arbon?",
      type: "pacto",
      icon: "fa-handshake-simple",
      description: "Não há espaço para vitimismo neste terminal."
    }
  ];

  const current = quizSteps[step];

  const handleNext = () => {
    setIsScanning(true);
    setTimeout(() => {
      if (step < quizSteps.length - 1) {
        setStep(step + 1);
        setIsScanning(false);
      } else {
        const { name, target, sabotagePatterns, ...profileData } = formData;
        onComplete({
          name,
          target,
          sabotagePatterns,
          profile: profileData as any
        });
      }
    }, 800);
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (current.type === 'select' || current.type === 'choice') {
      handleNext();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020202] relative overflow-hidden font-inter">
      {/* Background FX */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/5 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>
      
      <div className="max-w-xl w-full relative z-10">
        <div className="glass p-10 md:p-16 rounded-[60px] border-zinc-800 shadow-2xl relative overflow-hidden">
          
          {/* Scanning Overlay */}
          {isScanning && (
            <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-300">
               <div className="w-16 h-16 border-4 border-zinc-800 border-t-red-600 rounded-full animate-spin mb-6"></div>
               <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.5em]">Processando Dados...</p>
            </div>
          )}

          <div className="flex flex-col items-center text-center space-y-10">
            {/* Header */}
            <div className="flex flex-col items-center gap-2">
               <div className="w-14 h-14 rounded-2xl fire-gradient flex items-center justify-center text-white shadow-lg shadow-red-500/20">
                  <i className={`fa-solid ${current.icon} text-xl`}></i>
               </div>
               <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.4em] mt-4">{current.title}</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 leading-tight font-oswald uppercase italic tracking-tighter">
                {current.question}
              </h1>
              <p className="text-zinc-500 text-xs italic max-w-xs mx-auto">{current.description}</p>
            </div>

            {/* Input Types */}
            <div className="w-full space-y-6">
              {current.type === 'text' && (
                <div className="space-y-8">
                  <input
                    autoFocus
                    type="text"
                    value={formData[current.id as keyof typeof formData] as string}
                    onChange={(e) => updateField(current.id, e.target.value)}
                    placeholder={current.placeholder}
                    className="w-full bg-transparent border-b-2 border-zinc-800 p-6 text-zinc-100 focus:outline-none focus:border-red-600 transition-all text-center text-2xl placeholder:text-zinc-900 font-oswald uppercase"
                  />
                  <button onClick={handleNext} disabled={!formData[current.id as keyof typeof formData]} className="w-full bg-white text-black py-5 rounded-2xl font-bold uppercase tracking-[0.5em] text-[10px] hover:bg-red-600 hover:text-white transition-all disabled:opacity-10">
                    Continuar Extração
                  </button>
                </div>
              )}

              {(current.type === 'select' || current.type === 'choice') && (
                <div className="grid grid-cols-1 gap-3">
                  {current.options?.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateField(current.id, opt.value)}
                      className={`p-6 text-left border rounded-3xl transition-all group ${
                        formData[current.id as keyof typeof formData] === opt.value
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-zinc-950/50 border-zinc-900 text-zinc-500 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-bold uppercase font-oswald tracking-widest">{opt.label}</p>
                          <p className={`text-[10px] mt-1 italic ${formData[current.id as keyof typeof formData] === opt.value ? 'text-red-100' : 'text-zinc-600'}`}>{opt.sub}</p>
                        </div>
                        <i className={`fa-solid fa-chevron-right text-[10px] opacity-0 group-hover:opacity-100 transition-all`}></i>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {current.type === 'pacto' && (
                <div className="space-y-10">
                  <div 
                    onClick={() => updateField('truthCheck', !formData.truthCheck)}
                    className={`p-10 border-2 border-dashed rounded-[40px] cursor-pointer transition-all flex flex-col items-center gap-6 group ${formData.truthCheck ? 'border-red-600 bg-red-600/5 shadow-[0_0_40px_rgba(239,68,68,0.1)]' : 'border-zinc-800 hover:border-zinc-700'}`}
                  >
                    <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${formData.truthCheck ? 'bg-red-600 border-red-600 text-white' : 'border-zinc-800 text-zinc-800 group-hover:border-red-600'}`}>
                      {formData.truthCheck ? <i className="fa-solid fa-check"></i> : <i className="fa-solid fa-hand-holding-heart"></i>}
                    </div>
                    <p className={`text-center font-bold uppercase tracking-widest text-[11px] leading-relaxed max-w-[240px] ${formData.truthCheck ? 'text-zinc-100' : 'text-zinc-600'}`}>
                      EU ACEITO O CONFRONTO, ABRO MÃO DO VITIMISMO E SUBMETO-ME À DISCIPLINA DO COMANDO ARBON.
                    </p>
                  </div>
                  <button 
                    onClick={handleNext} 
                    disabled={!formData.truthCheck}
                    className="w-full bg-white text-black py-6 rounded-2xl font-bold uppercase tracking-[0.5em] text-[10px] hover:bg-red-600 hover:text-white transition-all disabled:opacity-10 shadow-2xl shadow-white/5"
                  >
                    ENTRAR NA FORJA
                  </button>
                </div>
              )}
            </div>

            {/* Progress */}
            <div className="flex flex-col gap-4 w-full">
              <div className="flex gap-2 w-full justify-center">
                {quizSteps.map((_, i) => (
                  <div key={i} className={`h-1 transition-all duration-700 rounded-full ${i <= step ? 'bg-red-600 flex-1' : 'bg-zinc-900 w-4'}`}></div>
                ))}
              </div>
              <p className="text-[8px] text-zinc-700 uppercase tracking-widest font-bold">
                Segurança: Criptografia de Ponta a Ponta Ativa
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


import React, { useState, useRef, useEffect } from 'react';
import { UserData, ChatMessage, StrategyArtifact } from '../types';
import { getArbonResponse } from '../services/geminiService';

export default function ArbonAI({ 
  userData, 
  isCrisisDefault = false,
  onArtifactGenerated 
}: { 
  userData: UserData, 
  isCrisisDefault?: boolean,
  onArtifactGenerated?: (artifact: StrategyArtifact) => void
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState(isCrisisDefault ? "ESTOU EM CRISE. ME AJUDE A NÃO DESISTIR." : '');
  const [isTyping, setIsTyping] = useState(false);
  const [isCrisis, setIsCrisis] = useState(isCrisisDefault);
  const [syncRate, setSyncRate] = useState(98.4);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSyncRate(prev => {
        const delta = (Math.random() - 0.5) * 0.2;
        return Math.max(95, Math.min(99.9, prev + delta));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const playAudio = async (base64Audio: string) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      
      const decode = (base64: string) => {
        const binaryString = atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes;
      };

      const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number) => {
        const dataInt16 = new Int16Array(data.buffer);
        const frameCount = dataInt16.length / numChannels;
        const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
        for (let channel = 0; channel < numChannels; channel++) {
          const channelData = buffer.getChannelData(channel);
          for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
          }
        }
        return buffer;
      };

      const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
    } catch (e) {
      console.error("Audio playback error", e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentInput = input.trim();
    if (!currentInput || isTyping) return;

    const userMsg: ChatMessage = { role: 'user', text: currentInput, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const { text, audio, toolCalls } = await getArbonResponse(currentInput, messages, userData, isCrisis);
    
    let modelText = text;
    if (toolCalls && toolCalls.length > 0) {
      toolCalls.forEach(call => {
        if (call.name === 'forjar_artefato_estrategico') {
          const artifact: StrategyArtifact = {
            id: Math.random().toString(36).substr(2, 9),
            type: call.args.type,
            title: call.args.title,
            content: call.args.content,
            timestamp: new Date().toISOString()
          };
          onArtifactGenerated?.(artifact);
          modelText = `[SISTEMA]: ${artifact.type.toUpperCase()} "${artifact.title}" FORJADO E ADICIONADO AO ARSENAL.\n\n` + (text !== "Forjando arquitetura tática..." ? text : "");
        }
      });
    }

    const arbonMsg: ChatMessage = { role: 'model', text: modelText, timestamp: new Date(), audioData: audio };
    setMessages(prev => [...prev, arbonMsg]);
    setIsTyping(false);
    
    if (audio) {
      playAudio(audio);
    }
    if (isCrisis) setIsCrisis(false);
  };

  return (
    <div className={`h-[calc(100vh-200px)] lg:h-[calc(100vh-120px)] flex flex-col glass rounded-[60px] border-zinc-900 overflow-hidden animate-in zoom-in duration-500 relative ${isCrisisDefault ? 'ring-4 ring-red-600 shadow-[0_0_100px_rgba(220,38,38,0.5)]' : ''}`}>
      
      {/* Tactical Status Bar */}
      <div className="bg-zinc-950/80 border-b border-zinc-900 px-10 py-3 flex items-center justify-between text-[8px] font-black uppercase tracking-[0.4em] text-zinc-600">
         <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><div className="w-1 h-1 bg-red-600 rounded-full animate-pulse"></div> Link: Seguro</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 bg-emerald-500 rounded-full"></div> Sincronia: {syncRate.toFixed(1)}%</span>
         </div>
         <div className="flex items-center gap-6">
            <span>Criptografia: AES-512</span>
            <span>Comandante: {userData.name}</span>
         </div>
      </div>

      {/* Header */}
      <div className={`p-10 border-b border-zinc-900 flex items-center justify-between ${isCrisisDefault ? 'bg-red-950/40' : 'bg-zinc-950/50'}`}>
        <div className="flex items-center gap-8">
          <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-4xl transition-all duration-500 ${isCrisisDefault ? 'bg-red-600 rotate-3' : 'fire-gradient -rotate-3'}`}>
            <i className={`fa-solid ${isCrisisDefault ? 'fa-skull-crossbones' : 'fa-robot'} text-white text-3xl`}></i>
          </div>
          <div>
            <h3 className="font-black text-zinc-100 uppercase tracking-tighter font-oswald text-3xl italic">Comando Arbon</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className={`w-2 h-2 rounded-full animate-pulse ${isCrisisDefault ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]'}`}></span>
              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">
                {isCrisisDefault ? 'PROTOCOLO DE CRISE ATIVO' : 'INTERFACE DE SOBERANIA'}
              </span>
            </div>
          </div>
        </div>
        <div className="hidden md:flex flex-col items-end gap-1">
          <div className="px-4 py-1 bg-zinc-900 rounded-lg border border-zinc-800">
            <p className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Setor Operacional</p>
            <p className={`text-[10px] font-black uppercase italic ${isCrisisDefault ? 'text-red-500' : 'text-zinc-400'}`}>
              {isCrisisDefault ? 'Célula de Extração' : 'Núcleo Estratégico'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10 bg-zinc-950/10 no-scrollbar relative">
        {messages.length === 0 && !isCrisisDefault && (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-10 opacity-10">
            <i className="fa-solid fa-eye text-9xl text-zinc-900"></i>
            <div className="space-y-4">
              <p className="text-zinc-500 font-black italic text-2xl leading-tight uppercase font-oswald tracking-tighter">"A verdade é a única ferramenta que não cega."</p>
              <div className="h-1 w-20 bg-zinc-900 mx-auto"></div>
              <p className="text-[10px] text-zinc-700 uppercase tracking-[0.6em] font-black">Link de Comando Aguardando Entrada</p>
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-8 rounded-[45px] relative group transition-all duration-500 ${
              msg.role === 'user' 
                ? 'bg-zinc-900 text-zinc-100 rounded-tr-none border border-zinc-800 hover:border-zinc-700' 
                : 'bg-red-600/5 border border-red-600/20 text-zinc-100 rounded-tl-none hover:bg-red-600/10'
            }`}>
              <div className="absolute -top-3 px-3 py-1 bg-zinc-950 border border-zinc-900 rounded-full text-[8px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-red-500 transition-colors">
                 {msg.role === 'user' ? 'Comandante' : 'Arbon AI'}
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium tracking-tight">{msg.text}</p>
              <div className="flex items-center justify-between mt-6 opacity-20 group-hover:opacity-100 transition-opacity">
                <span className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                {msg.audioData && (
                  <button 
                    onClick={() => playAudio(msg.audioData!)}
                    className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-red-600 transition-all shadow-2xl group/audio"
                  >
                    <i className="fa-solid fa-volume-high text-xs text-white group-hover/audio:scale-110 transition-transform"></i>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-zinc-900/50 p-8 rounded-[40px] rounded-tl-none flex gap-3 border border-zinc-900">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-10 bg-zinc-950 border-t border-zinc-900 shadow-4xl">
        <div className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isCrisisDefault ? "EXPLIQUE POR QUE ESTÁ FALHANDO..." : "ORDENE UM PLANO OU TREINO..."}
            className="w-full bg-zinc-900 border-2 border-zinc-900 rounded-[35px] py-8 pl-10 pr-24 text-white focus:outline-none focus:border-red-600 transition-all placeholder:text-zinc-700 font-black text-sm tracking-tight uppercase italic"
          />
          <button
            type="submit"
            disabled={isTyping}
            className={`absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-3xl flex items-center justify-center text-white disabled:opacity-20 transition-all hover:scale-110 active:scale-95 shadow-2xl ${isCrisisDefault ? 'bg-red-600' : 'fire-gradient'}`}
          >
            <i className="fa-solid fa-bolt-lightning text-xl"></i>
          </button>
        </div>
      </form>
    </div>
  );
}

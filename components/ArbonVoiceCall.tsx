
import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Type, Blob } from '@google/genai';
import { UserData } from '../types';

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) { binary += String.fromCharCode(bytes[i]); }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) { bytes[i] = binaryString.charCodeAt(i); }
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) { channelData[i] = dataInt16[i * numChannels + channel] / 32768.0; }
  }
  return buffer;
}

export default function ArbonVoiceCall({ userData, onClose, onAction }: { 
  userData: UserData, 
  onClose: () => void, 
  onAction: (action: any) => void 
}) {
  const [status, setStatus] = useState<'connecting' | 'active' | 'error'>('connecting');
  const [visualizer, setVisualizer] = useState(Array(24).fill(4));
  const [isMinimized, setIsMinimized] = useState(false);
  const [newArtifactNotify, setNewArtifactNotify] = useState<string | null>(null);
  const [signalStrength, setSignalStrength] = useState(94);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSignalStrength(prev => Math.max(88, Math.min(99, prev + (Math.random() - 0.5) * 2)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const initCall = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const AudioCtx = (window.AudioContext || (window as any).webkitAudioContext);
        audioContextRef.current = new AudioCtx({ sampleRate: 16000 });
        outputAudioContextRef.current = new AudioCtx({ sampleRate: 24000 });
        
        if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();
        if (outputAudioContextRef.current.state === 'suspended') await outputAudioContextRef.current.resume();

        streamRef.current = await navigator.mediaDevices.getUserMedia({ 
          audio: { 
            echoCancellation: true, 
            noiseSuppression: true, 
            autoGainControl: true 
          } 
        });
        
        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-12-2025',
          callbacks: {
            onopen: () => {
              setStatus('active');
              const source = audioContextRef.current!.createMediaStreamSource(streamRef.current!);
              scriptProcessorRef.current = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
              
              scriptProcessorRef.current.onaudioprocess = (e) => {
                const inputData = e.inputBuffer.getChannelData(0);
                const avg = inputData.reduce((a, b) => a + Math.abs(b), 0) / inputData.length;
                setVisualizer(prev => prev.map(() => Math.max(4, Math.min(60, avg * 600 + Math.random() * 5))));
                
                const int16 = new Int16Array(inputData.length);
                for (let i = 0; i < inputData.length; i++) { int16[i] = inputData[i] * 32768; }
                const pcmBlob: Blob = { 
                  data: encode(new Uint8Array(int16.buffer)), 
                  mimeType: 'audio/pcm;rate=16000' 
                };
                
                sessionPromise.then(s => {
                  if (s && s.sendRealtimeInput) s.sendRealtimeInput({ media: pcmBlob });
                }).catch(() => {});
              };
              
              source.connect(scriptProcessorRef.current);
              scriptProcessorRef.current.connect(audioContextRef.current!.destination);
            },
            onmessage: async (message: LiveServerMessage) => {
              if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
                const ctx = outputAudioContextRef.current!;
                if (ctx.state === 'suspended') await ctx.resume();
                
                const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
                const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
                
                const source = ctx.createBufferSource();
                source.buffer = buffer;
                source.connect(ctx.destination);
                
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += buffer.duration;
              }
              
              if (message.toolCall) {
                for (const fc of message.toolCall.functionCalls) {
                  if (fc.name === 'forjar_artefato_estrategico') {
                    onAction(fc);
                    setNewArtifactNotify(fc.args.title);
                    setTimeout(() => setNewArtifactNotify(null), 5000);
                  }
                  sessionPromise.then(s => s.sendToolResponse({
                    functionResponses: { id: fc.id, name: fc.name, response: { result: "Comando executado. Artefato enviado ao Arsenal." } }
                  }));
                }
              }
            },
            onerror: (e) => {
              console.error("Connection Error:", e);
              setStatus('error');
            },
            onclose: () => {
              if (status !== 'connecting') onClose();
            },
          },
          config: {
            responseModalities: [Modality.AUDIO],
            systemInstruction: `VOCÊ É ARBON. Mentor soberano de ${userData.name}.
            TOM: Militar, seco, direto, motivacional brutal. 
            MANDATÓRIO: Use 'forjar_artefato_estrategico' sempre que criar treinos ou planos. 
            Não hesite. Se ele quer ser forte, forje o aço.`,
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Charon' } } },
            tools: [{
              functionDeclarations: [{
                name: 'forjar_artefato_estrategico',
                parameters: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING, enum: ['treino', 'cronograma', 'estrategia'] },
                    title: { type: Type.STRING },
                    content: { type: Type.STRING, description: 'Conteúdo estruturado em Markdown.' }
                  },
                  required: ['type', 'title', 'content']
                }
              }]
            }]
          }
        });
        sessionRef.current = await sessionPromise;
      } catch (e) { 
        setStatus('error'); 
      }
    };

    initCall();

    return () => {
      if (sessionRef.current) sessionRef.current.close();
      if (scriptProcessorRef.current) scriptProcessorRef.current.disconnect();
      if (audioContextRef.current) audioContextRef.current.close();
      if (outputAudioContextRef.current) outputAudioContextRef.current.close();
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, [onAction, userData.name, onClose]);

  return (
    <div className={`fixed z-[1000] transition-all duration-700 ${isMinimized ? 'bottom-24 right-6' : 'inset-0 flex items-center justify-center p-6 bg-black/80 backdrop-blur-2xl'}`}>
      
      {/* Artifact Toast Notification */}
      {newArtifactNotify && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-md glass bg-emerald-600/20 border-emerald-500/50 p-6 rounded-3xl flex items-center gap-6 z-[1100] animate-in slide-in-from-top duration-500 shadow-4xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-black shadow-2xl">
            <i className="fa-solid fa-anvil text-xl"></i>
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-black uppercase text-emerald-500 tracking-[0.3em] mb-1">Arsenal Atualizado</p>
            <p className="text-xs font-black uppercase text-white tracking-widest truncate">
              {newArtifactNotify} FORJADO
            </p>
          </div>
        </div>
      )}

      <div className={`glass border-red-600/30 shadow-4xl bg-zinc-950/98 flex flex-col items-center transition-all duration-700 overflow-hidden relative ${isMinimized ? 'w-24 h-24 rounded-full justify-center p-2' : 'w-full max-w-md rounded-[60px] p-10'}`}>
        
        {isMinimized ? (
          <button onClick={() => setIsMinimized(false)} className="w-full h-full flex items-center justify-center text-red-600 relative group">
            <div className="absolute inset-0 rounded-full border-2 border-red-600/20 animate-ping"></div>
            <i className="fa-solid fa-microphone-lines text-3xl group-hover:scale-110 transition-transform"></i>
          </button>
        ) : (
          <>
            {/* Tactical Status Bar */}
            <div className="w-full flex justify-between items-center mb-12 px-2">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                <span className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.5em]">Link Alpha-01</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Sinal: {signalStrength.toFixed(0)}%</span>
                <button onClick={() => setIsMinimized(true)} className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
                  <i className="fa-solid fa-compress text-sm"></i>
                </button>
              </div>
            </div>

            <div className="relative w-64 h-64 flex items-center justify-center mb-12">
              <div className={`absolute inset-0 rounded-full border-2 border-red-600/10 ${status === 'active' ? 'animate-ping' : ''}`}></div>
              <div className={`absolute inset-[-20px] rounded-full border border-red-600/5 ${status === 'active' ? 'animate-pulse' : ''}`}></div>
              
              <div className="w-40 h-40 bg-red-600 rounded-full flex items-center justify-center text-white text-6xl shadow-[0_0_100px_rgba(239,68,68,0.5)] relative z-10 rotate-3 transition-transform duration-500 hover:rotate-0">
                <i className="fa-solid fa-brain"></i>
              </div>
              
              {/* Voice Visualizer Rings */}
              <div className="absolute inset-[-40px] flex items-center justify-center gap-1.5 px-4">
                {visualizer.map((h, i) => (
                  <div key={i} className="w-1 bg-red-600/30 rounded-full transition-all duration-75" style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>

            <div className="text-center mb-12 space-y-3">
              <h2 className="text-4xl font-black font-oswald italic uppercase text-white tracking-tighter">
                {status === 'active' ? 'ARBON ESCUTA' : 'SINCRO-NEURAL...'}
              </h2>
              <div className="flex items-center justify-center gap-3">
                <div className="h-[1px] w-8 bg-zinc-900"></div>
                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.6em]">Fale sua intenção agora</p>
                <div className="h-[1px] w-8 bg-zinc-900"></div>
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-6">
              <button onClick={onClose} className="h-24 bg-zinc-900 border border-zinc-800 rounded-[30px] flex flex-col items-center justify-center gap-3 text-zinc-600 hover:text-red-500 hover:border-red-600/30 transition-all group">
                <i className="fa-solid fa-phone-slash text-xl group-hover:scale-110 transition-transform"></i>
                <span className="text-[9px] font-black uppercase tracking-widest">Encerrar Link</span>
              </button>
              <button onClick={() => setIsMinimized(true)} className="h-24 bg-white text-black rounded-[30px] flex flex-col items-center justify-center gap-3 font-black transition-all hover:bg-red-600 hover:text-white shadow-2xl group">
                <i className="fa-solid fa-layer-group text-xl group-hover:scale-110 transition-transform"></i>
                <span className="text-[9px] font-black uppercase tracking-widest">Minimizar</span>
              </button>
            </div>

            {/* Encryption Label */}
            <div className="mt-10 pt-6 border-t border-zinc-900 w-full text-center">
               <p className="text-[8px] text-zinc-800 font-black uppercase tracking-[1em]">Criptografia Neural Ativa</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


import React from 'react';
import { UserData } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function ProgressReport({ userData }: { userData: UserData }) {
  const data = userData.stats.history;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h2 className="text-3xl font-bold text-zinc-100">DIAGNÓSTICO DE EVOLUÇÃO</h2>
        <p className="text-zinc-500 mt-1">A percepção de progresso é o combustível da motivação sustentável.</p>
      </header>

      {/* Chart Section */}
      <div className="glass p-8 rounded-3xl border-zinc-800">
        <h3 className="text-sm text-zinc-400 uppercase font-oswald tracking-widest mb-8">Flutuação de Energia Vital</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="date" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                itemStyle={{ color: '#ef4444', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="energy" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorEnergy)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl border-zinc-800 bg-zinc-950/40">
          <p className="text-[10px] text-zinc-500 uppercase font-oswald mb-2">Maior Vitória</p>
          <p className="text-sm text-emerald-500 font-bold">Consistência no Pillar "Corpo"</p>
          <p className="text-xs text-zinc-500 mt-2">Você completou 100% dos treinos na última semana.</p>
        </div>
        <div className="glass p-6 rounded-2xl border-zinc-800 bg-zinc-950/40">
          <p className="text-[10px] text-zinc-500 uppercase font-oswald mb-2">Maior Sabotador</p>
          <p className="text-sm text-red-500 font-bold">Distração Digital (Mente)</p>
          <p className="text-xs text-zinc-500 mt-2">Queda de 15% na disciplina mental após às 21h.</p>
        </div>
        <div className="glass p-6 rounded-2xl border-zinc-800 bg-zinc-950/40">
          <p className="text-[10px] text-zinc-500 uppercase font-oswald mb-2">Tendência Próxima Semana</p>
          <p className="text-sm text-zinc-100 font-bold">Expansão de Frequência</p>
          <p className="text-xs text-zinc-500 mt-2">Se mantiver o ritmo, seu nível de integridade subirá +12 pontos.</p>
        </div>
      </div>

      {/* Narrative Diagnostics */}
      <div className="glass p-8 rounded-3xl border-zinc-800 bg-red-500/5">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-4">
            <h4 className="text-lg font-bold text-zinc-100">RESUMO ESTRATÉGICO</h4>
            <div className="space-y-4 text-zinc-400 text-sm leading-relaxed">
              <p>
                Seu crescimento não é linear, mas sim fruto de fricção constante. Observamos que sua energia vital atinge o pico nas segundas e terças, mas começa a drenar na quinta-feira. Este é um padrão clássico de <strong>esgotamento por empolgação inicial</strong>.
              </p>
              <p>
                Para a próxima fase, seu foco não deve ser a intensidade, mas sim o <strong>suporte emocional da estrutura</strong>. Sua mente tenta te convencer que você merece um descanso que você ainda não conquistou.
              </p>
            </div>
          </div>
          <div className="md:w-64 space-y-6">
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
              <p className="text-[10px] text-zinc-500 uppercase font-oswald mb-1">Status de Combate</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-500">FORJA ATIVA</span>
                <i className="fa-solid fa-hammer text-zinc-700"></i>
              </div>
            </div>
            <button className="w-full py-4 border border-zinc-800 rounded-xl text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-200 transition-colors">
              Exportar Registro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


import React from 'react';
import { UserData } from '../types';

export default function Settings({ userData, onUpdate }: { userData: UserData, onUpdate: (data: Partial<UserData>) => void }) {
  const [formData, setFormData] = React.useState({
    name: userData.name || '',
    target: userData.target || '',
    bodyType: userData.profile.bodyType || 'mesomorfo',
    goal: userData.profile.goal || '',
    dorPrincipal: userData.profile.dorPrincipal || '',
    paraísoPessoal: userData.profile.paraísoPessoal || '',
    custoDaInercia: userData.profile.custoDaInercia || '',
  });

  const [saved, setSaved] = React.useState(false);

  const handleSave = () => {
    onUpdate({
      name: formData.name,
      target: formData.target,
      profile: {
        ...userData.profile,
        bodyType: formData.bodyType,
        goal: formData.goal,
        dorPrincipal: formData.dorPrincipal,
        paraísoPessoal: formData.paraísoPessoal,
        custoDaInercia: formData.custoDaInercia,
      }
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-24 max-w-5xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></div>
            <h2 className="text-6xl font-black font-oswald italic uppercase text-white tracking-tighter leading-none">Terminal de Ajustes</h2>
          </div>
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.5em]">Calibração de Identidade e Biometria Alpha</p>
        </div>
        {saved && (
          <div className="bg-emerald-500/10 border border-emerald-500/50 text-emerald-500 px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            Sincronia Estabelecida
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="glass p-10 rounded-[60px] border-zinc-900 bg-zinc-950/40 space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
               <i className="fa-solid fa-user-gear text-9xl"></i>
            </div>
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                <i className="fa-solid fa-id-card"></i>
              </div>
              <h3 className="text-xl font-black font-oswald uppercase italic text-white tracking-tight">Perfil de Combate</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em] ml-4">Codinome Público</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-zinc-950/80 border border-zinc-900 p-6 rounded-3xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm shadow-inner"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em] ml-4">Biotipo Base</label>
                <select 
                  value={formData.bodyType}
                  onChange={(e) => setFormData({...formData, bodyType: e.target.value})}
                  className="w-full bg-zinc-950/80 border border-zinc-900 p-6 rounded-3xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm appearance-none cursor-pointer"
                >
                  <option value="ectomorfo">ECTOMORFO</option>
                  <option value="mesomorfo">MESOMORFO</option>
                  <option value="endomorfo">ENDOMORFO</option>
                </select>
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em] ml-4">O Alvo Principal (90 Dias)</label>
                <input 
                  type="text" 
                  value={formData.target}
                  onChange={(e) => setFormData({...formData, target: e.target.value})}
                  className="w-full bg-zinc-950/80 border border-zinc-900 p-6 rounded-3xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm shadow-inner"
                />
              </div>
            </div>
          </section>

          <section className="glass p-10 rounded-[60px] border-zinc-900 bg-zinc-950/40 space-y-10 relative overflow-hidden">
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                <i className="fa-solid fa-brain"></i>
              </div>
              <h3 className="text-xl font-black font-oswald uppercase italic text-white tracking-tight">Matriz de Propósito</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em] ml-4">Paraíso Pessoal</label>
                <textarea 
                  value={formData.paraísoPessoal}
                  onChange={(e) => setFormData({...formData, paraísoPessoal: e.target.value})}
                  placeholder="Onde você estará quando vencer?"
                  className="w-full h-32 bg-zinc-950/80 border border-zinc-900 p-6 rounded-3xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm resize-none"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em] ml-4">Custo da Inércia</label>
                <textarea 
                  value={formData.custoDaInercia}
                  onChange={(e) => setFormData({...formData, custoDaInercia: e.target.value})}
                  placeholder="O que acontece se você desistir?"
                  className="w-full h-32 bg-zinc-950/80 border border-zinc-900 p-6 rounded-3xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm resize-none"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="glass p-10 rounded-[60px] border-zinc-900 bg-zinc-950/40 space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                <i className="fa-solid fa-microchip"></i>
              </div>
              <h3 className="text-xl font-black font-oswald uppercase italic text-white tracking-tight">Sistemas</h3>
            </div>
            
            <div className="space-y-4">
               <div className="flex items-center justify-between p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800 group hover:border-zinc-700 transition-all">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-zinc-100 tracking-widest">Alta Performance</p>
                    <p className="text-[8px] text-zinc-600 uppercase font-bold tracking-widest">Animações de 60 FPS</p>
                  </div>
                  <div className="w-12 h-6 bg-red-600 rounded-full flex items-center px-1 shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                    <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                  </div>
               </div>

               <div className="flex items-center justify-between p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800 group hover:border-zinc-700 transition-all">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-zinc-100 tracking-widest">Bio-Link</p>
                    <p className="text-[8px] text-zinc-600 uppercase font-bold tracking-widest">Criptografia de Ponta</p>
                  </div>
                  <div className="w-12 h-6 bg-emerald-600 rounded-full flex items-center px-1 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                    <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                  </div>
               </div>

               <div className="p-8 bg-red-600/5 border border-red-600/20 rounded-[40px] text-center space-y-6 mt-10">
                  <div className="w-12 h-12 bg-red-600/10 rounded-2xl flex items-center justify-center text-red-600 mx-auto">
                    <i className="fa-solid fa-radiation"></i>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.3em]">Protocolo de Destruição</p>
                    <p className="text-[8px] text-zinc-700 uppercase font-bold tracking-widest">Apaga todos os registros locais</p>
                  </div>
                  <button className="w-full py-4 bg-zinc-900 text-zinc-600 text-[9px] font-black uppercase tracking-widest rounded-2xl hover:bg-red-600 hover:text-white transition-all">
                    EXECUTAR PURGA
                  </button>
               </div>
            </div>
          </section>

          <div className="glass p-10 rounded-[60px] border-zinc-900 bg-zinc-950/40 flex flex-col items-center justify-center text-center space-y-6">
             <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-zinc-700">
                <i className="fa-solid fa-shield-halved text-2xl"></i>
             </div>
             <div className="space-y-2">
                <p className="text-[10px] font-black uppercase text-white tracking-widest">Soberania v4.2.0</p>
                <p className="text-[8px] text-zinc-600 uppercase font-bold tracking-widest">Build: 2024.ALPHA.09</p>
             </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-10">
        <button 
          onClick={handleSave}
          className="group relative px-24 py-10 bg-white text-black font-black uppercase tracking-[1em] text-[10px] rounded-full hover:bg-red-600 hover:text-white transition-all shadow-[0_40px_100px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95"
        >
          SALVAR ALTERAÇÕES
        </button>
      </div>
    </div>
  );
}

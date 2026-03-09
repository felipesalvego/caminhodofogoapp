
import React, { useState } from 'react';

export default function Auth({ onAuthSuccess }: { onAuthSuccess: (email: string) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onAuthSuccess(email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020202]">
      <div className="max-w-md w-full glass p-10 md:p-16 rounded-[50px] border-zinc-800 space-y-10 animate-in fade-in zoom-in duration-700">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 fire-gradient rounded-xl flex items-center justify-center text-white mx-auto mb-6">
            <i className="fa-solid fa-key"></i>
          </div>
          <h1 className="text-3xl font-oswald font-bold uppercase italic">{isLogin ? 'Retornar ao Comando' : 'Iniciar Registro'}</h1>
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">Acesso Restrito: Nível de Segurança Alpha</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest ml-4">Codinome (Email)</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 p-5 rounded-2xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm"
              placeholder="seu@email.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest ml-4">Senha de Acesso</label>
            <input 
              required
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 p-5 rounded-2xl text-white focus:outline-none focus:border-red-600 transition-all font-mono text-sm"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-[0.4em] py-5 rounded-2xl hover:bg-red-600 hover:text-white transition-all text-xs">
            {isLogin ? 'Autenticar' : 'Registrar Identidade'}
          </button>
        </form>

        <div className="text-center pt-6 border-t border-zinc-900">
          <button onClick={() => setIsLogin(!isLogin)} className="text-[10px] text-zinc-600 hover:text-red-500 transition-colors uppercase font-bold tracking-widest">
            {isLogin ? 'Não tem registro? Criar Identidade' : 'Já registrado? Retornar'}
          </button>
        </div>
      </div>
    </div>
  );
}

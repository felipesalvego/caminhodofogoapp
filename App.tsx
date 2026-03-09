
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { UserData, Pillar, Mission, UserStats, StrategyArtifact, UserAttributes, LevelTask, Trophy, Quest } from './types';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import MissionsList from './components/MissionsList';
import ArbonAI from './components/ArbonAI';
import StrategyVault from './components/StrategyVault';
import StrategicComand from './components/StrategicComand';
import Tour from './components/Tour';
import LevelRitual from './components/LevelRitual';
import Settings from './components/Settings';
import Ritual from './components/Ritual';
import ModoCrise from './components/ModoCrise';
import Achievements from './components/Achievements';
import ArbonVoiceCall from './components/ArbonVoiceCall';

const INITIAL_ATTRIBUTES: UserAttributes = {
  forca: 10,
  consciencia: 10,
  energia: 10,
  foco: 10,
  coragem: 10,
  criatividade: 10
};

export const TROPHIES: Trophy[] = [
  { id: 't1', title: 'Primeira Brasa', description: 'Completou o registro na Academia.', rarity: 'comum', xpValue: 100, icon: 'fa-fire' },
  { id: 't2', title: 'Selo de Honra', description: 'Selou o Pacto da Verdade pela primeira vez.', rarity: 'comum', xpValue: 150, icon: 'fa-shield-halved' },
  { id: 't3', title: 'Guerreiro de Ferro', description: 'Manteve 7 dias de streak ininterruptos.', rarity: 'raro', xpValue: 500, icon: 'fa-hand-fist' },
  { id: 't4', title: 'Alquimista Sexual', description: 'Atingiu 100% de energia vital transmutada.', rarity: 'epico', xpValue: 1000, icon: 'fa-bolt-lightning' },
  { id: 't5', title: 'Luz nas Sombras', description: 'Enfrentou um Modo Crise sem recuar.', rarity: 'reliquia', xpValue: 2500, icon: 'fa-eye' },
];

export const LEVEL_DEFINITIONS = [
  { level: 1, title: 'Detentor da Brasa', goal: 'Estrutura', requirement: '30 dias de rotina sem falhar', focus: 'Disciplina básica' },
  { level: 2, title: 'Guerreiro do Fogo', goal: 'Direção', requirement: 'Parada de mão 5s + Paraíso Pessoal definido', focus: 'Direção e Metas' },
  { level: 3, title: 'Paladino do Fogo', goal: 'Domínio da Energia', requirement: '30 dias de retenção consciente', focus: 'Transmutação' },
  { level: 4, title: 'Mestre das Sombras', goal: 'Confronto', requirement: 'Identificar e enfrentar vício/fuga', focus: 'Sombra' },
  { level: 5, title: 'Mestre de Si', goal: 'Autodomínio', requirement: '60 dias de consistência + Meta relevante', focus: 'Consolidação' },
  { level: 6, title: 'Alma de Fogo', goal: 'Impacto', requirement: 'Projeto ativo + Influência positiva', focus: 'Legado' },
  { level: 7, title: 'Artista Existencial', goal: 'Alinhamento', requirement: 'Vida alinhada e autonomia total', focus: 'Maestria' },
];

export const LEVEL_TASKS: LevelTask[] = [
  { id: 'l1t1', level: 1, title: 'Batismo de Fogo', description: 'Completar todas as missões diárias uma vez.', xpValue: 200, completed: false },
  { id: 'l1t2', level: 1, title: 'Mente Blindada', description: 'Usar o ritual de respiração 3 vezes.', xpValue: 150, completed: false },
  { id: 'l1t3', level: 1, title: 'Início do Arsenal', description: 'Forjar o primeiro artefato estratégico.', xpValue: 300, completed: false },
  { id: 'l2t1', level: 2, title: 'Equilíbrio Vertical', description: 'Postar vídeo de parada de mão (5 segundos).', xpValue: 500, completed: false },
  { id: 'l2t2', level: 2, title: 'Visão do Alvo', description: 'Definir seu Paraíso Pessoal no perfil.', xpValue: 300, completed: false },
];

const INITIAL_STATS: UserStats = {
  vitalEnergy: 80,
  integrityLevel: 50,
  streak: 0,
  level: 1,
  firePoints: 0,
  phase: 'Despertar',
  archetype: 'Detentor da Brasa',
  onboarded: false,
  hasSeenTour: false,
  proofCompleted: false,
  plan: 'free',
  history: [{ date: new Date().toISOString().split('T')[0], energy: 80, points: 0 }],
  pendingLevelUp: false,
  attributePoints: 0,
  attributes: INITIAL_ATTRIBUTES,
  unlockedTrophies: [],
  completedTasks: [],
  retentionDays: 0,
  crisisCount: 0
};

const INITIAL_MISSIONS: Mission[] = [
  { id: '1', pillar: Pillar.BODY, title: 'Treino: Despertar da Força', completed: false, xpValue: 100 },
  { id: '2', pillar: Pillar.BODY, title: 'Parada de Mão (Treino 5min)', completed: false, xpValue: 50 },
  { id: '3', pillar: Pillar.MENTE, title: 'Visualização do Alvo Mestre', completed: false, xpValue: 50 },
  { id: '4', pillar: Pillar.ENERGIA, title: 'Retenção Consciente (Check)', completed: false, xpValue: 100 },
  { id: '5', pillar: Pillar.ESPIRITO, title: 'Relato: Verdade do Dia', completed: false, xpValue: 60 },
];

function MainLayout({ children, userData, onOpenVoice, isVoiceActive, onToggleVoice, handleAction }: { 
  children?: React.ReactNode, 
  userData: UserData, 
  onOpenVoice: () => void,
  isVoiceActive: boolean,
  onToggleVoice: () => void,
  handleAction: (action: any) => void
}) {
  const location = useLocation();
  const navItems = [
    { path: '/', icon: 'fa-house-user', label: 'Dashboard', id: 'nav-home' },
    { path: '/ritual', icon: 'fa-wind', label: 'Bio-Ritual', id: 'nav-ritual' },
    { path: '/missions', icon: 'fa-fire-sharp', label: 'Missões', id: 'nav-missions' },
    { path: '/vault', icon: 'fa-anvil', label: 'Arsenal', id: 'nav-vault' },
    { path: '/achievements', icon: 'fa-trophy', label: 'Glória', id: 'nav-achievements' },
    { path: '/settings', icon: 'fa-fingerprint', label: 'Perfil', id: 'nav-settings' },
  ];

  return (
    <div className="min-h-screen pb-24 lg:pb-0 lg:pl-64 bg-[#020202]">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-zinc-950 border-r border-zinc-900 flex-col p-6 z-50">
        <div className="mb-10 flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-sm transform rotate-45 flex items-center justify-center">
             <i className="fa-solid fa-fire text-white text-xs -rotate-45"></i>
          </div>
          <h1 className="text-xl font-black italic font-oswald text-white tracking-tighter">ARBON COMMAND</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              id={item.id}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path 
                  ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                  : 'text-zinc-600 hover:bg-zinc-900 hover:text-zinc-300'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-lg w-6`}></i>
              <span className="font-bold uppercase tracking-widest text-[9px]">{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="mt-auto pt-6 border-t border-zinc-900">
           <button 
             onClick={onOpenVoice}
             className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${isVoiceActive ? 'bg-red-600 text-white animate-pulse' : 'bg-zinc-900 text-zinc-400 hover:text-white'}`}
           >
              <i className="fa-solid fa-phone-volume"></i>
              <span className="text-[9px] font-black uppercase tracking-widest">{isVoiceActive ? 'LINK ATIVO' : 'CHAMAR ARBON'}</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto p-4 md:p-8 pt-6 pb-20 lg:pb-8">
        {children}
      </main>

      {/* Persistent Voice Link */}
      {isVoiceActive && (
        <ArbonVoiceCall 
          userData={userData} 
          onClose={onToggleVoice} 
          onAction={handleAction} 
        />
      )}

      {/* Navegação Mobile Otimizada (UI/UX Foda) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-20 bg-zinc-950/90 backdrop-blur-xl border-t border-white/5 px-4 flex items-center justify-between z-[200] pb-safe shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center min-w-[56px] h-full transition-all active:scale-90 ${
              location.pathname === item.path ? 'text-red-500' : 'text-zinc-600'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-xl mb-1`}></i>
            <span className="text-[7px] font-black uppercase tracking-widest">{item.label}</span>
            {location.pathname === item.path && <div className="w-1 h-1 bg-red-600 rounded-full mt-1 animate-pulse"></div>}
          </Link>
        ))}
        
        {/* Voice Hub Orb Mobile */}
        <button 
          onClick={onOpenVoice}
          className={`relative w-14 h-14 -mt-10 rounded-full flex items-center justify-center border-4 border-[#020202] shadow-2xl transition-all active:scale-110 ${isVoiceActive ? 'bg-red-600 animate-pulse text-white' : 'bg-zinc-900 text-red-500'}`}
        >
          <i className={`fa-solid ${isVoiceActive ? 'fa-phone-volume' : 'fa-brain'} text-xl`}></i>
          {!isVoiceActive && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-black animate-ping"></div>}
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<'landing' | 'auth' | 'onboarding' | 'dashboard'>('landing');
  const [showTour, setShowTour] = useState(false);
  const [showLevelRitual, setShowLevelRitual] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  
  const [userData, setUserData] = useState<UserData>(() => {
    const saved = localStorage.getItem('arbon_command_master_v5');
    if (saved) return JSON.parse(saved);
    return {
      stats: INITIAL_STATS,
      missions: INITIAL_MISSIONS,
      personalQuests: [],
      artifacts: [],
      name: '',
      target: '',
      sabotagePatterns: '',
      profile: { xp: 0 }
    };
  });

  useEffect(() => {
    if (userData.stats.onboarded) setView('dashboard');
    if (userData.stats.onboarded && !userData.stats.hasSeenTour) {
      setTimeout(() => setShowTour(true), 1500);
    }
  }, [userData.stats.onboarded]);

  useEffect(() => {
    // Streak and Reset Logic
    const today = new Date().toISOString().split('T')[0];
    const lastCheckIn = userData.stats.lastCheckIn;

    if (lastCheckIn && lastCheckIn !== today) {
      const lastDate = new Date(lastCheckIn);
      const currentDate = new Date(today);
      const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 1) {
        // Reset streak if missed more than 1 day
        setUserData(prev => ({
          ...prev,
          stats: { ...prev.stats, streak: 0, lastCheckIn: today }
        }));
      }
    }
  }, [userData.stats.lastCheckIn]);

  useEffect(() => {
    localStorage.setItem('arbon_command_master_v5', JSON.stringify(userData));
  }, [userData]);

  const handleAction = useCallback((call: any) => {
    if (call.name === 'forjar_artefato_estrategico') {
      const artifact: StrategyArtifact = {
        id: Math.random().toString(36).substr(2, 9),
        type: call.args.type,
        title: call.args.title,
        content: call.args.content,
        timestamp: new Date().toISOString(),
        isActive: true
      };
      
      setUserData(prev => {
        // Prevent near-duplicate forge triggers
        const alreadyExists = prev.artifacts.some(a => a.title === artifact.title && a.content === artifact.content);
        if (alreadyExists) return prev;
        
        const newTasks = [...prev.stats.completedTasks];
        if (!newTasks.includes('l1t3')) newTasks.push('l1t3');
        
        return { 
          ...prev, 
          artifacts: [artifact, ...prev.artifacts.map(a => ({...a, isActive: false}))],
          stats: { ...prev.stats, completedTasks: newTasks, firePoints: prev.stats.firePoints + 300 } 
        };
      });
    }
  }, []);

  const toggleMission = (id: string) => {
    setUserData(prev => {
      const mission = prev.missions.find(m => m.id === id);
      if (!mission) return prev;
      const isCompleting = !mission.completed;
      const xpChange = isCompleting ? mission.xpValue : -mission.xpValue;
      const newMissions = prev.missions.map(m => m.id === id ? { ...m, completed: isCompleting } : m);
      
      // Update last check-in on completion
      const today = new Date().toISOString().split('T')[0];
      
      return {
        ...prev,
        missions: newMissions,
        stats: {
          ...prev.stats,
          firePoints: Math.max(0, prev.stats.firePoints + xpChange),
          streak: isCompleting ? prev.stats.streak : prev.stats.streak,
          lastCheckIn: isCompleting ? today : prev.stats.lastCheckIn
        }
      };
    });
  };

  const addPersonalQuest = (quest: Partial<Quest>) => {
    const newQuest: Quest = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'personal',
      title: quest.title || 'Nova Quest',
      description: quest.description || '',
      completed: false,
      xpValue: quest.xpValue || 150,
    };
    setUserData(prev => ({
      ...prev,
      personalQuests: [...prev.personalQuests, newQuest]
    }));
  };

  const toggleQuest = (id: string) => {
    setUserData(prev => {
      const quest = prev.personalQuests.find(q => q.id === id);
      if (!quest) return prev;
      const isCompleting = !quest.completed;
      const xpChange = isCompleting ? quest.xpValue : -quest.xpValue;
      return {
        ...prev,
        personalQuests: prev.personalQuests.map(q => q.id === id ? { ...q, completed: isCompleting } : q),
        stats: {
          ...prev.stats,
          firePoints: Math.max(0, prev.stats.firePoints + xpChange)
        }
      };
    });
  };

  if (view === 'landing') return <LandingPage onStart={() => setView('auth')} />;
  if (view === 'auth') return <Auth onAuthSuccess={(email) => { setUserData(prev => ({...prev, email})); setView('onboarding'); }} />;
  if (view === 'onboarding') return <Onboarding onComplete={(d) => { setUserData(p => ({...p, ...d, stats: {...p.stats, onboarded: true}})); setView('dashboard'); }} />;

  return (
    <HashRouter>
      <MainLayout 
        userData={userData} 
        onOpenVoice={() => setIsVoiceActive(true)}
        isVoiceActive={isVoiceActive}
        onToggleVoice={() => setIsVoiceActive(false)}
        handleAction={handleAction}
      >
        <Routes>
          <Route path="/" element={<Dashboard userData={userData} onAscend={() => setShowLevelRitual(true)} onAction={handleAction} />} />
          <Route path="/achievements" element={<Achievements userData={userData} onClaimTask={() => {}} />} />
          <Route path="/missions" element={
            <MissionsList 
              userData={userData}
              missions={userData.missions} 
              onToggle={toggleMission} 
              streak={userData.stats.streak} 
              personalQuests={userData.personalQuests}
              onAddQuest={addPersonalQuest}
              onToggleQuest={toggleQuest}
            />
          } />
          <Route path="/vault" element={<StrategyVault artifacts={userData.artifacts} onDelete={(id) => setUserData(p => ({...p, artifacts: p.artifacts.filter(a => a.id !== id)}))} onActivate={(art) => setUserData(p => ({...p, artifacts: p.artifacts.map(a => a.id === art.id ? {...a, isActive: true} : {...a, isActive: false})}))} />} />
          <Route path="/ritual" element={<Ritual userData={userData} />} />
          <Route path="/settings" element={<Settings userData={userData} onUpdate={(d) => setUserData(p => ({...p, ...d}))} />} />
        </Routes>
        <ModoCrise userData={userData} onUpdate={(d) => setUserData(p => ({...p, ...d}))} />
        {showTour && <Tour onComplete={() => { setUserData(prev => ({ ...prev, stats: { ...prev.stats, hasSeenTour: true } })); setShowTour(false); }} />}
        {showLevelRitual && (
          <LevelRitual 
            userData={userData} 
            onComplete={(attrs) => { 
              setUserData(p => {
                const nextLevel = p.stats.level + 1;
                const levelDef = LEVEL_DEFINITIONS.find(l => l.level === nextLevel);
                return {
                  ...p,
                  stats: {
                    ...p.stats,
                    attributes: attrs,
                    level: nextLevel,
                    archetype: levelDef ? levelDef.title : p.stats.archetype
                  }
                };
              });
              setShowLevelRitual(false); 
            }} 
            onCancel={() => setShowLevelRitual(false)} 
          />
        )}
      </MainLayout>
    </HashRouter>
  );
}

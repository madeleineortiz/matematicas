import React from 'react';
import { Volume2, VolumeX, Sparkles, Flame, Coins, Award, Users } from 'lucide-react';
import { NavigationTab, AgeGroup, ChildAvatar } from '../types/math';
import { sound } from '../utils/sound';

import { EmployeeUser } from './EmployeeAuthPortal';

interface NavbarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  stars: number;
  coins: number;
  streak: number;
  isMuted: boolean;
  onToggleMute: () => void;
  ageGroup: AgeGroup;
  onChangeAgeGroup: (age: AgeGroup) => void;
  currentAvatar: ChildAvatar;
  onOpenAvatarModal: () => void;
  onExitToPortal?: () => void;
  currentUser?: EmployeeUser | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  stars,
  coins,
  streak,
  isMuted,
  onToggleMute,
  ageGroup,
  onChangeAgeGroup,
  currentAvatar,
  onOpenAvatarModal,
  onExitToPortal,
  currentUser,
  onLogout,
}) => {
  const navItems: { id: NavigationTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'operations', label: 'Sumas y Restas', icon: '➕' },
    { id: 'groups', label: 'Multiplicar y Repartir', icon: '🧺' },
    { id: 'daily', label: 'Reto Diario', icon: '⚡' },
    { id: 'minigames', label: 'Minijuegos', icon: '🎮' },
    { id: 'exams', label: 'Exámenes y Diplomas', icon: '🎓' },
    { id: 'rewards', label: 'Cofres y Trofeos', icon: '🏆' },
    { id: 'pedagogy', label: 'Padres y Docentes', icon: '📖' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-amber-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Avatar Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                sound.playPop();
                onSelectTab('home');
              }}
              className="group flex items-center gap-2.5 text-left focus:outline-none"
              title="Volver al Inicio"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-2xl shadow-md group-hover:scale-105 transition-transform border-2 border-amber-400">
                ⭐
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight text-amber-900 group-hover:text-amber-700 transition-colors block leading-none">
                  Peques<span className="text-amber-500">Mat</span>
                </span>
                <span className="text-xs font-semibold text-amber-700/80 tracking-wide">
                  Matemáticas Divertidas
                </span>
              </div>
            </button>

            {/* Avatar Switcher */}
            <button
              onClick={() => {
                sound.playPop();
                onOpenAvatarModal();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-semibold transition-all shadow-sm hover:scale-105"
              title="Cambiar de Avatar"
            >
              <span className="text-xl animate-float-slow">{currentAvatar.animal}</span>
              <span className="hidden sm:inline text-xs font-bold">{currentAvatar.name}</span>
            </button>
          </div>

          {/* Age Selection Toggle */}
          <div className="flex items-center bg-amber-100/80 p-1 rounded-2xl border border-amber-200 shrink-0">
            <button
              onClick={() => {
                sound.playPop();
                onChangeAgeGroup('4-6');
              }}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                ageGroup === '4-6'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-amber-800 hover:text-amber-950'
              }`}
            >
              4-6 Años
            </button>
            <button
              onClick={() => {
                sound.playPop();
                onChangeAgeGroup('7-8');
              }}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                ageGroup === '7-8'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-amber-800 hover:text-amber-950'
              }`}
            >
              7-8 Años
            </button>
          </div>

          {/* Player Progress Counters & Sound Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Stars Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 shadow-sm" title="Tus Estrellitas">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400 animate-pulse-subtle" />
              <span className="font-extrabold text-sm text-amber-950 tabular-nums">{stars}</span>
            </div>

            {/* Coins Counter */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-2xl bg-yellow-50 border border-yellow-300 text-yellow-900 shadow-sm" title="Monedas de Oro">
              <Coins className="w-4 h-4 text-yellow-600 fill-yellow-400" />
              <span className="font-extrabold text-sm text-yellow-950 tabular-nums">{coins}</span>
            </div>

            {/* Streak Counter */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-2xl bg-orange-50 border border-orange-300 text-orange-900 shadow-sm" title="Racha de Días">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-400" />
              <span className="font-extrabold text-sm text-orange-950 tabular-nums">{streak} d</span>
            </div>

            {/* Audio Toggle Button */}
            <button
              onClick={() => {
                onToggleMute();
                sound.playPop();
              }}
              className="p-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors border border-amber-300 shadow-sm cursor-pointer"
              title={isMuted ? 'Activar Sonidos' : 'Silenciar Sonidos'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-amber-600" /> : <Volume2 className="w-4 h-4 text-amber-800" />}
            </button>

            {/* Employee User & Logout Button */}
            {currentUser && onLogout && (
              <div className="flex items-center gap-1.5 pl-2 border-l border-amber-300/80">
                <span className="hidden xl:inline-block text-xs font-black text-amber-950 truncate max-w-28" title={`Empleado: ${currentUser.firstName}`}>
                  👤 {currentUser.firstName}
                </span>
                <button
                  onClick={() => {
                    sound.playPop();
                    onLogout();
                  }}
                  className="px-2.5 py-1.5 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-300 text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1 hover:scale-105"
                  title="Cerrar sesión de empleado y volver a la pantalla de inicio"
                >
                  <span className="text-xs">🚪</span>
                  <span className="hidden sm:inline">Cerrar Sesión</span>
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Horizontal Navigation Bar (Children-accessible touch buttons) */}
        <nav className="flex items-center gap-2 overflow-x-auto pt-2.5 pb-1 no-scrollbar border-t border-amber-100 mt-2">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  sound.playPop();
                  onSelectTab(item.id);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-md scale-102 border-2 border-amber-600'
                    : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

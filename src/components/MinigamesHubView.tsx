import React, { useState } from 'react';
import { AgeGroup } from '../types/math';
import { sound } from '../utils/sound';
import { MathWheel } from './minigames/MathWheel';
import { MathMemory } from './minigames/MathMemory';
import { DragDropMatch } from './minigames/DragDropMatch';
import { IllustratedTrivia } from './minigames/IllustratedTrivia';

interface MinigamesHubViewProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

type MinigameSubTab = 'wheel' | 'memory' | 'dragdrop' | 'trivia';

export const MinigamesHubView: React.FC<MinigamesHubViewProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<MinigameSubTab>('wheel');

  const subGames: { id: MinigameSubTab; name: string; icon: string; desc: string }[] = [
    { id: 'wheel', name: 'Ruleta Mágica', icon: '🎡', desc: '¡Gira y gana estrellas!' },
    { id: 'memory', name: 'Memorama', icon: '🃏', desc: '¡Empareja operaciones!' },
    { id: 'dragdrop', name: 'Arrastrar & Soltar', icon: '🧺', desc: '¡Clasifica en canastas!' },
    { id: 'trivia', name: 'Trivia Ilustrada', icon: '📖', desc: '¡Cuentos y acertijos!' },
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Sub-navigation Tabs */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
        {subGames.map((game) => {
          const isActive = activeSubTab === game.id;
          return (
            <button
              key={game.id}
              onClick={() => {
                sound.playPop();
                setActiveSubTab(game.id);
              }}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer clay-button ${
                isActive
                  ? 'bg-amber-500 text-white shadow-md scale-105 border-2 border-amber-700'
                  : 'bg-white hover:bg-amber-50 text-amber-950 border-2 border-amber-200'
              }`}
            >
              <span className="text-xl sm:text-2xl">{game.icon}</span>
              <div className="text-left">
                <span className="block leading-tight">{game.name}</span>
                <span className={`text-[10px] hidden sm:block ${isActive ? 'text-amber-100' : 'text-amber-700/70'}`}>
                  {game.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Game Stage */}
      <div>
        {activeSubTab === 'wheel' && (
          <MathWheel ageGroup={ageGroup} onEarnReward={onEarnReward} />
        )}
        {activeSubTab === 'memory' && (
          <MathMemory ageGroup={ageGroup} onEarnReward={onEarnReward} />
        )}
        {activeSubTab === 'dragdrop' && (
          <DragDropMatch ageGroup={ageGroup} onEarnReward={onEarnReward} />
        )}
        {activeSubTab === 'trivia' && (
          <IllustratedTrivia ageGroup={ageGroup} onEarnReward={onEarnReward} />
        )}
      </div>

    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavigationTab, AgeGroup, ChildAvatar, AVATARS } from './types/math';
import { Navbar } from './components/Navbar';
import { AvatarModal } from './components/AvatarModal';
import { HomeView } from './components/HomeView';
import { AdditionSubtractionView } from './components/AdditionSubtractionView';
import { MultiplicationDivisionView } from './components/MultiplicationDivisionView';
import { DailyChallengeView } from './components/DailyChallengeView';
import { MinigamesHubView } from './components/MinigamesHubView';
import { ExamsAndDiplomaView } from './components/ExamsAndDiplomaView';
import { RewardsView } from './components/RewardsView';
import { PedagogyGuideView } from './components/PedagogyGuideView';
import { EmployeeAuthPortal, EmployeeUser } from './components/EmployeeAuthPortal';
import { sound } from './utils/sound';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('home');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('4-6');
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Employee authentication session state (opens before accessing PequesMat)
  const [currentUser, setCurrentUser] = useState<EmployeeUser | null>(() => {
    const saved = localStorage.getItem('pequesmat_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // User persistent gamification progress
  const [stars, setStars] = useState<number>(() => {
    const saved = localStorage.getItem('pequesmat_stars');
    return saved ? parseInt(saved, 10) : 12;
  });

  const [coins, setCoins] = useState<number>(() => {
    const saved = localStorage.getItem('pequesmat_coins');
    return saved ? parseInt(saved, 10) : 18;
  });

  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem('pequesmat_streak');
    return saved ? parseInt(saved, 10) : 3;
  });

  const [unlockedChests, setUnlockedChests] = useState<number>(() => {
    const saved = localStorage.getItem('pequesmat_chests');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [currentAvatar, setCurrentAvatar] = useState<ChildAvatar>(() => {
    const savedId = localStorage.getItem('pequesmat_avatar');
    const found = AVATARS.find((a) => a.id === savedId);
    return found || AVATARS[0]; // Default: Leo the Lion
  });

  // Save progress changes
  useEffect(() => {
    localStorage.setItem('pequesmat_stars', stars.toString());
  }, [stars]);

  useEffect(() => {
    localStorage.setItem('pequesmat_coins', coins.toString());
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('pequesmat_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('pequesmat_chests', unlockedChests.toString());
  }, [unlockedChests]);

  useEffect(() => {
    localStorage.setItem('pequesmat_avatar', currentAvatar.id);
  }, [currentAvatar]);

  const handleEarnReward = (starsEarned: number, coinsEarned: number) => {
    setStars((prev) => prev + starsEarned);
    setCoins((prev) => prev + coinsEarned);
  };

  const handleToggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    sound.setMuted(newMuted);
  };

  const handleOpenChest = (cost: number, starBonus: number) => {
    setCoins((prev) => Math.max(0, prev - cost));
    setStars((prev) => prev + starBonus);
    setUnlockedChests((prev) => prev + 1);
  };

  const handleLoginSuccess = (user: EmployeeUser) => {
    setCurrentUser(user);
    localStorage.setItem('pequesmat_current_user', JSON.stringify(user));
    const existingName = localStorage.getItem('pequesmat_student_name');
    if (!existingName || existingName === 'Súper Campeón/a') {
      localStorage.setItem('pequesmat_student_name', `${user.firstName} ${user.lastName}`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('pequesmat_current_user');
  };

  // If employee is not logged in, show the 3D Login & Register page before accessing PequesMat
  if (!currentUser) {
    return <EmployeeAuthPortal onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-amber-950 flex flex-col font-sans selection:bg-amber-200">
      
      {/* Child-friendly Top Navbar with Employee Session Badge & Logout */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        stars={stars}
        coins={coins}
        streak={streak}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        ageGroup={ageGroup}
        onChangeAgeGroup={setAgeGroup}
        currentAvatar={currentAvatar}
        onOpenAvatarModal={() => setIsAvatarModalOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {currentTab === 'home' && (
          <HomeView
            onSelectTab={setCurrentTab}
            avatar={currentAvatar}
            ageGroup={ageGroup}
            stars={stars}
            coins={coins}
            streak={streak}
          />
        )}

        {currentTab === 'operations' && (
          <AdditionSubtractionView
            ageGroup={ageGroup}
            onEarnReward={handleEarnReward}
          />
        )}

        {currentTab === 'groups' && (
          <MultiplicationDivisionView
            ageGroup={ageGroup}
            onEarnReward={handleEarnReward}
          />
        )}

        {currentTab === 'daily' && (
          <DailyChallengeView
            ageGroup={ageGroup}
            streak={streak}
            onCompleteDaily={(sBonus, cBonus) => {
              handleEarnReward(sBonus, cBonus);
              setStreak((prev) => prev + 1);
            }}
          />
        )}

        {currentTab === 'minigames' && (
          <MinigamesHubView
            ageGroup={ageGroup}
            onEarnReward={handleEarnReward}
          />
        )}

        {currentTab === 'exams' && (
          <ExamsAndDiplomaView
            ageGroup={ageGroup}
            onChangeAgeGroup={setAgeGroup}
            avatar={currentAvatar}
            onEarnReward={handleEarnReward}
          />
        )}

        {currentTab === 'rewards' && (
          <RewardsView
            stars={stars}
            coins={coins}
            streak={streak}
            unlockedChests={unlockedChests}
            onOpenChest={handleOpenChest}
          />
        )}

        {currentTab === 'pedagogy' && (
          <PedagogyGuideView />
        )}
      </main>

      {/* Subtle, joyful footer */}
      <footer className="border-t-2 border-amber-200/80 bg-white/70 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-amber-800">
          <div className="flex items-center gap-2">
            <span>⭐ PequesMat · Matemáticas Divertidas para Niños (4 a 8 Años)</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                sound.playPop();
                setCurrentTab('exams');
              }}
              className="hover:text-amber-950 transition-colors underline cursor-pointer"
            >
              Exámenes y Diplomas
            </button>
            <button
              onClick={() => {
                sound.playPop();
                setCurrentTab('pedagogy');
              }}
              className="hover:text-amber-950 transition-colors underline cursor-pointer"
            >
              Marco Pedagógico CPA (Bruner & Piaget)
            </button>
            <button
              onClick={() => {
                sound.playPop();
                setIsAvatarModalOpen(true);
              }}
              className="hover:text-amber-950 transition-colors underline cursor-pointer"
            >
              Cambiar Avatar
            </button>
            <button
              onClick={() => {
                sound.playPop();
                handleLogout();
              }}
              className="text-rose-600 hover:text-rose-800 transition-colors underline cursor-pointer font-bold"
              title="Volver a la pantalla de inicio de sesión de empleados"
            >
              🚪 Cerrar Sesión ({currentUser.username})
            </button>
          </div>
        </div>
      </footer>

      {/* Avatar Switcher Modal */}
      <AvatarModal
        isOpen={isAvatarModalOpen}
        onClose={() => setIsAvatarModalOpen(false)}
        currentAvatar={currentAvatar}
        onSelectAvatar={(avatar) => setCurrentAvatar(avatar)}
      />

    </div>
  );
}

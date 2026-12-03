import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import { ALL_BADGES, Badge } from '../types/math';
import { Sparkles, Trophy, Lock, CheckCircle2, Gift, Star, Coins } from 'lucide-react';

interface RewardsViewProps {
  stars: number;
  coins: number;
  streak: number;
  unlockedChests: number;
  onOpenChest: (cost: number, starBonus: number) => void;
}

export const RewardsView: React.FC<RewardsViewProps> = ({
  stars,
  coins,
  streak,
  unlockedChests,
  onOpenChest,
}) => {
  const [isOpeningChest, setIsOpeningChest] = useState<boolean>(false);
  const [chestPrize, setChestPrize] = useState<{ stars: number; sticker: string; name: string } | null>(null);

  const CHEST_COST = 10;
  const canAffordChest = coins >= CHEST_COST;

  const handleOpenChest = () => {
    if (!canAffordChest || isOpeningChest) return;

    sound.playPop();
    setIsOpeningChest(true);
    setChestPrize(null);

    setTimeout(() => {
      sound.playFanfare();
      const stickers = [
        { sticker: '🦄', name: 'Unicornio Matemático' },
        { sticker: '🚀', name: 'Cohete Espacial de los Números' },
        { sticker: '🦖', name: 'T-Rex de Oro' },
        { sticker: '👑', name: 'Corona de Sabiduría' },
        { sticker: '🌈', name: 'Arcoíris Brillante' }
      ];
      const randomSticker = stickers[Math.floor(Math.random() * stickers.length)];
      const bonusStars = 5;

      setChestPrize({
        stars: bonusStars,
        sticker: randomSticker.sticker,
        name: randomSticker.name,
      });

      onOpenChest(CHEST_COST, bonusStars);
      setIsOpeningChest(false);

      try {
        confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
      } catch {}
    }, 1200);
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in max-w-5xl mx-auto">
      
      {/* Magic Treasure Chest Section */}
      <section className="bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-xl clay-card text-amber-950">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* 3D Generated Chest Image */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-amber-200">
              <img
                src="/src/assets/images/treasure_chest_gold_1792615981565.jpg"
                alt="Cofre Mágico de Oro"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-300 ${
                  isOpeningChest ? 'scale-115 animate-shake-soft' : 'hover:scale-105'
                }`}
              />
            </div>
          </div>

          {/* Chest Details & Open Action */}
          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs font-black text-amber-900 border border-amber-200">
              <Gift className="w-3.5 h-3.5 text-amber-600" />
              <span>Cofres Abiertos: {unlockedChests}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-amber-950 leading-tight">
              ¡Cofre del Tesoro Sorpresa!
            </h2>

            <p className="text-sm sm:text-base font-semibold text-amber-900/90 leading-relaxed">
              Usa tus monedas de oro para abrir el cofre. Adentro encontrarás calcomanías exclusivas y estrellas mágicas de bonificación.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={handleOpenChest}
                disabled={!canAffordChest || isOpeningChest}
                className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-black text-base shadow-lg transition-all flex items-center justify-center gap-2 clay-button ${
                  canAffordChest && !isOpeningChest
                    ? 'bg-amber-600 hover:bg-amber-700 text-white cursor-pointer border-b-4 border-amber-900'
                    : 'bg-amber-200/80 text-amber-800/60 cursor-not-allowed border-b-4 border-amber-300'
                }`}
              >
                <Sparkles className="w-5 h-5 text-yellow-300 fill-yellow-200" />
                <span>{isOpeningChest ? '¡Abriendo...' : `Abrir por ${CHEST_COST} Monedas 🪙`}</span>
              </button>

              {!canAffordChest && (
                <span className="text-xs font-bold text-amber-900 bg-white/60 px-3 py-1.5 rounded-xl">
                  Te faltan {CHEST_COST - coins} monedas. ¡Juega para ganar más!
                </span>
              )}
            </div>

            {/* Revealed Chest Prize */}
            {chestPrize && (
              <div className="p-4 rounded-2xl bg-white border-2 border-amber-300 shadow-md animate-fade-in flex items-center gap-4 text-left">
                <span className="text-4xl animate-soft-bounce">{chestPrize.sticker}</span>
                <div>
                  <h4 className="font-extrabold text-sm text-amber-950">
                    ¡Desbloqueaste: {chestPrize.name}!
                  </h4>
                  <p className="text-xs font-bold text-emerald-700">
                    + {chestPrize.stars} Estrellas mágicas añadidas a tu marcador ⭐
                  </p>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* Trophies & Badges Gallery */}
      <section className="space-y-4">
        <div>
          <h3 className="text-2xl font-black text-amber-950">
            Galería de Medallas de Honor
          </h3>
          <p className="text-sm text-amber-800">
            Se desbloquean automáticamente conforme acumulas estrellas aprendiendo matemáticas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALL_BADGES.map((badge) => {
            const isUnlocked = stars >= badge.starsRequired;
            const progress = Math.min(100, Math.round((stars / badge.starsRequired) * 100));

            return (
              <div
                key={badge.id}
                className={`p-5 rounded-3xl border-2 transition-all clay-card flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-white border-amber-400 shadow-md'
                    : 'bg-amber-50/40 border-amber-200/70 opacity-75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner ${
                      isUnlocked ? 'bg-amber-100 border border-amber-300' : 'bg-slate-100 filter grayscale'
                    }`}>
                      {badge.icon}
                    </div>

                    {isUnlocked ? (
                      <span className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-black shadow-sm">
                        ✓
                      </span>
                    ) : (
                      <Lock className="w-5 h-5 text-amber-400" />
                    )}
                  </div>

                  <h4 className="font-black text-base text-amber-950">
                    {badge.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    {badge.description}
                  </p>
                </div>

                {/* Progress bar towards requirement */}
                <div className="mt-4 pt-3 border-t border-amber-100 space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-amber-800">
                    <span>{isUnlocked ? '¡Desbloqueada!' : `${stars} / ${badge.starsRequired} ⭐`}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-amber-100 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isUnlocked ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};

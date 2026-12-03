import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../../utils/sound';
import { AgeGroup } from '../../types/math';
import { Sparkles, RotateCcw, Check, Trophy } from 'lucide-react';

interface MathMemoryProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

interface MemoryCard {
  id: number;
  matchId: number;
  content: string;
  isVisual: boolean;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MathMemory: React.FC<MathMemoryProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [isWon, setIsWon] = useState<boolean>(false);

  const initializeDeck = () => {
    sound.playPop();
    setFlippedCards([]);
    setMatchedPairs(0);
    setIsWon(false);

    // 6 pairs definitions based on age
    const rawPairs = ageGroup === '4-6' ? [
      { id: 1, expr: '🍎🍎', ans: '2' },
      { id: 2, expr: '1 + 2', ans: '3' },
      { id: 3, expr: '🍓🍓🍓🍓', ans: '4' },
      { id: 4, expr: '2 + 3', ans: '5' },
      { id: 5, expr: '⭐⭐⭐⭐⭐⭐', ans: '6' },
      { id: 6, expr: '4 + 3', ans: '7' },
    ] : [
      { id: 1, expr: '4 + 5', ans: '9' },
      { id: 2, expr: '12 − 4', ans: '8' },
      { id: 3, expr: '3 × 2', ans: '6' },
      { id: 4, expr: '7 + 7', ans: '14' },
      { id: 5, expr: '4 × 3', ans: '12' },
      { id: 6, expr: '10 ÷ 2', ans: '5' },
    ];

    const cardList: MemoryCard[] = [];
    let uid = 0;

    rawPairs.forEach((pair) => {
      // Card 1: Expression
      cardList.push({
        id: uid++,
        matchId: pair.id,
        content: pair.expr,
        isVisual: true,
        isFlipped: false,
        isMatched: false,
      });
      // Card 2: Result
      cardList.push({
        id: uid++,
        matchId: pair.id,
        content: pair.ans,
        isVisual: false,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle cards
    setCards(cardList.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    initializeDeck();
  }, [ageGroup]);

  const handleCardClick = (index: number) => {
    const card = cards[index];
    if (card.isFlipped || card.isMatched || flippedCards.length === 2) return;

    sound.playPop();

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      const firstCard = newCards[newFlipped[0]];
      const secondCard = newCards[newFlipped[1]];

      if (firstCard.matchId === secondCard.matchId) {
        // Matched!
        setTimeout(() => {
          sound.playSuccess();
          newCards[newFlipped[0]].isMatched = true;
          newCards[newFlipped[1]].isMatched = true;
          setCards([...newCards]);
          setFlippedCards([]);
          const newMatched = matchedPairs + 1;
          setMatchedPairs(newMatched);

          if (newMatched === 6) {
            // Completed all pairs!
            setIsWon(true);
            sound.playFanfare();
            onEarnReward(4, 8);
            try {
              confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
            } catch {}
          }
        }, 500);
      } else {
        // Did not match: flip back smoothly
        setTimeout(() => {
          sound.playGentleRetry();
          newCards[newFlipped[0]].isFlipped = false;
          newCards[newFlipped[1]].isFlipped = false;
          setCards([...newCards]);
          setFlippedCards([]);
        }, 1100);
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
      
      {/* Title & Matched counter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Memorama Matemático</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-amber-950">
            ¡Encuentra las parejas de operaciones y resultados!
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 font-extrabold text-sm shadow-sm">
            Parejas: {matchedPairs} / 6
          </div>
          <button
            onClick={initializeDeck}
            className="p-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors shadow-sm cursor-pointer"
            title="Reiniciar Memorama"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Cards Grid (12 Cards: 3x4 on mobile, 4x3 or 6x2 on desktop) */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
        {cards.map((card, idx) => {
          const isRevealed = card.isFlipped || card.isMatched;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(idx)}
              className={`h-24 sm:h-28 rounded-2xl sm:rounded-3xl cursor-pointer transition-all duration-300 transform perspective-1000 clay-button flex items-center justify-center p-2 text-center select-none ${
                card.isMatched
                  ? 'bg-emerald-100 border-3 border-emerald-400 scale-98 opacity-90'
                  : isRevealed
                  ? 'bg-white border-3 border-amber-400 shadow-lg'
                  : 'bg-gradient-to-tr from-amber-400 to-yellow-400 border-3 border-amber-500 hover:scale-105'
              }`}
            >
              {isRevealed ? (
                <div className="animate-fade-in flex flex-col items-center justify-center w-full h-full">
                  <span className={`font-black text-amber-950 ${
                    card.content.length > 5 ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
                  }`}>
                    {card.content}
                  </span>
                  {card.isMatched && (
                    <span className="text-xs font-bold text-emerald-700 mt-1 flex items-center gap-1">
                      <Check className="w-3 h-3 stroke-[3]" /> ¡Par!
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-3xl sm:text-4xl text-amber-900/40 select-none">
                  ❓
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Victory Banner */}
      {isWon && (
        <div className="p-6 rounded-3xl bg-emerald-50 border-3 border-emerald-400 text-emerald-950 max-w-md mx-auto space-y-3 animate-fade-in shadow-md">
          <Trophy className="w-12 h-12 text-emerald-600 mx-auto animate-soft-bounce" />
          <h4 className="text-2xl font-black text-emerald-900">
            ¡Memoria de Campeón!
          </h4>
          <p className="text-sm font-semibold text-emerald-700">
            Descubriste todas las parejas. Ganaste +4 Estrellas ⭐ y +8 Monedas 🪙.
          </p>
          <button
            onClick={initializeDeck}
            className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md cursor-pointer transition-transform hover:scale-105"
          >
            Jugar otra partida
          </button>
        </div>
      )}

    </div>
  );
};

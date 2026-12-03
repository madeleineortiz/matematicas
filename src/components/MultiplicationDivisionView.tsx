import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import { AgeGroup, PRAISE_MESSAGES, RETRY_MESSAGES } from '../types/math';
import { Sparkles, ArrowRight, Lightbulb, Users, Package } from 'lucide-react';

interface MultiplicationDivisionViewProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

export const MultiplicationDivisionView: React.FC<MultiplicationDivisionViewProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [mode, setMode] = useState<'multiplication' | 'division'>('multiplication');

  // Multiplication state
  const [baskets, setBaskets] = useState<number>(3);
  const [itemsPerBasket, setItemsPerBasket] = useState<number>(2);
  const [selectedMultiAnswer, setSelectedMultiAnswer] = useState<number | null>(null);
  const [multiOptions, setMultiOptions] = useState<number[]>([]);
  const [multiFeedback, setMultiFeedback] = useState<'success' | 'retry' | null>(null);
  const [multiFeedbackText, setMultiFeedbackText] = useState<string>('');

  // Division state
  const [totalCookies, setTotalCookies] = useState<number>(6);
  const [friendsCount, setFriendsCount] = useState<number>(3);
  const [selectedDivAnswer, setSelectedDivAnswer] = useState<number | null>(null);
  const [divOptions, setDivOptions] = useState<number[]>([]);
  const [divFeedback, setDivFeedback] = useState<'success' | 'retry' | null>(null);
  const [divFeedbackText, setDivFeedbackText] = useState<string>('');
  const [distributedCookies, setDistributedCookies] = useState<number[][]>([]);

  // Generate multiplication problem
  const generateMultiProblem = () => {
    setSelectedMultiAnswer(null);
    setMultiFeedback(null);
    setMultiFeedbackText('');

    let b: number;
    let items: number;

    if (ageGroup === '4-6') {
      b = Math.floor(Math.random() * 3) + 2; // 2 to 4 baskets
      items = Math.floor(Math.random() * 3) + 1; // 1 to 3 items
    } else {
      b = Math.floor(Math.random() * 4) + 2; // 2 to 5 baskets
      items = Math.floor(Math.random() * 4) + 2; // 2 to 5 items
    }

    setBaskets(b);
    setItemsPerBasket(items);

    const total = b * items;
    const choices = new Set<number>([total]);
    while (choices.size < 4) {
      const delta = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
      const fake = total + delta;
      if (fake > 0 && fake !== total) choices.add(fake);
    }
    setMultiOptions(Array.from(choices).sort(() => Math.random() - 0.5));
  };

  // Generate division problem
  const generateDivProblem = () => {
    setSelectedDivAnswer(null);
    setDivFeedback(null);
    setDivFeedbackText('');

    let friends: number;
    let each: number;

    if (ageGroup === '4-6') {
      friends = Math.random() > 0.5 ? 2 : 3;
      each = Math.floor(Math.random() * 3) + 1; // 1 to 3 per friend
    } else {
      friends = Math.floor(Math.random() * 3) + 2; // 2 to 4
      each = Math.floor(Math.random() * 4) + 2; // 2 to 5 per friend
    }

    const total = friends * each;
    setFriendsCount(friends);
    setTotalCookies(total);

    // Initial empty plates
    setDistributedCookies(Array.from({ length: friends }, () => []));

    const choices = new Set<number>([each]);
    while (choices.size < 4) {
      const delta = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 2) + 1);
      const fake = each + delta;
      if (fake > 0 && fake !== each) choices.add(fake);
    }
    setDivOptions(Array.from(choices).sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    if (mode === 'multiplication') {
      generateMultiProblem();
    } else {
      generateDivProblem();
    }
  }, [mode, ageGroup]);

  // Handle multiplication answer
  const handleAnswerMulti = (ans: number) => {
    if (multiFeedback === 'success') return;
    setSelectedMultiAnswer(ans);
    const correct = baskets * itemsPerBasket;

    if (ans === correct) {
      sound.playSuccess();
      setMultiFeedback('success');
      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      setMultiFeedbackText(praise);
      onEarnReward(1, 2);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {}
    } else {
      sound.playGentleRetry();
      setMultiFeedback('retry');
      const retry = RETRY_MESSAGES[Math.floor(Math.random() * RETRY_MESSAGES.length)];
      setMultiFeedbackText(retry);
    }
  };

  // Handle division answer
  const handleAnswerDiv = (ans: number) => {
    if (divFeedback === 'success') return;
    setSelectedDivAnswer(ans);
    const correct = totalCookies / friendsCount;

    if (ans === correct) {
      sound.playSuccess();
      setDivFeedback('success');
      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      setDivFeedbackText(praise);
      onEarnReward(1, 2);

      // Auto distribute visually
      setDistributedCookies(
        Array.from({ length: friendsCount }, () => Array.from({ length: correct }, (_, i) => i + 1))
      );

      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {}
    } else {
      sound.playGentleRetry();
      setDivFeedback('retry');
      const retry = RETRY_MESSAGES[Math.floor(Math.random() * RETRY_MESSAGES.length)];
      setDivFeedbackText(retry);
    }
  };

  // Interactive step by step cookie distribution button
  const handleStepDistribute = () => {
    sound.playPop();
    const correctEach = totalCookies / friendsCount;
    setDistributedCookies(
      Array.from({ length: friendsCount }, () => Array.from({ length: correctEach }, (_, i) => i + 1))
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Mode Segmented Controls */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-amber-200 clay-card flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 bg-amber-100 p-1.5 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => {
              sound.playPop();
              setMode('multiplication');
            }}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
              mode === 'multiplication'
                ? 'bg-indigo-500 text-white shadow-md scale-102'
                : 'text-amber-900 hover:text-amber-950'
            }`}
          >
            <span className="text-xl">🧺</span>
            <span>Multiplicar (Agrupaciones)</span>
          </button>
          <button
            onClick={() => {
              sound.playPop();
              setMode('division');
            }}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
              mode === 'division'
                ? 'bg-amber-600 text-white shadow-md scale-102'
                : 'text-amber-900 hover:text-amber-950'
            }`}
          >
            <span className="text-xl">🍪</span>
            <span>Dividir (Reparto Justo)</span>
          </button>
        </div>

        <div className="text-xs sm:text-sm font-bold text-amber-800 bg-amber-50 px-3.5 py-1.5 rounded-2xl border border-amber-200 text-center">
          {mode === 'multiplication' 
            ? '💡 Multiplicar es sumar grupos iguales' 
            : '💡 Dividir es compartir en partes iguales'}
        </div>
      </div>

      {/* MULTIPLICATION VIEW */}
      {mode === 'multiplication' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-indigo-200 clay-card text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs sm:text-sm font-bold">
            <Package className="w-4 h-4 text-indigo-600" />
            <span>Mira las canastas: cada una tiene exactamente la misma cantidad de manzanas 🍎</span>
          </div>

          {/* Equation */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 text-3xl sm:text-5xl font-extrabold text-indigo-950">
            <div className="px-4 py-2 rounded-2xl bg-indigo-100/70 border-2 border-indigo-300">
              {baskets} <span className="text-xs block font-bold text-indigo-700">canastas</span>
            </div>
            <span className="text-indigo-500 font-black">×</span>
            <div className="px-4 py-2 rounded-2xl bg-indigo-100/70 border-2 border-indigo-300">
              {itemsPerBasket} <span className="text-xs block font-bold text-indigo-700">manzanas</span>
            </div>
            <span className="text-indigo-500 font-black">=</span>
            <div className="px-5 py-2 rounded-2xl bg-indigo-600 text-white border-2 border-indigo-700 min-w-16 shadow-inner">
              {multiFeedback === 'success' ? baskets * itemsPerBasket : '?'}
            </div>
          </div>

          {/* Visual Baskets (Intuitive Grouping) */}
          <div className="p-6 rounded-3xl bg-indigo-50/50 border-2 border-dashed border-indigo-200 flex flex-wrap items-center justify-center gap-5">
            {Array.from({ length: baskets }).map((_, bIdx) => (
              <div 
                key={bIdx}
                className="bg-white p-4 rounded-3xl border-2 border-amber-300 shadow-sm flex flex-col items-center space-y-2 min-w-28"
              >
                <div className="text-3xl animate-soft-bounce">
                  🧺
                </div>
                <div className="text-xs font-bold text-amber-800">
                  Canasta {bIdx + 1}
                </div>
                <div className="flex items-center gap-1.5 p-1.5 bg-amber-50 rounded-2xl border border-amber-200">
                  {Array.from({ length: itemsPerBasket }).map((_, iIdx) => (
                    <span 
                      key={iIdx} 
                      onClick={() => sound.playPop()}
                      className="text-2xl cursor-pointer hover:scale-125 transition-transform"
                      title="¡Manzanita rica!"
                    >
                      🍎
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm font-semibold text-indigo-900/80">
            Tenemos {baskets} canastas y en cada una hay {itemsPerBasket} manzanas. ¿Cuántas manzanas hay en total?
          </p>

          {/* Options */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-extrabold text-indigo-900 uppercase tracking-wider block">
              Toca el resultado de {baskets} × {itemsPerBasket}:
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
              {multiOptions.map((opt) => {
                const isSelected = selectedMultiAnswer === opt;
                const isCorrect = opt === baskets * itemsPerBasket;

                let btnStyle = 'bg-white text-indigo-950 border-3 border-indigo-200 hover:border-indigo-400 hover:bg-indigo-50';
                if (isSelected && isCorrect) {
                  btnStyle = 'bg-emerald-500 text-white border-3 border-emerald-600 shadow-lg scale-105';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-100 text-rose-950 border-3 border-rose-400 animate-shake-soft';
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswerMulti(opt)}
                    disabled={multiFeedback === 'success'}
                    className={`py-4 px-4 rounded-3xl text-3xl font-extrabold transition-all cursor-pointer clay-button ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          {multiFeedback && (
            <div className="pt-2">
              {multiFeedback === 'success' ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-xl mx-auto shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">⭐</span>
                    <div className="text-left">
                      <h4 className="font-extrabold text-base text-emerald-900">{multiFeedbackText}</h4>
                      <p className="text-xs font-semibold text-emerald-700">
                        {baskets} grupos de {itemsPerBasket} = {baskets * itemsPerBasket} manzanas
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      sound.playPop();
                      generateMultiProblem();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
                  >
                    <span>¡Siguiente Canasta!</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-xl mx-auto shadow-sm">
                  <p className="text-sm font-bold text-amber-900">{multiFeedbackText}</p>
                  <button
                    onClick={() => {
                      sound.playPop();
                      setSelectedMultiAnswer(null);
                      setMultiFeedback(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm cursor-pointer"
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      )}

      {/* DIVISION VIEW */}
      {mode === 'division' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-bold">
            <Users className="w-4 h-4 text-amber-600" />
            <span>Repartir galletitas 🍪 entre amigos de forma equitativa (igual para todos)</span>
          </div>

          {/* Division Equation */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 text-3xl sm:text-5xl font-extrabold text-amber-950">
            <div className="px-4 py-2 rounded-2xl bg-amber-100/70 border-2 border-amber-300">
              {totalCookies} <span className="text-xs block font-bold text-amber-700">galletitas</span>
            </div>
            <span className="text-amber-500 font-black">÷</span>
            <div className="px-4 py-2 rounded-2xl bg-amber-100/70 border-2 border-amber-300">
              {friendsCount} <span className="text-xs block font-bold text-amber-700">amiguitos</span>
            </div>
            <span className="text-amber-500 font-black">=</span>
            <div className="px-5 py-2 rounded-2xl bg-amber-600 text-white border-2 border-amber-700 min-w-16 shadow-inner">
              {divFeedback === 'success' ? totalCookies / friendsCount : '?'}
            </div>
          </div>

          {/* Total Cookies Tray + Friends Plates */}
          <div className="p-6 rounded-3xl bg-amber-50/50 border-2 border-dashed border-amber-300 space-y-6">
            
            {/* Master Cookie Plate */}
            <div className="bg-white p-3 rounded-2xl border border-amber-200 max-w-sm mx-auto shadow-sm">
              <span className="text-xs font-bold text-amber-800 block mb-2">
                Bandeja con {totalCookies} Galletitas para Compartir:
              </span>
              <div className="flex flex-wrap justify-center gap-2">
                {Array.from({ length: totalCookies }).map((_, i) => (
                  <span 
                    key={i} 
                    onClick={() => sound.playPop()}
                    className="text-3xl cursor-pointer hover:scale-125 transition-transform"
                    title="Galletita"
                  >
                    🍪
                  </span>
                ))}
              </div>
            </div>

            {/* Friends with individual plates */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {Array.from({ length: friendsCount }).map((_, fIdx) => {
                const animals = ['🐒', '🐰', '🐼', '🦊'];
                const friendAnimal = animals[fIdx % animals.length];
                const cookiesOnPlate = distributedCookies[fIdx] || [];

                return (
                  <div 
                    key={fIdx}
                    className="bg-white p-4 rounded-3xl border-2 border-amber-300 shadow-sm flex flex-col items-center space-y-2 min-w-28"
                  >
                    <div className="text-3xl animate-soft-bounce">{friendAnimal}</div>
                    <span className="text-xs font-bold text-amber-900">Amigo {fIdx + 1}</span>
                    <div className="min-h-12 w-20 bg-amber-100/60 rounded-2xl border border-amber-200 flex items-center justify-center gap-1 p-1">
                      {cookiesOnPlate.length > 0 ? (
                        cookiesOnPlate.map((_, cIdx) => (
                          <span key={cIdx} className="text-xl">🍪</span>
                        ))
                      ) : (
                        <span className="text-xs font-semibold text-amber-600/70">Platito</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive distribution hint button */}
            {distributedCookies.every(p => p.length === 0) && (
              <button
                onClick={handleStepDistribute}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-200 hover:bg-amber-300 text-amber-900 font-bold text-xs transition-colors cursor-pointer"
              >
                <span>🪄 ¿Cómo repartirían? Toca para ver el reparto mágico</span>
              </button>
            )}

          </div>

          <p className="text-sm font-semibold text-amber-900/80">
            Repartimos {totalCookies} galletas entre {friendsCount} amigos. ¿Cuántas galletas le tocan a cada uno?
          </p>

          {/* Division Options */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-extrabold text-amber-900 uppercase tracking-wider block">
              Elige cuántas galletas recibe cada amigo:
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
              {divOptions.map((opt) => {
                const isSelected = selectedDivAnswer === opt;
                const isCorrect = opt === totalCookies / friendsCount;

                let btnStyle = 'bg-white text-amber-950 border-3 border-amber-200 hover:border-amber-400 hover:bg-amber-50';
                if (isSelected && isCorrect) {
                  btnStyle = 'bg-emerald-500 text-white border-3 border-emerald-600 shadow-lg scale-105';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-100 text-rose-950 border-3 border-rose-400 animate-shake-soft';
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswerDiv(opt)}
                    disabled={divFeedback === 'success'}
                    className={`py-4 px-4 rounded-3xl text-3xl font-extrabold transition-all cursor-pointer clay-button ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          {divFeedback && (
            <div className="pt-2">
              {divFeedback === 'success' ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-xl mx-auto shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">⭐</span>
                    <div className="text-left">
                      <h4 className="font-extrabold text-base text-emerald-900">{divFeedbackText}</h4>
                      <p className="text-xs font-semibold text-emerald-700">
                        {totalCookies} galletitas ÷ {friendsCount} amigos = {totalCookies / friendsCount} a cada uno
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      sound.playPop();
                      generateDivProblem();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
                  >
                    <span>¡Siguiente Reparto!</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-xl mx-auto shadow-sm">
                  <p className="text-sm font-bold text-amber-900">{divFeedbackText}</p>
                  <button
                    onClick={() => {
                      sound.playPop();
                      setSelectedDivAnswer(null);
                      setDivFeedback(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm cursor-pointer"
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
};

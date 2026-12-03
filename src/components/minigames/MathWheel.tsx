import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../../utils/sound';
import { AgeGroup } from '../../types/math';
import { Play, Sparkles, Check, ArrowRight, RotateCw } from 'lucide-react';

interface MathWheelProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

interface WheelSegment {
  id: number;
  label: string;
  icon: string;
  color: string;
  type: 'sum' | 'sub' | 'multi' | 'surprise';
}

export const MathWheel: React.FC<MathWheelProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [wheelRotation, setWheelRotation] = useState<number>(0);
  const [selectedSegment, setSelectedSegment] = useState<WheelSegment | null>(null);
  const [currentChallenge, setCurrentChallenge] = useState<{
    question: string;
    options: number[];
    correct: number;
  } | null>(null);
  const [challengeAnswer, setChallengeAnswer] = useState<number | null>(null);
  const [challengeResolved, setChallengeResolved] = useState<boolean | null>(null);

  const segments: WheelSegment[] = [
    { id: 0, label: 'Suma Veloz', icon: '➕', color: '#F87171', type: 'sum' },
    { id: 1, label: 'Resta Mágica', icon: '➖', color: '#60A5FA', type: 'sub' },
    { id: 2, label: 'Doble Poder', icon: '✖️', color: '#A78BFA', type: 'multi' },
    { id: 3, label: '¡Premio Estrella!', icon: '⭐', color: '#FBBF24', type: 'surprise' },
    { id: 4, label: 'Suma Frutal', icon: '🍎', color: '#34D399', type: 'sum' },
    { id: 5, label: 'Super Reparto', icon: '🍪', color: '#FB923C', type: 'multi' },
  ];

  const handleSpin = () => {
    if (isSpinning) return;
    sound.playPop();
    setIsSpinning(true);
    setSelectedSegment(null);
    setCurrentChallenge(null);
    setChallengeAnswer(null);
    setChallengeResolved(null);

    // Random landing segment (0 to 5)
    const targetIndex = Math.floor(Math.random() * segments.length);
    const segmentAngle = 360 / segments.length;
    // Add 4-6 full spins + target segment offset
    const fullSpins = (Math.floor(Math.random() * 3) + 4) * 360;
    // Pointing indicator is at the top (270 deg or 0 deg offset)
    const targetRotation = wheelRotation + fullSpins + (360 - targetIndex * segmentAngle - segmentAngle / 2);

    // Sound ticking effect
    let tickCount = 0;
    const tickInterval = setInterval(() => {
      sound.playTick();
      tickCount++;
      if (tickCount > 18) clearInterval(tickInterval);
    }, 140);

    setWheelRotation(targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const chosen = segments[targetIndex];
      setSelectedSegment(chosen);
      sound.playFanfare();

      if (chosen.type === 'surprise') {
        // Instant surprise reward!
        onEarnReward(3, 5);
        try {
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        } catch {}
      } else {
        // Generate challenge question
        if (chosen.type === 'sum') {
          const a = ageGroup === '4-6' ? Math.floor(Math.random() * 4) + 1 : Math.floor(Math.random() * 8) + 4;
          const b = ageGroup === '4-6' ? Math.floor(Math.random() * 4) + 1 : Math.floor(Math.random() * 7) + 3;
          setCurrentChallenge({
            question: `¿Cuánto es ${a} + ${b}?`,
            correct: a + b,
            options: [a + b, a + b + 1, Math.max(1, a + b - 1)].sort(() => Math.random() - 0.5)
          });
        } else if (chosen.type === 'sub') {
          const a = ageGroup === '4-6' ? Math.floor(Math.random() * 4) + 3 : Math.floor(Math.random() * 8) + 8;
          const b = ageGroup === '4-6' ? Math.floor(Math.random() * 2) + 1 : Math.floor(Math.random() * 5) + 2;
          setCurrentChallenge({
            question: `¿Cuánto es ${a} − ${b}?`,
            correct: a - b,
            options: [a - b, a - b + 1, Math.max(1, a - b - 1)].sort(() => Math.random() - 0.5)
          });
        } else {
          const a = 2;
          const b = ageGroup === '4-6' ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 4) + 3;
          setCurrentChallenge({
            question: `¿Cuánto es el doble de ${b} (${a} × ${b})?`,
            correct: a * b,
            options: [a * b, a * b + 2, Math.max(2, a * b - 2)].sort(() => Math.random() - 0.5)
          });
        }
      }
    }, 3200);
  };

  const handleAnswerChallenge = (ans: number) => {
    if (!currentChallenge || challengeResolved === true) return;
    setChallengeAnswer(ans);

    if (ans === currentChallenge.correct) {
      sound.playSuccess();
      setChallengeResolved(true);
      onEarnReward(2, 4);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {}
    } else {
      sound.playGentleRetry();
      setChallengeResolved(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
      
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Ruleta de la Suerte Matemática</span>
        </div>
        <h3 className="text-2xl font-black text-amber-950">
          ¡Gira la Ruleta y Descubre tu Reto!
        </h3>
      </div>

      {/* Wheel Stage with Arrow Pointer */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto flex items-center justify-center my-4">
        
        {/* Pointer Arrow on top */}
        <div className="absolute -top-3 z-20 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[28px] border-t-amber-600 drop-shadow-md" />

        {/* Outer Wheel Container */}
        <div 
          className="w-full h-full rounded-full border-8 border-amber-400 shadow-2xl overflow-hidden relative transition-transform duration-[3200ms] ease-out bg-white"
          style={{ transform: `rotate(${wheelRotation}deg)` }}
        >
          {segments.map((seg, i) => {
            const angle = (360 / segments.length) * i;
            return (
              <div
                key={seg.id}
                className="absolute w-1/2 h-full top-0 right-0 origin-left flex items-center justify-center"
                style={{
                  transform: `rotate(${angle}deg)`,
                  backgroundColor: seg.color,
                  clipPath: 'polygon(0 50%, 100% 0, 100% 100%)',
                }}
              >
                <div 
                  className="transform rotate-90 text-center pl-8 text-white font-extrabold text-sm drop-shadow"
                >
                  <span className="text-2xl block mb-0.5">{seg.icon}</span>
                  <span className="text-xs font-bold leading-tight block truncate max-w-16">
                    {seg.label}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Wheel Center Hub */}
          <div className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-500 border-4 border-white shadow-lg flex items-center justify-center z-10 text-2xl text-white font-black">
            ⭐
          </div>
        </div>

      </div>

      {/* Spin Button */}
      <div>
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className={`px-8 py-3.5 rounded-2xl font-extrabold text-lg text-white shadow-lg clay-button transition-all cursor-pointer ${
            isSpinning
              ? 'bg-amber-300 cursor-not-allowed'
              : 'bg-amber-500 hover:bg-amber-600 border-b-4 border-amber-700'
          }`}
        >
          {isSpinning ? '¡Girando...' : '🎡 ¡GIRAR RULETA!'}
        </button>
      </div>

      {/* Wheel Result Card */}
      {selectedSegment && (
        <div className="pt-4 max-w-md mx-auto animate-fade-in">
          {selectedSegment.type === 'surprise' ? (
            <div className="p-5 rounded-3xl bg-yellow-50 border-3 border-yellow-300 shadow-md space-y-2">
              <span className="text-4xl animate-soft-bounce block">🎉</span>
              <h4 className="text-xl font-extrabold text-yellow-950">
                ¡Premio Sorpresa de la Ruleta!
              </h4>
              <p className="text-sm font-semibold text-yellow-800">
                ¡La suerte te sonríe! Ganaste +3 Estrellas ⭐ y +5 Monedas de Oro 🪙.
              </p>
            </div>
          ) : currentChallenge ? (
            <div className="p-6 rounded-3xl bg-amber-50 border-3 border-amber-300 shadow-md space-y-4">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">{selectedSegment.icon}</span>
                <span className="text-xs font-bold text-amber-800 uppercase">
                  {selectedSegment.label}
                </span>
              </div>

              <h4 className="text-2xl font-extrabold text-amber-950">
                {currentChallenge.question}
              </h4>

              {/* Challenge Options */}
              <div className="grid grid-cols-3 gap-3">
                {currentChallenge.options.map((opt) => {
                  const isSelected = challengeAnswer === opt;
                  const isCorrect = opt === currentChallenge.correct;

                  let style = 'bg-white text-amber-950 border-2 border-amber-300 hover:bg-amber-100';
                  if (isSelected && isCorrect) {
                    style = 'bg-emerald-500 text-white border-2 border-emerald-600 scale-105';
                  } else if (isSelected && !isCorrect) {
                    style = 'bg-rose-100 text-rose-950 border-2 border-rose-400 animate-shake-soft';
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswerChallenge(opt)}
                      disabled={challengeResolved === true}
                      className={`py-3.5 rounded-2xl text-2xl font-black transition-all cursor-pointer clay-button ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Challenge feedback */}
              {challengeResolved !== null && (
                <div className="pt-2">
                  {challengeResolved ? (
                    <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span>¡Excelente! +2 Estrellas ⭐ y +4 Monedas 🪙</span>
                    </div>
                  ) : (
                    <p className="text-xs font-bold text-amber-900">
                      ¡Casi casi! Prueba con otra opción 🤗
                    </p>
                  )}
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

    </div>
  );
};

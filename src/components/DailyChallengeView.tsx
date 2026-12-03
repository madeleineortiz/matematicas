import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import { AgeGroup } from '../types/math';
import { Clock, Sparkles, Trophy, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

interface DailyChallengeViewProps {
  ageGroup: AgeGroup;
  streak: number;
  onCompleteDaily: (starsEarned: number, coinsEarned: number) => void;
}

interface StepChallenge {
  id: number;
  question: string;
  visual: string[];
  options: number[];
  correct: number;
  explanation: string;
}

export const DailyChallengeView: React.FC<DailyChallengeViewProps> = ({
  ageGroup,
  streak,
  onCompleteDaily,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(45);
  const [timerActive, setTimerActive] = useState<boolean>(true);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [stepSuccess, setStepSuccess] = useState<boolean | null>(null);

  // Define 3 gentle daily challenges tailored to age
  const challenges: StepChallenge[] = ageGroup === '4-6' ? [
    {
      id: 1,
      question: '¿Cuántos globos voladores hay en el cielo?',
      visual: ['🎈', '🎈', '🎈', '🎈'],
      options: [3, 4, 5],
      correct: 4,
      explanation: '¡Excelente! Hay 4 globos de colores.'
    },
    {
      id: 2,
      question: 'Había 3 manzanas 🍎 y recogieron 2 más 🍎. ¿Cuántas hay?',
      visual: ['🍎', '🍎', '🍎', '➕', '🍎', '🍎'],
      options: [4, 5, 6],
      correct: 5,
      explanation: '¡Muy bien! 3 + 2 = 5 ricas manzanas.'
    },
    {
      id: 3,
      question: 'Reparte 4 fresas entre 2 conejitos 🐰. ¿Cuántas a cada uno?',
      visual: ['🍓', '🍓', '🍓', '🍓'],
      options: [1, 2, 3],
      correct: 2,
      explanation: '¡Reparto perfecto! Cada conejito recibe 2 fresas.'
    }
  ] : [
    {
      id: 1,
      question: 'Suma relámpago: ¿Cuánto es 7 + 6?',
      visual: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '➕', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐'],
      options: [12, 13, 14],
      correct: 13,
      explanation: '¡Fantástico! 7 + 6 es igual a 13.'
    },
    {
      id: 2,
      question: 'Tenías 15 monedas y compraste un juguete de 7 monedas. ¿Cuántas te quedan?',
      visual: ['🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙'],
      options: [7, 8, 9],
      correct: 8,
      explanation: '¡Exacto! 15 − 7 = 8 monedas en tu alcancía.'
    },
    {
      id: 3,
      question: '3 canastas con 3 peras cada una. ¿Cuántas peras son?',
      visual: ['🍐', '🍐', '🍐', '🧺', '🍐', '🍐', '🍐', '🧺', '🍐', '🍐', '🍐'],
      options: [6, 9, 12],
      correct: 9,
      explanation: '¡Brillante! 3 × 3 = 9 peras jugosas.'
    }
  ];

  // Friendly timer: counts down slowly, never fails the child
  useEffect(() => {
    if (!timerActive || isCompleted) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          return 45; // Gentle refresh without game over
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerActive, isCompleted]);

  const currentChallenge = challenges[currentStep];

  const handleSelectAnswer = (ans: number) => {
    if (stepSuccess === true) return;
    setSelectedOption(ans);

    if (ans === currentChallenge.correct) {
      sound.playSuccess();
      setStepSuccess(true);
      try {
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
      } catch {}
    } else {
      sound.playGentleRetry();
      setStepSuccess(false);
    }
  };

  const handleNextStep = () => {
    sound.playPop();
    if (currentStep < challenges.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setStepSuccess(null);
    } else {
      // Completed full daily set!
      setIsCompleted(true);
      setTimerActive(false);
      sound.playFanfare();
      onCompleteDaily(5, 10);
      try {
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      } catch {}
    }
  };

  const handleRestart = () => {
    sound.playPop();
    setCurrentStep(0);
    setIsCompleted(false);
    setSelectedOption(null);
    setStepSuccess(null);
    setTimerSeconds(45);
    setTimerActive(true);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-4xl mx-auto">
      
      {/* Header bar: Streak, Step Indicator & Friendly Smiling Clock */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-amber-200 clay-card flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Streak badge */}
        <div className="flex items-center gap-2.5">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-2xl shadow-inner border border-orange-200">
            🔥
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-amber-950">
              Reto Diario de Mates
            </h2>
            <span className="text-xs font-bold text-orange-700">
              ¡Racha actual: {streak} {streak === 1 ? 'día' : 'días'} seguidos!
            </span>
          </div>
        </div>

        {/* Step Progress Pills */}
        <div className="flex items-center gap-2">
          {challenges.map((ch, idx) => (
            <div
              key={ch.id}
              className={`w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-sm transition-all border-2 ${
                idx < currentStep || isCompleted
                  ? 'bg-emerald-500 text-white border-emerald-600'
                  : idx === currentStep
                  ? 'bg-amber-400 text-amber-950 border-amber-500 scale-110 shadow-sm'
                  : 'bg-amber-50 text-amber-400 border-amber-200'
              }`}
            >
              {idx < currentStep || isCompleted ? '✓' : idx + 1}
            </div>
          ))}
        </div>

        {/* Friendly Smiling Clock (Zero Stress) */}
        <div className="flex items-center gap-2 bg-amber-50 px-3.5 py-1.5 rounded-2xl border border-amber-200">
          <span className="text-xl animate-float-slow">⏰</span>
          <div>
            <span className="text-xs font-bold text-amber-900 block leading-tight">Reloj Sonriente</span>
            <span className="text-xs font-bold text-amber-700">¡Con calma y alegría!</span>
          </div>
        </div>

      </div>

      {/* Main Challenge Board */}
      {!isCompleted ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Desafío {currentStep + 1} de {challenges.length}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-amber-950 max-w-xl mx-auto">
            {currentChallenge.question}
          </h3>

          {/* Visual Aid */}
          <div className="p-6 rounded-3xl bg-amber-50/70 border-2 border-dashed border-amber-200 flex flex-wrap items-center justify-center gap-3 min-h-36">
            {currentChallenge.visual.map((item, idx) => (
              <span
                key={idx}
                onClick={() => sound.playPop()}
                className={`text-3xl sm:text-4xl transition-transform hover:scale-125 cursor-pointer ${
                  item === '➕' || item === '🧺' ? 'font-black text-amber-600 text-2xl' : ''
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            {currentChallenge.options.map((opt) => {
              const isSelected = selectedOption === opt;
              const isCorrect = opt === currentChallenge.correct;

              let btnClass = 'bg-white text-amber-950 border-3 border-amber-200 hover:border-amber-400 hover:bg-amber-50';
              if (isSelected && isCorrect) {
                btnClass = 'bg-emerald-500 text-white border-3 border-emerald-600 shadow-md scale-105';
              } else if (isSelected && !isCorrect) {
                btnClass = 'bg-rose-100 text-rose-950 border-3 border-rose-400 animate-shake-soft';
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleSelectAnswer(opt)}
                  disabled={stepSuccess === true}
                  className={`py-4 sm:py-5 rounded-2xl text-3xl font-extrabold transition-all cursor-pointer clay-button ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Feedback & Advance */}
          {stepSuccess !== null && (
            <div className="pt-2 animate-fade-in">
              {stepSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-lg mx-auto shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">⭐</span>
                    <div className="text-left">
                      <h4 className="font-extrabold text-sm text-emerald-900">¡Correcto!</h4>
                      <p className="text-xs text-emerald-700">{currentChallenge.explanation}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleNextStep}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
                  >
                    <span>{currentStep === challenges.length - 1 ? '¡Ver Gran Premio!' : 'Siguiente'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 max-w-sm mx-auto">
                  <p className="text-xs sm:text-sm font-bold text-amber-900">
                    ¡Casi! Prueba a contar de nuevo cada elemento con tu dedito 🤗
                  </p>
                </div>
              )}
            </div>
          )}

        </div>
      ) : (
        /* Final Daily Victory State */
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-4 border-amber-300 clay-card text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-5xl mx-auto shadow-xl border-4 border-white animate-soft-bounce">
            🏆
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4xl font-black text-amber-950">
              ¡Misión Diaria Cumplida!
            </h3>
            <p className="text-base sm:text-lg font-medium text-amber-800 max-w-md mx-auto">
              Completaste los 3 desafíos del día. ¡Tu constancia y tu mente matemática son asombrosas!
            </p>
          </div>

          {/* Rewards Received */}
          <div className="flex items-center justify-center gap-4 max-w-xs mx-auto">
            <div className="flex-1 p-3 rounded-2xl bg-amber-50 border-2 border-amber-200">
              <span className="text-2xl block mb-1">⭐</span>
              <span className="font-extrabold text-base text-amber-950">+5 Estrellas</span>
            </div>
            <div className="flex-1 p-3 rounded-2xl bg-yellow-50 border-2 border-yellow-200">
              <span className="text-2xl block mb-1">🪙</span>
              <span className="font-extrabold text-base text-yellow-950">+10 Monedas</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg clay-button cursor-pointer border-b-4 border-amber-700"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Jugar Nuevamente</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

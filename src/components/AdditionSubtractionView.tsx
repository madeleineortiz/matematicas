import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { FruitItem, COUNTING_ITEMS, AgeGroup, PRAISE_MESSAGES, RETRY_MESSAGES } from '../types/math';
import { sound } from '../utils/sound';
import { Sparkles, RefreshCw, CheckCircle2, HeartHandshake, ArrowRight, Lightbulb } from 'lucide-react';

interface AdditionSubtractionViewProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

export const AdditionSubtractionView: React.FC<AdditionSubtractionViewProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [operationType, setOperationType] = useState<'addition' | 'subtraction'>('addition');
  const [selectedFruit, setSelectedFruit] = useState<FruitItem>(COUNTING_ITEMS[0]);
  const [numA, setNumA] = useState<number>(3);
  const [numB, setNumB] = useState<number>(2);
  const [countedA, setCountedA] = useState<number[]>([]);
  const [countedB, setCountedB] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [options, setOptions] = useState<number[]>([]);

  // Generate a friendly problem according to age group
  const generateNewProblem = (type = operationType) => {
    setSelectedAnswer(null);
    setFeedback(null);
    setFeedbackText('');
    setCountedA([]);
    setCountedB([]);

    let a: number;
    let b: number;

    if (ageGroup === '4-6') {
      // 4-6 years: numbers 1 through 5, sums up to 8
      if (type === 'addition') {
        a = Math.floor(Math.random() * 4) + 1; // 1 to 4
        b = Math.floor(Math.random() * 4) + 1; // 1 to 4
      } else {
        a = Math.floor(Math.random() * 5) + 3; // 3 to 7
        b = Math.floor(Math.random() * (a - 1)) + 1; // 1 to a-1
      }
    } else {
      // 7-8 years: sums up to 15, subtractions up to 15
      if (type === 'addition') {
        a = Math.floor(Math.random() * 8) + 3; // 3 to 10
        b = Math.floor(Math.random() * 6) + 2; // 2 to 7
      } else {
        a = Math.floor(Math.random() * 10) + 6; // 6 to 15
        b = Math.floor(Math.random() * (a - 2)) + 1;
      }
    }

    setNumA(a);
    setNumB(b);

    const correctAnswer = type === 'addition' ? a + b : a - b;
    // Generate 4 plausible distinct answer choices
    const choices = new Set<number>([correctAnswer]);
    while (choices.size < 4) {
      const delta = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
      const fake = correctAnswer + delta;
      if (fake >= 0 && fake !== correctAnswer) {
        choices.add(fake);
      }
    }
    setOptions(Array.from(choices).sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateNewProblem(operationType);
  }, [operationType, ageGroup]);

  const correctAnswer = operationType === 'addition' ? numA + numB : numA - numB;

  const handleSelectAnswer = (ans: number) => {
    if (feedback === 'success') return;
    setSelectedAnswer(ans);

    if (ans === correctAnswer) {
      sound.playSuccess();
      setFeedback('success');
      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      setFeedbackText(praise);
      onEarnReward(1, 2);

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback gracefully
      }
    } else {
      sound.playGentleRetry();
      setFeedback('retry');
      const retry = RETRY_MESSAGES[Math.floor(Math.random() * RETRY_MESSAGES.length)];
      setFeedbackText(retry);
    }
  };

  const toggleCountFruitA = (idx: number) => {
    sound.playPop();
    setCountedA((prev) => 
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleCountFruitB = (idx: number) => {
    sound.playPop();
    setCountedB((prev) => 
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Top Controls: Addition vs Subtraction + Fruit Chooser */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-amber-200 clay-card flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Mode Toggle */}
        <div className="flex items-center gap-2 bg-amber-100 p-1.5 rounded-2xl w-full md:w-auto">
          <button
            onClick={() => {
              sound.playPop();
              setOperationType('addition');
            }}
            className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
              operationType === 'addition'
                ? 'bg-rose-500 text-white shadow-md scale-102'
                : 'text-amber-900 hover:text-amber-950'
            }`}
          >
            <span className="text-xl">➕</span>
            <span>Sumar (Juntar)</span>
          </button>
          <button
            onClick={() => {
              sound.playPop();
              setOperationType('subtraction');
            }}
            className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
              operationType === 'subtraction'
                ? 'bg-sky-500 text-white shadow-md scale-102'
                : 'text-amber-900 hover:text-amber-950'
            }`}
          >
            <span className="text-xl">➖</span>
            <span>Restar (Quitar)</span>
          </button>
        </div>

        {/* Fruit Picker for Touch Counting */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar justify-center">
          <span className="text-xs font-bold text-amber-800 mr-1 hidden sm:inline">Objetos:</span>
          {COUNTING_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                sound.playPop();
                setSelectedFruit(item);
              }}
              className={`w-10 h-10 rounded-2xl text-xl flex items-center justify-center transition-all cursor-pointer ${
                selectedFruit.id === item.id
                  ? 'bg-amber-400 border-2 border-amber-600 scale-110 shadow-md'
                  : 'bg-amber-50 hover:bg-amber-100 border border-amber-200'
              }`}
              title={item.name}
            >
              {item.emoji}
            </button>
          ))}
        </div>

      </div>

      {/* Main Interactive Calculation Board */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
        
        {/* Child guidance banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-bold">
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>¡Toca cada {selectedFruit.name.toLowerCase()} para contarlas con tu dedito!</span>
        </div>

        {/* Large Equation Display */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 text-3xl sm:text-5xl font-extrabold text-amber-950">
          <div className="px-4 py-2 rounded-2xl bg-amber-100/70 border-2 border-amber-300">
            {numA}
          </div>
          <span className="text-amber-500 font-black">
            {operationType === 'addition' ? '+' : '−'}
          </span>
          <div className="px-4 py-2 rounded-2xl bg-amber-100/70 border-2 border-amber-300">
            {numB}
          </div>
          <span className="text-amber-500 font-black">=</span>
          <div className="px-5 py-2 rounded-2xl bg-amber-500 text-white border-2 border-amber-600 min-w-16 shadow-inner">
            {feedback === 'success' ? correctAnswer : '?'}
          </div>
        </div>

        {/* Visual Concrete Counting Stage (Bruner Enactive-Iconic Representation) */}
        <div className="p-6 rounded-3xl bg-amber-50/60 border-2 border-dashed border-amber-300 min-h-48 flex flex-col md:flex-row items-center justify-center gap-6">
          
          {/* Group A */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              Primer Grupo ({numA})
            </span>
            <div className="flex flex-wrap justify-center gap-2.5 max-w-xs">
              {Array.from({ length: numA }).map((_, idx) => {
                const isCounted = countedA.includes(idx);
                return (
                  <button
                    key={`a-${idx}`}
                    onClick={() => toggleCountFruitA(idx)}
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl text-3xl sm:text-4xl flex items-center justify-center transition-all cursor-pointer clay-button ${
                      isCounted 
                        ? 'bg-amber-200 border-2 border-amber-500 scale-105' 
                        : 'bg-white border-2 border-amber-200 hover:scale-105'
                    }`}
                  >
                    <span>{selectedFruit.emoji}</span>
                    {isCounted && (
                      <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-extrabold flex items-center justify-center shadow-md border border-white">
                        {countedA.indexOf(idx) + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Operator Visual Separator */}
          <div className="w-12 h-12 rounded-full bg-amber-200 border-2 border-amber-400 flex items-center justify-center text-2xl font-black text-amber-800 shrink-0">
            {operationType === 'addition' ? '+' : '−'}
          </div>

          {/* Group B (In addition: items to add. In subtraction: items taken away/eaten) */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              {operationType === 'addition' ? `Segundo Grupo (+${numB})` : `Quitamos (−${numB})`}
            </span>
            <div className="flex flex-wrap justify-center gap-2.5 max-w-xs">
              {Array.from({ length: numB }).map((_, idx) => {
                const isCounted = countedB.includes(idx);
                return (
                  <button
                    key={`b-${idx}`}
                    onClick={() => toggleCountFruitB(idx)}
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl text-3xl sm:text-4xl flex items-center justify-center transition-all cursor-pointer clay-button ${
                      operationType === 'subtraction'
                        ? 'bg-rose-50 border-2 border-rose-300 opacity-80'
                        : isCounted
                        ? 'bg-amber-200 border-2 border-amber-500 scale-105'
                        : 'bg-white border-2 border-amber-200 hover:scale-105'
                    }`}
                  >
                    <span>{selectedFruit.emoji}</span>
                    {operationType === 'subtraction' ? (
                      <span className="absolute inset-0 flex items-center justify-center text-rose-600 font-extrabold text-2xl bg-white/40 rounded-2xl">
                        ✕
                      </span>
                    ) : isCounted && (
                      <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-extrabold flex items-center justify-center shadow-md border border-white">
                        {numA + countedB.indexOf(idx) + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Pedagogical helper caption */}
        <p className="text-sm font-semibold text-amber-900/80">
          {operationType === 'addition' 
            ? `Tenemos ${numA} ${selectedFruit.name.toLowerCase()} y agregamos ${numB} más. ¿Cuántas hay en total?` 
            : `Teníamos ${numA} ${selectedFruit.name.toLowerCase()} y nos comimos ${numB}. ¿Cuántas nos quedan?`}
        </p>

        {/* Answer Options Grid (Giant, colorful, touch-friendly buttons) */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-extrabold text-amber-800 uppercase tracking-wider block">
            Elige la respuesta correcta:
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {options.map((option) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === correctAnswer;

              let btnStyle = 'bg-white text-amber-950 border-3 border-amber-300 hover:border-amber-500 hover:bg-amber-50';
              if (isSelected && isCorrect) {
                btnStyle = 'bg-emerald-500 text-white border-3 border-emerald-600 shadow-lg scale-105';
              } else if (isSelected && !isCorrect) {
                btnStyle = 'bg-rose-100 text-rose-950 border-3 border-rose-400 animate-shake-soft';
              }

              return (
                <button
                  key={option}
                  onClick={() => handleSelectAnswer(option)}
                  disabled={feedback === 'success'}
                  className={`py-4 sm:py-5 px-4 rounded-3xl text-3xl sm:text-4xl font-extrabold transition-all cursor-pointer clay-button ${btnStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback Section (Immediate pedagogical reinforcement) */}
        {feedback && (
          <div className="pt-2 animate-fade-in">
            {feedback === 'success' ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-xl mx-auto shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl shrink-0 shadow-md">
                    ⭐
                  </div>
                  <div className="text-left">
                    <h4 className="font-extrabold text-base text-emerald-900">
                      {feedbackText}
                    </h4>
                    <p className="text-xs font-semibold text-emerald-700">
                      ¡Ganaste +1 Estrella ⭐ y +2 Monedas 🪙!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sound.playPop();
                    generateNewProblem();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 shrink-0"
                >
                  <span>¡Siguiente reto!</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-xl mx-auto shadow-sm">
                <div className="flex items-center gap-3 text-left">
                  <div className="text-2xl animate-gentle-wiggle">
                    🤗
                  </div>
                  <p className="text-sm font-bold text-amber-900">
                    {feedbackText}
                  </p>
                </div>
                <button
                  onClick={() => {
                    sound.playPop();
                    setSelectedAnswer(null);
                    setFeedback(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm cursor-pointer shrink-0"
                >
                  Intentar de nuevo
                </button>
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};

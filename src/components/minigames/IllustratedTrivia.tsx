import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../../utils/sound';
import { AgeGroup, PRAISE_MESSAGES, RETRY_MESSAGES } from '../../types/math';
import { Sparkles, ArrowRight, Lightbulb, Check } from 'lucide-react';

interface IllustratedTriviaProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

interface TriviaStory {
  id: number;
  character: string;
  scenario: string;
  itemsIllustration: string[];
  options: { number: number; label: string; icon: string }[];
  correct: number;
  explanation: string;
}

export const IllustratedTrivia: React.FC<IllustratedTriviaProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const stories: TriviaStory[] = ageGroup === '4-6' ? [
    {
      id: 1,
      character: '🐰 Conejito Blas',
      scenario: 'Blas tenía 3 ricas zanahorias 🥕 y encontró 2 más en el huerto. ¿Cuántas zanahorias tiene ahora?',
      itemsIllustration: ['🥕', '🥕', '🥕', '➕', '🥕', '🥕'],
      options: [
        { number: 4, label: '4 zanahorias', icon: '🥕' },
        { number: 5, label: '5 zanahorias', icon: '🥕' },
        { number: 6, label: '6 zanahorias', icon: '🥕' },
      ],
      correct: 5,
      explanation: '¡Exacto! 3 zanahorias más 2 zanahorias son 5 zanahorias.'
    },
    {
      id: 2,
      character: '🎈 Fiesta de Cumpleaños',
      scenario: 'Había 6 globos de colores flotando 🎈. El viento sopló y se volaron 2. ¿Cuántos quedaron?',
      itemsIllustration: ['🎈', '🎈', '🎈', '🎈', '💨', '🎈', '🎈'],
      options: [
        { number: 3, label: '3 globos', icon: '🎈' },
        { number: 4, label: '4 globos', icon: '🎈' },
        { number: 5, label: '5 globos', icon: '🎈' },
      ],
      correct: 4,
      explanation: '¡Muy bien! 6 globos menos 2 que volaron = 4 globos.'
    },
    {
      id: 3,
      character: '🦆 Patitos en el Lago',
      scenario: '2 patitos nadaban felices 🦆. Luego llegaron 3 patitos más a nadar con ellos. ¿Cuántos patos hay?',
      itemsIllustration: ['🦆', '🦆', '🌊', '🦆', '🦆', '🦆'],
      options: [
        { number: 4, label: '4 patitos', icon: '🦆' },
        { number: 5, label: '5 patitos', icon: '🦆' },
        { number: 6, label: '6 patitos', icon: '🦆' },
      ],
      correct: 5,
      explanation: '¡Brillante! 2 patos + 3 patos = 5 patitos nadando.'
    }
  ] : [
    {
      id: 1,
      character: '🏴‍☠️ Pirata Barbanegra',
      scenario: 'El pirata tenía 12 monedas de oro 🪙 en su cofre y regaló 5 monedas a su tripulación. ¿Cuántas le quedan?',
      itemsIllustration: ['🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙', '🪙'],
      options: [
        { number: 6, label: '6 monedas', icon: '🪙' },
        { number: 7, label: '7 monedas', icon: '🪙' },
        { number: 8, label: '8 monedas', icon: '🪙' },
      ],
      correct: 7,
      explanation: '¡Genial! 12 monedas − 5 monedas = 7 monedas en el cofre.'
    },
    {
      id: 2,
      character: '🐿️ Ardilla Curiosa',
      scenario: 'La ardilla guarda 3 nueces en cada uno de sus 4 escondites secretos. ¿Cuántas nueces guardó en total?',
      itemsIllustration: ['🥜', '🥜', '🥜', '🌳', '🥜', '🥜', '🥜', '🌳', '🥜', '🥜', '🥜'],
      options: [
        { number: 9, label: '9 nueces', icon: '🥜' },
        { number: 12, label: '12 nueces', icon: '🥜' },
        { number: 14, label: '14 nueces', icon: '🥜' },
      ],
      correct: 12,
      explanation: '¡Perfecto! 4 escondites × 3 nueces = 12 nueces para el invierno.'
    },
    {
      id: 3,
      character: '🍕 Fiesta de Pizza',
      scenario: 'Tenemos 8 rebanadas de pizza 🍕 y queremos repartirlas en partes iguales entre 4 amigos. ¿Cuántas a cada uno?',
      itemsIllustration: ['🍕', '🍕', '🍕', '🍕', '🍕', '🍕', '🍕', '🍕'],
      options: [
        { number: 2, label: '2 rebanadas', icon: '🍕' },
        { number: 3, label: '3 rebanadas', icon: '🍕' },
        { number: 4, label: '4 rebanadas', icon: '🍕' },
      ],
      correct: 2,
      explanation: '¡Reparto justo! 8 rebanadas ÷ 4 amigos = 2 rebanadas para cada amigo.'
    }
  ];

  const current = stories[currentIndex % stories.length];

  const handleSelect = (ans: number) => {
    if (feedback === 'success') return;
    setSelectedAns(ans);

    if (ans === current.correct) {
      sound.playSuccess();
      setFeedback('success');
      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      setFeedbackMsg(praise);
      onEarnReward(2, 3);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {}
    } else {
      sound.playGentleRetry();
      setFeedback('retry');
      const retry = RETRY_MESSAGES[Math.floor(Math.random() * RETRY_MESSAGES.length)];
      setFeedbackMsg(retry);
    }
  };

  const handleNext = () => {
    sound.playPop();
    setCurrentIndex((prev) => (prev + 1) % stories.length);
    setSelectedAns(null);
    setFeedback(null);
    setFeedbackMsg('');
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
      
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Cuentos Matemáticos & Trivia Ilustrada</span>
        </div>
        <h3 className="text-2xl font-black text-amber-950">
          {current.character}
        </h3>
      </div>

      {/* Story Description Card */}
      <div className="p-6 rounded-3xl bg-amber-50/80 border-2 border-amber-200 text-left max-w-xl mx-auto space-y-4 shadow-sm">
        <p className="text-base sm:text-lg font-bold text-amber-950 leading-relaxed text-center sm:text-left">
          {current.scenario}
        </p>

        {/* Visual objects strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-amber-200/80">
          {current.itemsIllustration.map((it, idx) => (
            <span
              key={idx}
              onClick={() => sound.playPop()}
              className="text-2xl sm:text-3xl hover:scale-125 transition-transform cursor-pointer"
            >
              {it}
            </span>
          ))}
        </div>
      </div>

      {/* Multiple Choice Illustrated Buttons */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-extrabold text-amber-800 uppercase tracking-wider block">
          Toca la respuesta ilustrada:
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto">
          {current.options.map((opt) => {
            const isSelected = selectedAns === opt.number;
            const isCorrect = opt.number === current.correct;

            let btnStyle = 'bg-white text-amber-950 border-3 border-amber-200 hover:border-amber-400 hover:bg-amber-50';
            if (isSelected && isCorrect) {
              btnStyle = 'bg-emerald-500 text-white border-3 border-emerald-600 shadow-lg scale-102';
            } else if (isSelected && !isCorrect) {
              btnStyle = 'bg-rose-100 text-rose-950 border-3 border-rose-400 animate-shake-soft';
            }

            return (
              <button
                key={opt.number}
                onClick={() => handleSelect(opt.number)}
                disabled={feedback === 'success'}
                className={`p-4 rounded-3xl transition-all cursor-pointer clay-button flex flex-col items-center gap-2 ${btnStyle}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-100/60 flex items-center justify-center text-3xl">
                  {opt.icon}
                </div>
                <span className="text-3xl font-black">{opt.number}</span>
                <span className="text-xs font-bold leading-tight">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback banner */}
      {feedback && (
        <div className="pt-2 animate-fade-in">
          {feedback === 'success' ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-lg mx-auto shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl">⭐</span>
                <div className="text-left">
                  <h4 className="font-extrabold text-base text-emerald-900">{feedbackMsg}</h4>
                  <p className="text-xs font-semibold text-emerald-700">{current.explanation}</p>
                </div>
              </div>
              <button
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 shrink-0"
              >
                <span>¡Siguiente Cuento!</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 max-w-sm mx-auto">
              <p className="text-xs sm:text-sm font-bold text-amber-900">
                {feedbackMsg}
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

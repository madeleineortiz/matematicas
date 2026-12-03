import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../../utils/sound';
import { AgeGroup } from '../../types/math';
import { Sparkles, Check, ArrowRight, RotateCcw } from 'lucide-react';

interface DragDropMatchProps {
  ageGroup: AgeGroup;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

interface DraggableItem {
  id: string;
  expression: string;
  targetValue: number;
}

interface Basket {
  id: number;
  value: number;
  color: string;
  bgColor: string;
  items: DraggableItem[];
}

export const DragDropMatch: React.FC<DragDropMatchProps> = ({
  ageGroup,
  onEarnReward,
}) => {
  const [baskets, setBaskets] = useState<Basket[]>([]);
  const [availableItems, setAvailableItems] = useState<DraggableItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<DraggableItem | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const setupLevel = () => {
    sound.playPop();
    setSelectedItem(null);
    setIsCompleted(false);
    setFeedbackError(null);

    // Target basket values
    const targetValues = ageGroup === '4-6' ? [4, 6, 8] : [10, 12, 15];

    const initialBaskets: Basket[] = [
      { id: 1, value: targetValues[0], color: 'border-rose-400 text-rose-950', bgColor: 'bg-rose-50', items: [] },
      { id: 2, value: targetValues[1], color: 'border-amber-400 text-amber-950', bgColor: 'bg-amber-50', items: [] },
      { id: 3, value: targetValues[2], color: 'border-emerald-400 text-emerald-950', bgColor: 'bg-emerald-50', items: [] },
    ];

    let itemsPool: DraggableItem[] = [];
    if (ageGroup === '4-6') {
      itemsPool = [
        { id: 'item-1', expression: '2 + 2', targetValue: 4 },
        { id: 'item-2', expression: '3 + 1', targetValue: 4 },
        { id: 'item-3', expression: '3 + 3', targetValue: 6 },
        { id: 'item-4', expression: '5 + 1', targetValue: 6 },
        { id: 'item-5', expression: '4 + 4', targetValue: 8 },
        { id: 'item-6', expression: '6 + 2', targetValue: 8 },
      ];
    } else {
      itemsPool = [
        { id: 'item-1', expression: '6 + 4', targetValue: 10 },
        { id: 'item-2', expression: '2 × 5', targetValue: 10 },
        { id: 'item-3', expression: '8 + 4', targetValue: 12 },
        { id: 'item-4', expression: '3 × 4', targetValue: 12 },
        { id: 'item-5', expression: '10 + 5', targetValue: 15 },
        { id: 'item-6', expression: '3 × 5', targetValue: 15 },
      ];
    }

    setBaskets(initialBaskets);
    setAvailableItems(itemsPool.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    setupLevel();
  }, [ageGroup]);

  // Handle direct item placement (either via drag & drop or tap-to-select then tap basket)
  const depositItemInBasket = (item: DraggableItem, basketId: number) => {
    const basket = baskets.find((b) => b.id === basketId);
    if (!basket) return;

    if (item.targetValue === basket.value) {
      sound.playSuccess();
      setFeedbackError(null);

      // Add to basket
      setBaskets((prev) =>
        prev.map((b) =>
          b.id === basketId ? { ...b, items: [...b.items, item] } : b
        )
      );

      // Remove from pool
      const remaining = availableItems.filter((i) => i.id !== item.id);
      setAvailableItems(remaining);
      setSelectedItem(null);

      if (remaining.length === 0) {
        setIsCompleted(true);
        sound.playFanfare();
        onEarnReward(3, 6);
        try {
          confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
        } catch {}
      }
    } else {
      sound.playGentleRetry();
      setFeedbackError(`¡Casi! ${item.expression} da ${item.targetValue}, no ${basket.value}. ¡Prueba otra canasta!`);
    }
  };

  // Drag handlers
  const handleDragStart = (e: React.DragEvent, item: DraggableItem) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item));
  };

  const handleDropOnBasket = (e: React.DragEvent, basketId: number) => {
    e.preventDefault();
    try {
      const data = e.dataTransfer.getData('text/plain');
      if (data) {
        const item: DraggableItem = JSON.parse(data);
        depositItemInBasket(item, basketId);
      }
    } catch {}
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card text-center space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Arrastrar y Soltar / Tocar para Emparejar</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-amber-950">
            Guarda cada operación en la canasta con su resultado
          </h3>
        </div>

        <button
          onClick={setupLevel}
          className="p-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors shadow-sm cursor-pointer"
          title="Reiniciar Juego"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 py-2 px-4 rounded-2xl border border-amber-200 inline-block">
        👉 Toca una tarjeta y luego toca la canasta correcta (o arrástrala con el ratón).
      </p>

      {/* Available items to sort */}
      <div className="p-5 rounded-3xl bg-amber-50/70 border-2 border-dashed border-amber-300 min-h-24">
        <span className="text-xs font-bold text-amber-800 block mb-3 uppercase tracking-wide">
          Tarjetas por clasificar ({availableItems.length} restantes):
        </span>

        {availableItems.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            {availableItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  onClick={() => {
                    sound.playPop();
                    setSelectedItem(isSelected ? null : item);
                  }}
                  className={`px-5 py-3 rounded-2xl text-xl sm:text-2xl font-black cursor-grab active:cursor-grabbing transition-all select-none clay-button ${
                    isSelected
                      ? 'bg-amber-500 text-white scale-110 shadow-lg border-2 border-amber-700 animate-pulse-subtle'
                      : 'bg-white text-amber-950 border-2 border-amber-300 hover:border-amber-500 hover:scale-105'
                  }`}
                >
                  {item.expression}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm font-bold text-emerald-700 flex items-center justify-center gap-2">
            <Check className="w-5 h-5 stroke-[3]" /> ¡Todas las tarjetas están en su lugar!
          </p>
        )}
      </div>

      {/* Target Baskets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {baskets.map((basket) => (
          <div
            key={basket.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDropOnBasket(e, basket.id)}
            onClick={() => {
              if (selectedItem) {
                depositItemInBasket(selectedItem, basket.id);
              }
            }}
            className={`p-5 rounded-3xl border-3 ${basket.color} ${basket.bgColor} transition-all cursor-pointer flex flex-col items-center justify-between min-h-48 shadow-sm hover:scale-102 ${
              selectedItem ? 'ring-4 ring-amber-300/50' : ''
            }`}
          >
            <div className="text-center space-y-1">
              <span className="text-4xl block animate-soft-bounce">🧺</span>
              <span className="text-xs font-bold uppercase tracking-wider block">Canasta del</span>
              <span className="text-4xl font-black block">{basket.value}</span>
            </div>

            {/* Collected items inside this basket */}
            <div className="w-full mt-3 pt-3 border-t border-amber-200/60 flex flex-wrap gap-1.5 justify-center min-h-10">
              {basket.items.map((it) => (
                <span
                  key={it.id}
                  className="px-2.5 py-1 rounded-xl bg-white border border-amber-300 text-xs font-black shadow-xs"
                >
                  {it.expression} ✓
                </span>
              ))}
              {basket.items.length === 0 && (
                <span className="text-xs font-medium text-slate-500 italic">
                  Suelta aquí tarjetas que sumen {basket.value}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Feedback message */}
      {feedbackError && (
        <div className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 text-xs sm:text-sm font-bold max-w-md mx-auto animate-shake-soft">
          {feedbackError}
        </div>
      )}

      {/* Completion Trophy Card */}
      {isCompleted && (
        <div className="p-6 rounded-3xl bg-emerald-50 border-3 border-emerald-400 text-emerald-950 max-w-md mx-auto space-y-3 animate-fade-in shadow-md">
          <span className="text-5xl block animate-soft-bounce">🎉</span>
          <h4 className="text-2xl font-black text-emerald-900">
            ¡Organización Matemática Perfecta!
          </h4>
          <p className="text-sm font-semibold text-emerald-700">
            Colocaste cada operación en su canasta justa. Ganaste +3 Estrellas ⭐ y +6 Monedas 🪙.
          </p>
          <button
            onClick={setupLevel}
            className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md cursor-pointer transition-transform hover:scale-105"
          >
            Jugar otra ronda
          </button>
        </div>
      )}

    </div>
  );
};

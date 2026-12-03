import React from 'react';
import { X, Sparkles, Check } from 'lucide-react';
import { AVATARS, ChildAvatar } from '../types/math';
import { sound } from '../utils/sound';

interface AvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAvatar: ChildAvatar;
  onSelectAvatar: (avatar: ChildAvatar) => void;
}

export const AvatarModal: React.FC<AvatarModalProps> = ({
  isOpen,
  onClose,
  currentAvatar,
  onSelectAvatar,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/40 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-300 relative text-amber-950 transform transition-all scale-100"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            sound.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            ¡Elige a tu Compañero de Aventuras!
          </div>
          <h2 className="text-2xl font-extrabold text-amber-900">
            ¿Quién jugará hoy contigo?
          </h2>
          <p className="text-sm text-amber-700 mt-1">
            Cada amiguito tiene una personalidad mágica para aprender matemáticas.
          </p>
        </div>

        {/* Avatar Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          {AVATARS.map((avatar) => {
            const isSelected = avatar.id === currentAvatar.id;
            return (
              <button
                key={avatar.id}
                onClick={() => {
                  sound.playPop();
                  sound.playSparkle();
                  onSelectAvatar(avatar);
                }}
                className={`flex flex-col items-center p-3 rounded-2xl transition-all border-2 text-center group cursor-pointer ${
                  isSelected
                    ? 'bg-amber-100/80 border-amber-500 scale-105 shadow-md'
                    : 'bg-amber-50/50 hover:bg-amber-100/50 border-amber-200 hover:scale-102'
                }`}
              >
                <div className="relative mb-2">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${avatar.bgGrad} flex items-center justify-center text-3xl shadow-inner border border-white/60 group-hover:scale-110 transition-transform`}>
                    {avatar.animal}
                  </div>
                  {isSelected && (
                    <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md border-2 border-white">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </div>
                <span className="font-bold text-sm text-amber-900 leading-tight">
                  {avatar.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Avatar Greeting Bubble */}
        <div className="p-4 rounded-2xl bg-amber-100/70 border border-amber-300 flex items-center gap-3">
          <div className="text-3xl shrink-0 animate-soft-bounce">
            {currentAvatar.animal}
          </div>
          <p className="text-xs sm:text-sm font-semibold text-amber-950 italic">
            "{currentAvatar.greeting}"
          </p>
        </div>

        {/* Done Button */}
        <div className="mt-5 text-center">
          <button
            onClick={() => {
              sound.playSuccess();
              onClose();
            }}
            className="w-full py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg transition-all clay-button border-b-4 border-amber-700"
          >
            ¡Listo, a jugar con {currentAvatar.name}!
          </button>
        </div>
      </div>
    </div>
  );
};

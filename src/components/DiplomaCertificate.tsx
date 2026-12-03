import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import { ChildAvatar, AgeGroup } from '../types/math';
import { Award, Printer, Sparkles, X, CheckCircle, Star, Heart, Trophy, Share2 } from 'lucide-react';

interface DiplomaCertificateProps {
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  ageGroup: AgeGroup;
  score: number;
  total: number;
  percentage: number;
  dateStr: string;
  avatar: ChildAvatar;
  onClose: () => void;
}

export const DiplomaCertificate: React.FC<DiplomaCertificateProps> = ({
  studentName,
  onUpdateStudentName,
  ageGroup,
  score,
  total,
  percentage,
  dateStr,
  avatar,
  onClose,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(studentName || 'Súper Campeón/a');

  const examTitle = ageGroup === '4-6' 
    ? 'Explorador de Números y Conteo Concreto (4 a 6 Años)' 
    : 'Maestría en Operaciones y Lógica Matemática (7 a 8 Años)';

  const handlePrint = () => {
    sound.playPop();
    window.print();
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      onUpdateStudentName(tempName.trim());
    }
    setIsEditingName(false);
  };

  const triggerCelebration = () => {
    sound.playFanfare();
    try {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FF007A', '#FFE600', '#00F0FF', '#7000FF', '#00FF66', '#FF7A00']
      });
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-amber-950/60 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:fixed print:inset-0">
      
      {/* Container modal */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-yellow-300 overflow-hidden my-auto print:border-none print:shadow-none print:max-w-none print:rounded-none">
        
        {/* Modal Controls Header (Hidden on print) */}
        <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 px-6 py-3 flex items-center justify-between border-b-2 border-amber-300 print:hidden">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-950 fill-yellow-200 animate-pulse-subtle" />
            <span className="font-extrabold text-amber-950 text-sm sm:text-base">
              ¡Felicidades! Calificación Aprobatoria Conseguida
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={triggerCelebration}
              className="px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-amber-900 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm hover:scale-105 cursor-pointer"
              title="¡Lluvia de confeti!"
            >
              <span>🎉 ¡Celebrar!</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm hover:scale-105 cursor-pointer"
              title="Imprimir Diploma para colgar en la pared"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Diploma</span>
            </button>
            <button
              onClick={() => {
                sound.playPop();
                onClose();
              }}
              className="p-1.5 rounded-xl bg-white/80 hover:bg-white text-amber-900 transition-colors cursor-pointer"
              aria-label="Cerrar diploma"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE DIPLOMA AREA */}
        <div id="diploma-print-area" className="p-4 sm:p-8 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 select-text">
          
          {/* Outer Multi-color Radiant Border (Bright & striking) */}
          <div className="relative rounded-3xl p-3 sm:p-5 bg-gradient-to-r from-pink-500 via-amber-400 via-emerald-400 via-cyan-400 to-purple-500 shadow-xl border-4 border-yellow-300">
            
            {/* Inner Golden Cream Canvas */}
            <div className="relative rounded-2xl bg-[#FFFDF7] p-6 sm:p-10 border-4 border-amber-300 text-center space-y-4 sm:space-y-6 overflow-hidden">
              
              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 text-2xl sm:text-3xl select-none animate-float-slow">🌟</div>
              <div className="absolute top-2 right-2 text-2xl sm:text-3xl select-none animate-float-slow">✨</div>
              <div className="absolute bottom-2 left-2 text-2xl sm:text-3xl select-none animate-float-slow">🎈</div>
              <div className="absolute bottom-2 right-2 text-2xl sm:text-3xl select-none animate-float-slow">🌈</div>

              {/* Top Header Badge */}
              <div className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-amber-950 font-black text-xs sm:text-sm shadow-md border-2 border-white tracking-widest uppercase">
                <span>⭐ PEQUESMAT · ACADEMIA MATEMÁTICA ⭐</span>
              </div>

              {/* Main Diploma Title */}
              <div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-orange-500 to-purple-600 drop-shadow-xs uppercase">
                  Diploma de Honor
                </h1>
                <p className="text-sm sm:text-base font-bold text-amber-800 tracking-wide mt-1">
                  AL MÉRITO Y EXCELENCIA MATEMÁTICA
                </p>
              </div>

              {/* Recipient Introduction */}
              <p className="text-sm sm:text-base font-medium text-amber-900">
                Se otorga con gran orgullo y felicitación a:
              </p>

              {/* Student Name Display / Edit Option */}
              <div className="max-w-md mx-auto my-2">
                {isEditingName ? (
                  <div className="flex items-center justify-center gap-2 print:hidden">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      placeholder="Escribe el nombre del niño/a"
                      className="px-4 py-2 rounded-2xl border-2 border-amber-400 font-black text-xl text-center text-amber-950 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 w-full"
                      autoFocus
                    />
                    <button
                      onClick={handleSaveName}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow cursor-pointer shrink-0"
                    >
                      Guardar
                    </button>
                  </div>
                ) : (
                  <div className="relative group">
                    <h2 
                      onClick={() => setIsEditingName(true)}
                      className="text-2xl sm:text-4xl font-black text-amber-950 underline decoration-wavy decoration-yellow-400 cursor-pointer hover:text-amber-700 transition-colors"
                      title="Haz clic para personalizar el nombre del niño/a"
                    >
                      {studentName || 'Súper Campeón/a'}
                    </h2>
                    <span className="block text-[11px] text-amber-700/80 font-bold mt-1 print:hidden">
                      ✏️ Toca el nombre para cambiarlo
                    </span>
                  </div>
                )}
              </div>

              {/* Achievement description */}
              <div className="max-w-xl mx-auto space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-amber-900 leading-relaxed">
                  Por haber demostrado dedicación, curiosidad y un brillante desempeño en el examen oficial de:
                </p>
                <div className="p-3 rounded-2xl bg-amber-100/70 border border-amber-300 font-extrabold text-sm sm:text-base text-amber-950 shadow-inner">
                  {examTitle}
                </div>
              </div>

              {/* Striking Score Seal & Stamp */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
                
                {/* Official Stamp Wax Badge */}
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-yellow-400 via-amber-300 to-yellow-500 border-4 border-amber-600 shadow-lg flex flex-col items-center justify-center p-2 transform rotate-3">
                  <div className="w-22 h-22 rounded-full border-2 border-dashed border-amber-700 flex flex-col items-center justify-center text-center">
                    <Trophy className="w-6 h-6 text-amber-900 mb-0.5" />
                    <span className="text-[10px] font-black uppercase text-amber-950 leading-tight">APROBADO</span>
                    <span className="text-base font-black text-rose-600 leading-tight">
                      {score}/{total}
                    </span>
                    <span className="text-[9px] font-bold text-amber-900">¡{percentage}%!</span>
                  </div>
                </div>

                {/* Companion Stamp */}
                <div className="flex items-center gap-3 bg-white/90 p-3.5 rounded-2xl border-2 border-amber-200 shadow-sm text-left">
                  <div className="text-4xl animate-soft-bounce">
                    {avatar.animal}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-700 block">Compañero Oficial</span>
                    <span className="font-extrabold text-sm text-amber-950">{avatar.name}</span>
                    <span className="text-[11px] text-emerald-600 font-bold block">✓ Acompañamiento Superado</span>
                  </div>
                </div>

              </div>

              {/* Signatures & Date Line */}
              <div className="pt-4 border-t-2 border-amber-200 grid grid-cols-2 gap-6 max-w-lg mx-auto text-center">
                <div>
                  <div className="font-serif italic font-bold text-amber-900 text-sm sm:text-base border-b border-amber-400 pb-1">
                    Profe Osito Toby 🐻
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-amber-700 uppercase tracking-wider block mt-1">
                    Pedagogía Infantil
                  </span>
                </div>

                <div>
                  <div className="font-serif italic font-bold text-amber-900 text-sm sm:text-base border-b border-amber-400 pb-1">
                    {dateStr}
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-amber-700 uppercase tracking-wider block mt-1">
                    Fecha de Graduación
                  </span>
                </div>
              </div>

              {/* Inspiring motto */}
              <p className="text-[11px] sm:text-xs font-bold text-amber-800 italic pt-1">
                "Las matemáticas son la música del pensamiento y el juego más divertido del mundo."
              </p>

            </div>

          </div>

        </div>

        {/* Footer print prompt (Hidden on print) */}
        <div className="p-4 bg-amber-50 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left print:hidden">
          <p className="text-xs font-semibold text-amber-800">
            💡 <strong>Consejo para la familia:</strong> Puedes imprimir este diploma en colores para decorar la habitación o pegarlo en la nevera con un imán para celebrar este gran logro.
          </p>
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm shadow-md flex items-center gap-2 cursor-pointer shrink-0 clay-button"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir en Hoja</span>
          </button>
        </div>

      </div>

    </div>
  );
};

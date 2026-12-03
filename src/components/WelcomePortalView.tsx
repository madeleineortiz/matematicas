import React, { useState } from 'react';
import { Sparkles, Play, Edit3, School, User, GraduationCap, Heart, Check, BookOpen, Star, Award, ShieldCheck } from 'lucide-react';
import { ChildAvatar, AgeGroup, AVATARS } from '../types/math';
import { sound } from '../utils/sound';

export interface WelcomePortalData {
  institutionName: string;
  gradeGroup: string;
  teacherName: string;
  welcomeMessage: string;
  subMessage: string;
  cycleYear: string;
}

interface WelcomePortalViewProps {
  portalData: WelcomePortalData;
  onUpdatePortalData: (data: WelcomePortalData) => void;
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  ageGroup: AgeGroup;
  onChangeAgeGroup: (age: AgeGroup) => void;
  currentAvatar: ChildAvatar;
  onSelectAvatar: (avatar: ChildAvatar) => void;
  onEnterPequesMat: () => void;
}

export const WelcomePortalView: React.FC<WelcomePortalViewProps> = ({
  portalData,
  onUpdatePortalData,
  studentName,
  onUpdateStudentName,
  ageGroup,
  onChangeAgeGroup,
  currentAvatar,
  onSelectAvatar,
  onEnterPequesMat,
}) => {
  const [isEditingData, setIsEditingData] = useState(false);
  const [formData, setFormData] = useState<WelcomePortalData>(portalData);
  const [localStudentName, setLocalStudentName] = useState(studentName);

  const handleSaveFormData = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();
    onUpdatePortalData(formData);
    onUpdateStudentName(localStudentName);
    setIsEditingData(false);
  };

  const handleEnter = () => {
    sound.playFanfare();
    if (localStudentName !== studentName) {
      onUpdateStudentName(localStudentName);
    }
    onEnterPequesMat();
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-amber-950 flex flex-col justify-between select-none relative overflow-x-hidden font-sans">
      
      {/* Decorative background clouds and shapes */}
      <div className="absolute top-4 left-6 text-4xl opacity-30 pointer-events-none animate-float-slow">☁️</div>
      <div className="absolute top-16 right-10 text-5xl opacity-30 pointer-events-none animate-float-slow" style={{ animationDelay: '1.2s' }}>☁️</div>
      <div className="absolute bottom-20 left-12 text-4xl opacity-20 pointer-events-none animate-float-slow">⭐</div>
      <div className="absolute bottom-16 right-16 text-4xl opacity-20 pointer-events-none animate-float-slow">✨</div>

      {/* Top Bar with School/Institution Badge & Config Trigger */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-2">
        <div className="flex items-center justify-between gap-4 bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-3xl border-2 border-amber-200 shadow-sm">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-2xl shadow-sm border border-amber-300">
              🏫
            </div>
            <div>
              <span className="text-xs font-black uppercase text-amber-600 tracking-wider block">
                {portalData.gradeGroup || 'Ciclo Escolar'} · {portalData.cycleYear || '2026'}
              </span>
              <h1 className="text-base sm:text-lg font-black text-amber-950 truncate max-w-xs sm:max-w-md">
                {portalData.institutionName || 'Centro Educativo Infantil'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playPop();
                setFormData(portalData);
                setLocalStudentName(studentName);
                setIsEditingData(true);
              }}
              className="px-3.5 py-2 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-all cursor-pointer hover:scale-105"
              title="Personalizar datos de la institución y del estudiante"
            >
              <Edit3 className="w-4 h-4 text-amber-700" />
              <span className="hidden sm:inline">Editar Datos de Inicio</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Welcome Hero Box */}
      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 my-auto">
        <div className="relative bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 clay-card shadow-2xl space-y-8 text-center">
          
          {/* Welcome Header */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-100 via-yellow-100 to-orange-100 border border-amber-300 text-amber-950 font-black text-xs sm:text-sm shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-600 animate-pulse-subtle" />
              <span>{portalData.gradeGroup || 'Educación Infantil & Primaria'} · Docente: {portalData.teacherName || 'Docente Responsable'}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-amber-950 tracking-tight leading-tight">
              {portalData.welcomeMessage || '¡Bienvenidos al Portal de PequesMat!'}
            </h2>

            <p className="text-base sm:text-xl font-semibold text-amber-800/90 max-w-2xl mx-auto leading-relaxed">
              {portalData.subMessage || 'Tu espacio mágico de matemáticas divertidas con frutas, animales, retos interactivos y diplomas oficiales.'}
            </p>
          </div>

          {/* Student Welcome & Setup Strip (Name input, Age selection, Avatar) */}
          <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-6 rounded-3xl border-3 border-amber-200 text-left space-y-6 max-w-3xl mx-auto shadow-inner">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              
              {/* Student Name */}
              <div className="md:col-span-7 space-y-2">
                <label className="block text-xs font-black uppercase text-amber-800 tracking-wider">
                  👤 ¿Quién va a jugar hoy? (Nombre del Estudiante):
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={localStudentName}
                    onChange={(e) => setLocalStudentName(e.target.value)}
                    placeholder="Escribe tu nombre aquí..."
                    className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-amber-300 text-amber-950 font-black text-lg focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
                  />
                  <span className="absolute right-3 top-3 text-xl">✏️</span>
                </div>
                <span className="text-[11px] font-bold text-amber-700/80 block">
                  Este nombre aparecerá en tu <strong>Diploma Oficial de Honor</strong> al aprobar tu examen.
                </span>
              </div>

              {/* Age Level Selector */}
              <div className="md:col-span-5 space-y-2">
                <label className="block text-xs font-black uppercase text-amber-800 tracking-wider">
                  🎯 Nivel por Edad:
                </label>
                <div className="grid grid-cols-2 gap-2 bg-white p-1 rounded-2xl border-2 border-amber-200">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      onChangeAgeGroup('4-6');
                    }}
                    className={`py-2 px-3 rounded-xl font-black text-xs transition-all cursor-pointer text-center ${
                      ageGroup === '4-6'
                        ? 'bg-amber-500 text-white shadow-sm scale-102'
                        : 'text-amber-900 hover:bg-amber-50'
                    }`}
                  >
                    4 a 6 Años
                    <span className="block text-[10px] opacity-80 font-normal">Conteo Concreto</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      onChangeAgeGroup('7-8');
                    }}
                    className={`py-2 px-3 rounded-xl font-black text-xs transition-all cursor-pointer text-center ${
                      ageGroup === '7-8'
                        ? 'bg-amber-500 text-white shadow-sm scale-102'
                        : 'text-amber-900 hover:bg-amber-50'
                    }`}
                  >
                    7 a 8 Años
                    <span className="block text-[10px] opacity-80 font-normal">Operaciones & Lógica</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Quick Avatar Friend Chooser */}
            <div className="pt-2 border-t border-amber-200 space-y-2">
              <span className="text-xs font-black uppercase text-amber-800 tracking-wider block">
                🐾 Elige a tu Compañero Animal:
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {AVATARS.map((av) => {
                  const isSelected = av.id === currentAvatar.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        sound.playPop();
                        onSelectAvatar(av);
                      }}
                      className={`p-2 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-100 border-amber-500 scale-105 shadow-md'
                          : 'bg-white hover:bg-amber-50 border-amber-200'
                      }`}
                    >
                      <span className="text-2xl sm:text-3xl animate-soft-bounce">{av.animal}</span>
                      <span className="text-[11px] font-bold text-amber-900 truncate max-w-full">
                        {av.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Quick Pillars of what they will find inside */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-center gap-2.5">
              <span className="text-2xl">🍎</span>
              <div>
                <span className="text-xs font-black text-rose-950 block">Sumas & Restas</span>
                <span className="text-[11px] text-rose-800 font-semibold">Conteo táctil con frutas</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center gap-2.5">
              <span className="text-2xl">🧺</span>
              <div>
                <span className="text-xs font-black text-indigo-950 block">Multiplicar & Repartir</span>
                <span className="text-[11px] text-indigo-800 font-semibold">Canastas y galletas</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5">
              <span className="text-2xl">🎡</span>
              <div>
                <span className="text-xs font-black text-emerald-950 block">4 Minijuegos</span>
                <span className="text-[11px] text-emerald-800 font-semibold">Ruleta, memorama y trivia</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-2.5">
              <span className="text-2xl">🎓</span>
              <div>
                <span className="text-xs font-black text-amber-950 block">Exámenes & Diplomas</span>
                <span className="text-[11px] text-amber-800 font-semibold">Imprimibles a color</span>
              </div>
            </div>
          </div>

          {/* Big Entrance Call-to-Action Button */}
          <div className="pt-4">
            <button
              onClick={handleEnter}
              className="w-full sm:w-auto px-10 py-5 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 text-white font-black text-xl sm:text-2xl shadow-xl clay-button border-b-6 border-emerald-800 cursor-pointer transition-transform hover:scale-105 inline-flex items-center justify-center gap-4 animate-pulse-subtle"
            >
              <span>🚀 ¡ENTRAR A PEQUESMAT!</span>
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg">
                →
              </span>
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-4 text-xs font-semibold text-amber-800/80">
        PequesMat · Plataforma Pedagógica Gamificada para 4 a 8 años · Enfoque CPA de Jerome Bruner
      </footer>

      {/* EDIT PORTAL DATA MODAL */}
      {isEditingData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-300 relative text-amber-950">
            
            <div className="flex items-center justify-between pb-3 border-b border-amber-200 mb-4">
              <div className="flex items-center gap-2">
                <School className="w-5 h-5 text-amber-600" />
                <h3 className="text-lg font-black text-amber-950">
                  Configurar Datos de la Pantalla de Inicio
                </h3>
              </div>
              <button
                onClick={() => setIsEditingData(false)}
                className="p-1 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveFormData} className="space-y-3.5 text-left text-xs font-bold">
              <div>
                <label className="block text-amber-900 mb-1">Nombre de la Institución / Escuela / Jardín:</label>
                <input
                  type="text"
                  value={formData.institutionName}
                  onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                  placeholder="Ej. Colegio San Martín, Jardín Los Girasoles..."
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 font-semibold text-sm text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-amber-900 mb-1">Grado / Grupo / Salón:</label>
                  <input
                    type="text"
                    value={formData.gradeGroup}
                    onChange={(e) => setFormData({ ...formData, gradeGroup: e.target.value })}
                    placeholder="Ej. Preescolar B, 1° de Primaria..."
                    className="w-full px-3 py-2 rounded-xl border border-amber-300 font-semibold text-sm text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-amber-900 mb-1">Ciclo Escolar / Año:</label>
                  <input
                    type="text"
                    value={formData.cycleYear}
                    onChange={(e) => setFormData({ ...formData, cycleYear: e.target.value })}
                    placeholder="Ej. 2026..."
                    className="w-full px-3 py-2 rounded-xl border border-amber-300 font-semibold text-sm text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-amber-900 mb-1">Nombre del Docente o Facilitador:</label>
                <input
                  type="text"
                  value={formData.teacherName}
                  onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                  placeholder="Ej. Prof. Laura Morales, Profe Osito Toby..."
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 font-semibold text-sm text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-amber-900 mb-1">Título de Bienvenida:</label>
                <input
                  type="text"
                  value={formData.welcomeMessage}
                  onChange={(e) => setFormData({ ...formData, welcomeMessage: e.target.value })}
                  placeholder="Ej. ¡Bienvenidos al Rincón de Matemáticas Divertidas!"
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 font-semibold text-sm text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-amber-900 mb-1">Mensaje o Instrucciones para Familias / Niños:</label>
                <textarea
                  rows={2}
                  value={formData.subMessage}
                  onChange={(e) => setFormData({ ...formData, subMessage: e.target.value })}
                  placeholder="Descripción o mensaje motivador..."
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 font-semibold text-sm text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingData(false)}
                  className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold shadow-md transition-all cursor-pointer"
                >
                  Guardar Datos
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

import React from 'react';
import { NavigationTab, ChildAvatar, AgeGroup } from '../types/math';
import { sound } from '../utils/sound';
import { Sparkles, Trophy, Play, Star, Heart, Compass } from 'lucide-react';

interface HomeViewProps {
  onSelectTab: (tab: NavigationTab) => void;
  avatar: ChildAvatar;
  ageGroup: AgeGroup;
  stars: number;
  coins: number;
  streak: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectTab,
  avatar,
  ageGroup,
  stars,
  coins,
  streak,
}) => {
  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Hero Welcoming Banner with Generated 3D Art */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 p-6 md:p-8 shadow-xl border-4 border-amber-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Text & Primary Kid CTA */}
          <div className="lg:col-span-7 z-10 text-amber-950 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs font-bold text-amber-900 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-400" />
              <span>Nivel Adaptado para {ageGroup === '4-6' ? '4 a 6 años (Conteo inicial)' : '7 a 8 años (Operaciones)'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-amber-950 leading-tight">
              ¡Aprender Matemáticas es una Gran Fiesta!
            </h1>

            <p className="text-base sm:text-lg font-medium text-amber-900/90 max-w-xl">
              ¡Hola! {avatar.name} {avatar.animal} te da la bienvenida a este mundo lleno de frutas, animalitos, ruletas de la suerte y cofres secretos.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  sound.playSuccess();
                  onSelectTab('operations');
                }}
                className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-lg shadow-lg clay-button border-b-4 border-emerald-700 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>¡Empezar a Jugar!</span>
              </button>

              <button
                onClick={() => {
                  sound.playPop();
                  onSelectTab('minigames');
                }}
                className="flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white hover:bg-amber-50 text-amber-900 font-extrabold text-base shadow-md clay-button border-b-4 border-amber-300 cursor-pointer"
              >
                <span>🎡 Ruleta y Juegos</span>
              </button>
            </div>
          </div>

          {/* Hero Banner Visual Slot */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-video sm:aspect-auto sm:h-64 rounded-2xl overflow-hidden border-4 border-white/90 shadow-2xl bg-amber-200">
              <img
                src="/src/assets/images/hero_math_adventure_1792615981721.jpg"
                alt="Aventura Matemática con animalitos y números sonrientes"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </section>

      {/* Teacher Bear Companion & Progress Summary Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Mascot Advice Card */}
        <div className="md:col-span-2 bg-white rounded-3xl p-5 border-2 border-amber-200 clay-card flex flex-col sm:flex-row items-center gap-5">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border-2 border-amber-300 shadow-md bg-amber-50">
            <img
              src="/src/assets/images/mascot_teacher_bear_1792615981943.jpg"
              alt="Profesor Osito Toby"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                Consejo del Profe Osito
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-amber-950">
              "No te preocupes por equivocarte, ¡así aprende el cerebro!"
            </h3>
            <p className="text-sm text-amber-800">
              En PequesMat puedes tocar cada fruta, contarlas una por una y divertirte a tu propio ritmo. Cada intento te acerca a una nueva medalla.
            </p>
          </div>
        </div>

        {/* Daily Motivation Meter */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-5 border-2 border-amber-200 clay-card flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              Tu Energía de Hoy
            </span>
            <span className="text-2xl animate-gentle-wiggle">⚡</span>
          </div>

          <div className="space-y-2 my-2">
            <div className="flex justify-between text-xs font-bold text-amber-900">
              <span>Reto Diario:</span>
              <span>1 de 3 completado</span>
            </div>
            <div className="w-full bg-amber-200 h-3.5 rounded-full overflow-hidden p-0.5">
              <div 
                className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (stars % 10) * 10 + 20)}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => {
              sound.playPop();
              onSelectTab('daily');
            }}
            className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition-all text-center cursor-pointer"
          >
            Completar Reto de Hoy (+3 ⭐)
          </button>
        </div>

      </section>

      {/* Main Educational Modules (Giant Colorful Cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-amber-950">
              Explora las Zonas de Juego
            </h2>
            <p className="text-sm text-amber-700">
              Toca una tarjeta para empezar a jugar y ganar estrellas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Module 1: Sumas y Restas */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('operations');
            }}
            className="group bg-white rounded-3xl p-6 border-2 border-rose-200 hover:border-rose-400 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                🍎
              </div>
              <h3 className="text-xl font-extrabold text-rose-950 group-hover:text-rose-600 transition-colors">
                Sumas y Restas con Frutas
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Cuenta deliciosas manzanas, plátanos y fresas. Toca cada una para ver cómo se suman y qué pasa cuando comemos algunas.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-rose-100">
              <span className="text-xs font-bold text-rose-700">Nivel Visual & Concreto</span>
              <span className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

          {/* Module 2: Multiplicación y Repartos */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('groups');
            }}
            className="group bg-white rounded-3xl p-6 border-2 border-indigo-200 hover:border-indigo-400 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                🧺
              </div>
              <h3 className="text-xl font-extrabold text-indigo-950 group-hover:text-indigo-600 transition-colors">
                Multiplicar y Repartir
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Descubre cómo multiplicar mediante canastas mágicas y reparte galletitas de forma justa entre amigos con divisiones lógicas.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-indigo-100">
              <span className="text-xs font-bold text-indigo-700">Agrupaciones y Repartos</span>
              <span className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

          {/* Module 3: Minijuegos Divertidos */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('minigames');
            }}
            className="group bg-white rounded-3xl p-6 border-2 border-emerald-200 hover:border-emerald-400 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                🎡
              </div>
              <h3 className="text-xl font-extrabold text-emerald-950 group-hover:text-emerald-600 transition-colors">
                Ruleta, Memorama y Trivia
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Gira la ruleta mágica animada, empareja tarjetas en el memorama y arrastra respuestas correctas a las canastas.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-emerald-100">
              <span className="text-xs font-bold text-emerald-700">4 Minijuegos Interactivos</span>
              <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

          {/* Module 4: Retos Diarios */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('daily');
            }}
            className="group bg-white rounded-3xl p-6 border-2 border-amber-200 hover:border-amber-400 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                ⚡
              </div>
              <h3 className="text-xl font-extrabold text-amber-950 group-hover:text-amber-600 transition-colors">
                Retos Diarios Relámpago
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Desafíos breves con un reloj amigable que premia tu constancia sin ninguna prisa ni ansiedad.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-amber-100">
              <span className="text-xs font-bold text-amber-700">Racha y Desafío Diario</span>
              <span className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

          {/* Module 5: Cofre y Recompensas */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('rewards');
            }}
            className="group bg-white rounded-3xl p-6 border-2 border-yellow-200 hover:border-yellow-400 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                🏆
              </div>
              <h3 className="text-xl font-extrabold text-yellow-950 group-hover:text-yellow-600 transition-colors">
                Cofres y Sala de Trofeos
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Abre cofres dorados, gana monedas mágicas y desbloquea medallas de honor por tus logros matemáticos.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-yellow-100">
              <span className="text-xs font-bold text-yellow-700">Tus Premios Desbloqueados</span>
              <span className="w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

          {/* Module 6: Exámenes y Diplomas Oficiales */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('exams');
            }}
            className="group bg-gradient-to-br from-amber-100/90 via-yellow-100 to-orange-100 rounded-3xl p-6 border-3 border-amber-400 hover:border-amber-500 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-yellow-400 to-amber-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-md border-2 border-white">
                🎓
              </div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-black uppercase tracking-wider mb-1">
                ¡Nuevo! Con Diploma
              </div>
              <h3 className="text-xl font-black text-amber-950 group-hover:text-amber-800 transition-colors">
                Exámenes & Diplomas de Honor
              </h3>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed font-medium">
                Presenta los exámenes para 4-6 años o 7-8 años. ¡Obtén tu diploma oficial con colores brillantes e imprímelo en casa!
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-amber-300/80">
              <span className="text-xs font-black text-amber-900">2 Niveles · Diploma Personalizado</span>
              <span className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

          {/* Module 7: Guía Pedagógica para Padres y Maestros */}
          <div 
            onClick={() => {
              sound.playPop();
              onSelectTab('pedagogy');
            }}
            className="group bg-white rounded-3xl p-6 border-2 border-sky-200 hover:border-sky-400 clay-card cursor-pointer transition-all hover:scale-102 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                📖
              </div>
              <h3 className="text-xl font-extrabold text-sky-950 group-hover:text-sky-600 transition-colors">
                Para Padres y Docentes
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Fundamentos pedagógicos basados en la progresión CPA de Bruner, refuerzo positivo sin frustración y video explicativo.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-sky-100">
              <span className="text-xs font-bold text-sky-700">Metodología Educativa & Video</span>
              <span className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

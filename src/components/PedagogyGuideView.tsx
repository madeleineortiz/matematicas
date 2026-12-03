import React from 'react';
import { BookOpen, Sparkles, CheckCircle2, Heart, Award, HelpCircle } from 'lucide-react';
import { sound } from '../utils/sound';

export const PedagogyGuideView: React.FC = () => {
  return (
    <div className="space-y-8 pb-12 animate-fade-in max-w-4xl mx-auto">
      
      {/* Header banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
          <BookOpen className="w-3.5 h-3.5 text-amber-600" />
          <span>Guía Especializada para Padres, Madres y Educadores</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-amber-950">
          Fundamentos Pedagógicos y Gamificación Infantil
        </h2>
        <p className="text-sm sm:text-base text-amber-900/90 leading-relaxed">
          PequesMat fue diseñado meticulosamente combinando la psicología del desarrollo cognitivo infantil y el diseño de interacción lúdico sin estrés.
        </p>

        {/* Video Tutorial Card */}
        <div className="pt-4 border-t border-amber-200 mt-4">
          <div className="bg-amber-50 p-4 sm:p-6 rounded-2xl border border-amber-300 flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-56 shrink-0 aspect-[9/16] sm:aspect-video rounded-2xl overflow-hidden shadow-md border-2 border-amber-400 bg-black">
              <video
                src="/public/assets/aistudio/C_mo_Ense_ar_a_Sumar_Usando_el_Entorno_a730c496.mp4"
                controls
                className="w-full h-full object-contain"
              >
                Tu navegador no soporta el reproductor de video.
              </video>
            </div>
            <div className="space-y-2 text-left">
              <span className="text-xs font-black uppercase text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full inline-block">
                Video Didáctico Oficial
              </span>
              <h3 className="text-lg font-black text-amber-950">
                Cómo Enseñar a Sumar Usando el Entorno (Etapa Concreta)
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Descubre cómo evitar la frustración de memorizar símbolos en papel: usar 3 manzanas en la mesa y agregar 2 más, agrupar bloques por formas o saltar baldosas como una recta numérica viva.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Pillar 1: Modelo CPA de Bruner */}
        <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 clay-card space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl">
            🍎
          </div>
          <h3 className="text-lg font-black text-amber-950">
            1. Metodología CPA (Jerome Bruner)
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Los niños no aprenden matemáticas memorizando símbolos abstractos. PequesMat aplica la progresión en tres etapas:
          </p>
          <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
            <li><strong>Enactiva (Concreta):</strong> Tocar y contar objetos individuales (manzanas, plátanos) que reaccionan con sonido.</li>
            <li><strong>Icónica (Pictórica):</strong> Visualizar conjuntos en canastas, cajas y platos de amigos.</li>
            <li><strong>Simbólica (Abstracta):</strong> Asociar la imagen con los números y signos (<span className="font-mono">3 + 2 = 5</span>).</li>
          </ul>
        </div>

        {/* Pillar 2: Neuroeducación y Cero Ansiedad */}
        <div className="bg-white rounded-3xl p-6 border-2 border-emerald-200 clay-card space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl">
            ❤️
          </div>
          <h3 className="text-lg font-black text-emerald-950">
            2. Refuerzo Positivo y Libre de Ansiedad
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            El miedo al error es la principal causa de fobia a las matemáticas en la infancia temprana.
          </p>
          <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
            <li><strong>Error como oportunidad:</strong> En lugar de zumbidos estridentes o pantallas rojas punitivas, el sistema emite un suave acorde armónico descendente y mensajes afectuosos (<em>"¡Casi! ¡Vamos a contar juntos otra vez!"</em>).</li>
            <li><strong>Temporizador amigable:</strong> El reloj del reto diario premia la perseverancia sin restar vidas ni bloquear al niño.</li>
          </ul>
        </div>

        {/* Pillar 3: Desarrollo Cognitivo de Piaget */}
        <div className="bg-white rounded-3xl p-6 border-2 border-indigo-200 clay-card space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl">
            🧠
          </div>
          <h3 className="text-lg font-black text-indigo-950">
            3. Etapas de Jean Piaget (4 a 8 Años)
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Se respeta el paso de la etapa <em>Preoperacional</em> a las <em>Operaciones Concretas</em>:
          </p>
          <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
            <li><strong>4 a 6 años:</strong> Enfoque en correspondencia biunívoca (1 a 1), noción de cantidad y subitización (reconocimiento visual instantáneo de pequeños grupos).</li>
            <li><strong>7 a 8 años:</strong> Comprensión de la suma reiterada (multiplicación) y el reparto equitativo con sentido de justicia (división).</li>
          </ul>
        </div>

        {/* Pillar 4: Gamificación Trascendente */}
        <div className="bg-white rounded-3xl p-6 border-2 border-yellow-200 clay-card space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center text-2xl">
            🏆
          </div>
          <h3 className="text-lg font-black text-yellow-950">
            4. Gamificación y Motivación Intrínseca
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            La motivación no surge de la competencia desmedida, sino del sentimiento de maestría:
          </p>
          <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
            <li><strong>Micro-recompensas:</strong> Estrellas y monedas acumulables que permiten abrir cofres del tesoro.</li>
            <li><strong>Avatares afectivos:</strong> Los animalitos representan aliados de aprendizaje, fomentando el apego seguro a las ciencias.</li>
          </ul>
        </div>

      </div>

      {/* Practical Activities for Home / Classroom */}
      <div className="bg-amber-50 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 space-y-4">
        <h3 className="text-xl font-black text-amber-950 flex items-center gap-2">
          <span>💡</span>
          <span>Consejos para reforzar en el mundo real</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-amber-900">
          <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-xs space-y-1">
            <span className="font-extrabold block text-amber-950">En la cocina</span>
            <p>Pídele que reparta las servilletas o cuente cuántas rodajas de manzana le tocan a cada miembro de la familia.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-xs space-y-1">
            <span className="font-extrabold block text-amber-950">Con sus juguetes</span>
            <p>Agrupar cochecitos o bloques de construcción en parejas o canastas de tres en tres para descubrir la multiplicación.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-xs space-y-1">
            <span className="font-extrabold block text-amber-950">Camino al parque</span>
            <p>Contar cuántos pasos damos de una farola a otra o buscar números en las matrículas de los coches.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

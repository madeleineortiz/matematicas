import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import { AgeGroup, ChildAvatar, ExamQuestion, ExamResult } from '../types/math';
import { DiplomaCertificate } from './DiplomaCertificate';
import { 
  Award, 
  Sparkles, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  HelpCircle, 
  BookOpen, 
  Play, 
  Printer, 
  Trophy,
  Check
} from 'lucide-react';

interface ExamsAndDiplomaViewProps {
  ageGroup: AgeGroup;
  onChangeAgeGroup: (age: AgeGroup) => void;
  avatar: ChildAvatar;
  onEarnReward: (starsEarned: number, coinsEarned: number) => void;
}

export const ExamsAndDiplomaView: React.FC<ExamsAndDiplomaViewProps> = ({
  ageGroup,
  onChangeAgeGroup,
  avatar,
  onEarnReward,
}) => {
  const [selectedExamAge, setSelectedExamAge] = useState<AgeGroup>(ageGroup);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(false);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [showDiplomaModal, setShowDiplomaModal] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem('pequesmat_student_name') || 'Súper Campeón/a';
  });
  const [showVideoReference, setShowVideoReference] = useState<boolean>(false);

  // Synchronize when outer ageGroup changes
  useEffect(() => {
    setSelectedExamAge(ageGroup);
    resetExam();
  }, [ageGroup]);

  // Save student name
  const handleUpdateStudentName = (name: string) => {
    setStudentName(name);
    localStorage.setItem('pequesmat_student_name', name);
    if (examResult) {
      setExamResult({ ...examResult, studentName: name });
    }
  };

  // EXAM FOR 4 TO 6 YEARS (Concrete stage, objects in the environment, counting 1 to 10)
  const exam4to6Questions: ExamQuestion[] = [
    {
      id: 1,
      title: '1. Conteo Concreto con Frutas',
      question: '¿Cuántas manzanas rojas 🍎 hay en total sobre la mesa para compartir?',
      visualItems: ['🍎', '🍎', '🍎', '🍎', '🍎'],
      options: [
        { label: '4 manzanas', value: 4, icon: '🍎' },
        { label: '5 manzanas', value: 5, icon: '🍎' },
        { label: '6 manzanas', value: 6, icon: '🍎' }
      ],
      correctValue: 5,
      explanation: '¡Excelente! Contamos una por una: 1, 2, 3, 4 y 5 manzanas.',
      conceptTag: 'Conteo 1 a 1'
    },
    {
      id: 2,
      title: '2. Sumas en el Entorno (Como en el video)',
      question: 'En la calle había 3 autos azules estacionados 🚗 y llegaron 2 autos más 🚗. ¿Cuántos autos hay en total?',
      visualItems: ['🚗', '🚗', '🚗', '➕', '🚗', '🚗'],
      options: [
        { label: '4 autos', value: 4, icon: '🚗' },
        { label: '5 autos', value: 5, icon: '🚗' },
        { label: '7 autos', value: 7, icon: '🚗' }
      ],
      correctValue: 5,
      explanation: '¡Muy bien! 3 autos + 2 autos = 5 autos en la calle.',
      conceptTag: 'Suma con el Entorno'
    },
    {
      id: 3,
      title: '3. Resta Visual (Comer / Quitar)',
      question: 'Había 6 fresas 🍓 en el plato. El conejito se comió 2. ¿Cuántas fresas nos quedan?',
      visualItems: ['🍓', '🍓', '🍓', '🍓', '❌', '❌'],
      options: [
        { label: '3 fresas', value: 3, icon: '🍓' },
        { label: '4 fresas', value: 4, icon: '🍓' },
        { label: '5 fresas', value: 5, icon: '🍓' }
      ],
      correctValue: 4,
      explanation: '¡Genial! Teníamos 6 y quitamos 2, nos quedan 4 fresas.',
      conceptTag: 'Resta Básica'
    },
    {
      id: 4,
      title: '4. Patrones y Formas (Alfombra de juegos)',
      question: 'Observa la serie de colores: 🔴 🟦 🔴 🟦 🔴... ¿Qué figura sigue ahora?',
      visualItems: ['🔴', '🟦', '🔴', '🟦', '🔴', '❓'],
      options: [
        { label: 'Cuadrado Azul 🟦', value: 1, icon: '🟦' },
        { label: 'Círculo Rojo 🔴', value: 2, icon: '🔴' },
        { label: 'Triángulo Amarillo 🟡', value: 3, icon: '🟡' }
      ],
      correctValue: 1,
      explanation: '¡Exacto! El patrón repite rojo, azul, rojo, azul... y sigue el azul 🟦.',
      conceptTag: 'Secuencias Lógicas'
    },
    {
      id: 5,
      title: '5. Recta Numérica en las Baldosas',
      question: 'Damos 4 pasitos en las baldosas y luego 3 pasitos más. ¿En qué baldosa terminamos?',
      visualItems: ['👣', '👣', '👣', '👣', '➕', '👣', '👣', '👣'],
      options: [
        { label: 'Baldosa 6', value: 6, icon: '👣' },
        { label: 'Baldosa 7', value: 7, icon: '👣' },
        { label: 'Baldosa 8', value: 8, icon: '👣' }
      ],
      correctValue: 7,
      explanation: '¡Maravilloso! 4 pasos + 3 pasos = llegamos a la baldosa 7.',
      conceptTag: 'Recta Numérica'
    }
  ];

  // EXAM FOR 7 TO 8 YEARS (Operations with challenge, groupings, fair sharing, word problems)
  const exam7to8Questions: ExamQuestion[] = [
    {
      id: 1,
      title: '1. Suma Mental con Llevada',
      question: 'En la biblioteca hay 14 libros de cuentos 📚 y agregamos 9 libros de ciencia 🔬. ¿Cuántos libros hay en total?',
      visualItems: ['📚', '14', '➕', '🔬', '9', '🟰', '❓'],
      options: [
        { label: '21 libros', value: 21 },
        { label: '23 libros', value: 23 },
        { label: '24 libros', value: 24 }
      ],
      correctValue: 23,
      explanation: '¡Brillante! 14 + 9 = 23 libros en los estantes.',
      conceptTag: 'Cálculo Aritmético'
    },
    {
      id: 2,
      title: '2. Resta y Cambio en Compras',
      question: 'Tenías 20 monedas 🪙 en tu alcancía. Compraste un cuaderno por 8 monedas. ¿Cuántas monedas te quedaron?',
      visualItems: ['🪙', '20', '➖', '📘', '8', '🟰', '❓'],
      options: [
        { label: '11 monedas', value: 11 },
        { label: '12 monedas', value: 12 },
        { label: '14 monedas', value: 14 }
      ],
      correctValue: 12,
      explanation: '¡Muy bien! 20 − 8 = 12 monedas de cambio.',
      conceptTag: 'Resta Aplicada'
    },
    {
      id: 3,
      title: '3. Multiplicación por Agrupaciones',
      question: 'El panadero hornea 4 bandejas 🥖. En cada bandeja entran exactamente 3 pancitos. ¿Cuántos panes horneó?',
      visualItems: ['🥖🥖🥖', '🥖🥖🥖', '🥖🥖🥖', '🥖🥖🥖'],
      options: [
        { label: '10 pancitos', value: 10 },
        { label: '12 pancitos', value: 12 },
        { label: '15 pancitos', value: 15 }
      ],
      correctValue: 12,
      explanation: '¡Correcto! 4 bandejas × 3 pancitos = 12 deliciosos panes.',
      conceptTag: 'Multiplicación'
    },
    {
      id: 4,
      title: '4. Reparto Justo y Equitativo (División)',
      question: 'Queremos repartir 15 galletitas 🍪 entre 3 amigos en partes iguales. ¿Cuántas galletas le tocan a cada amigo?',
      visualItems: ['🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪'],
      options: [
        { label: '4 galletas', value: 4 },
        { label: '5 galletas', value: 5 },
        { label: '6 galletas', value: 6 }
      ],
      correctValue: 5,
      explanation: '¡Excelente reparto! 15 galletas ÷ 3 amigos = 5 para cada uno.',
      conceptTag: 'División Justa'
    },
    {
      id: 5,
      title: '5. Desafío Combinado de Dos Pasos',
      question: 'Una ardilla 🐿️ recolectó 6 nueces el lunes y 8 nueces el martes. Luego se comió 4. ¿Cuántas le quedan?',
      visualItems: ['6', '➕', '8', '➖', '4', '🟰', '❓'],
      options: [
        { label: '9 nueces', value: 9 },
        { label: '10 nueces', value: 10 },
        { label: '12 nueces', value: 12 }
      ],
      correctValue: 10,
      explanation: '¡Lógica brillante! 6 + 8 = 14 nueces, y 14 − 4 = 10 nueces.',
      conceptTag: 'Operaciones Mixtas'
    },
    {
      id: 6,
      title: '6. Concepto de Doble y Mitad',
      question: 'El doble de un número secreto es 16. ¿Cuál es ese número secreto?',
      visualItems: ['❓', '➕', '❓', '🟰', '16'],
      options: [
        { label: '6', value: 6 },
        { label: '8', value: 8 },
        { label: '9', value: 9 }
      ],
      correctValue: 8,
      explanation: '¡Fantástico! Porque 8 + 8 = 16 (el doble de 8 es 16).',
      conceptTag: 'Doble y Mitad'
    }
  ];

  const activeQuestions = selectedExamAge === '4-6' ? exam4to6Questions : exam7to8Questions;
  const currentQ = activeQuestions[currentQuestionIndex];
  const totalQuestions = activeQuestions.length;

  const handleSelectOption = (val: number) => {
    sound.playPop();
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: val,
    }));
  };

  const handleNextQuestion = () => {
    sound.playPop();
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    sound.playPop();
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const resetExam = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setIsExamSubmitted(false);
    setExamResult(null);
  };

  const handleSubmitExam = () => {
    sound.playPop();
    let score = 0;
    activeQuestions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctValue) {
        score++;
      }
    });

    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = percentage >= 70; // 70% passing grade requirement

    const now = new Date();
    const dateFormatted = now.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const result: ExamResult = {
      ageGroup: selectedExamAge,
      score,
      total: totalQuestions,
      percentage,
      passed,
      dateStr: dateFormatted,
      studentName: studentName || 'Súper Campeón/a'
    };

    setExamResult(result);
    setIsExamSubmitted(true);

    if (passed) {
      sound.playFanfare();
      onEarnReward(10, 20); // Extra bonus for passing official exam
      try {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#FF007A', '#FFE600', '#00F0FF', '#7000FF', '#00FF66', '#FF7A00']
        });
      } catch {}
    } else {
      sound.playGentleRetry();
    }
  };

  const isCurrentAnswered = userAnswers[currentQuestionIndex] !== undefined;
  const allAnswered = Object.keys(userAnswers).length === totalQuestions;

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-4xl mx-auto">
      
      {/* EXAM HEADER: Selector between 4-6 and 7-8 + Video lesson toggle */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-3 border-amber-300 clay-card space-y-4">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
              <Award className="w-4 h-4 text-amber-600" />
              <span>Evaluación Oficial y Diploma de Honor</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-amber-950">
              Exámenes Matemáticos de Certificación
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-amber-800">
              Alcanza una calificación aprobatoria (≥70%) para ganar tu <strong>Diploma brillante y llamativo</strong>.
            </p>
          </div>

          {/* Toggle between the 2 exams */}
          <div className="flex items-center gap-1.5 p-1 bg-amber-100 rounded-2xl border border-amber-200 shrink-0">
            <button
              onClick={() => {
                sound.playPop();
                setSelectedExamAge('4-6');
                onChangeAgeGroup('4-6');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                selectedExamAge === '4-6'
                  ? 'bg-amber-500 text-white shadow-md scale-102 border border-amber-600'
                  : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              Examen 4 a 6 Años
            </button>
            <button
              onClick={() => {
                sound.playPop();
                setSelectedExamAge('7-8');
                onChangeAgeGroup('7-8');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                selectedExamAge === '7-8'
                  ? 'bg-amber-500 text-white shadow-md scale-102 border border-amber-600'
                  : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              Examen 7 a 8 Años
            </button>
          </div>
        </div>

        {/* Video Tutorial Integration Button (Concrete stage teaching) */}
        <div className="pt-2 border-t border-amber-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-amber-50/70 p-3.5 rounded-2xl">
          <div className="flex items-center gap-2.5 text-left">
            <span className="text-2xl">🎬</span>
            <div>
              <span className="text-xs font-extrabold text-amber-950 block">
                Video Didáctico: Cómo Enseñar a Sumar Usando el Entorno
              </span>
              <span className="text-[11px] text-amber-800 font-semibold">
                Mira cómo las manzanas, los autos y las baldosas enseñan matemáticas en la vida real.
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playPop();
              setShowVideoReference(!showVideoReference);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-bold shadow-xs hover:bg-amber-100 transition-all cursor-pointer shrink-0"
          >
            {showVideoReference ? 'Ocultar Video' : '▶ Ver Video Didáctico'}
          </button>
        </div>

        {/* Embedded Video Player */}
        {showVideoReference && (
          <div className="p-4 rounded-3xl bg-amber-100/70 border-2 border-amber-300 animate-fade-in text-center space-y-2">
            <h4 className="text-sm font-black text-amber-950">
              📺 "Cómo Enseñar a Sumar Usando el Entorno" (Etapa Concreta)
            </h4>
            <div className="max-w-md mx-auto aspect-[9/16] sm:aspect-video rounded-2xl overflow-hidden shadow-lg border-2 border-amber-400 bg-black">
              <video
                src="/public/assets/aistudio/C_mo_Ense_ar_a_Sumar_Usando_el_Entorno_a730c496.mp4"
                controls
                className="w-full h-full object-contain"
              >
                Tu navegador no soporta el reproductor de video.
              </video>
            </div>
            <p className="text-xs font-semibold text-amber-800">
              Palpar, agrupar y contar objetos antes de pasar a la abstracción es la clave del éxito.
            </p>
          </div>
        )}

      </div>

      {/* EXAM QUESTIONS STAGE */}
      {!isExamSubmitted ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-amber-300 clay-card space-y-6">
          
          {/* Progress Strip */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-amber-900">
              <span>Pregunta {currentQuestionIndex + 1} de {totalQuestions}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                {currentQ.conceptTag}
              </span>
            </div>
            <div className="w-full bg-amber-100 h-3 rounded-full overflow-hidden p-0.5">
              <div 
                className="bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Title & Text */}
          <div className="text-center space-y-2 pt-2">
            <span className="text-xs font-black uppercase text-amber-700 tracking-wider">
              {currentQ.title}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-amber-950 max-w-xl mx-auto leading-relaxed">
              {currentQ.question}
            </h3>
          </div>

          {/* Question Visual Elements Box */}
          <div className="p-6 rounded-3xl bg-amber-50/80 border-2 border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-3 min-h-32">
            {currentQ.visualItems.map((item, idx) => (
              <span 
                key={idx}
                onClick={() => sound.playPop()}
                className={`text-3xl sm:text-4xl transition-transform hover:scale-125 cursor-pointer ${
                  item === '➕' || item === '➖' || item === '🟰' ? 'font-black text-amber-700 text-2xl' : ''
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Multiple Choice Options (Giant tactile buttons) */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-extrabold text-amber-900 uppercase tracking-wider block text-center">
              Selecciona tu respuesta:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto">
              {currentQ.options.map((opt) => {
                const isSelected = userAnswers[currentQuestionIndex] === opt.value;

                return (
                  <button
                    key={opt.value}
                    onClick={() => handleSelectOption(opt.value)}
                    className={`p-4 rounded-3xl text-lg sm:text-xl font-black transition-all cursor-pointer clay-button flex items-center justify-center gap-3 ${
                      isSelected
                        ? 'bg-amber-500 text-white border-3 border-amber-700 shadow-md scale-102'
                        : 'bg-white hover:bg-amber-50 text-amber-950 border-3 border-amber-200'
                    }`}
                  >
                    {opt.icon && <span className="text-2xl">{opt.icon}</span>}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Between Questions */}
          <div className="pt-4 border-t border-amber-100 flex items-center justify-between gap-3">
            <button
              onClick={handlePrevQuestion}
              disabled={currentQuestionIndex === 0}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all ${
                currentQuestionIndex === 0
                  ? 'opacity-40 cursor-not-allowed bg-amber-50 text-amber-400'
                  : 'bg-amber-100 hover:bg-amber-200 text-amber-900 cursor-pointer shadow-xs'
              }`}
            >
              ← Anterior
            </button>

            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={handleNextQuestion}
                disabled={!isCurrentAnswered}
                className={`px-6 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                  isCurrentAnswered
                    ? 'bg-amber-500 hover:bg-amber-600 text-white cursor-pointer shadow-md clay-button'
                    : 'bg-amber-100 text-amber-400 cursor-not-allowed'
                }`}
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={!allAnswered}
                className={`px-6 py-3 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2 transition-all ${
                  allAnswered
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer shadow-lg clay-button border-b-4 border-emerald-700 animate-pulse-subtle'
                    : 'bg-emerald-200 text-emerald-800/60 cursor-not-allowed'
                }`}
              >
                <Award className="w-5 h-5" />
                <span>Terminar y Calificar Examen</span>
              </button>
            )}
          </div>

        </div>
      ) : (
        /* EXAM RESULTS STAGE */
        examResult && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 clay-card text-center space-y-6">
            
            {/* Header Badge */}
            <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center text-5xl shadow-xl border-4 border-white ${
              examResult.passed ? 'bg-gradient-to-tr from-yellow-300 to-amber-500 animate-soft-bounce' : 'bg-amber-100'
            }`}>
              {examResult.passed ? '🏆' : '📚'}
            </div>

            <div className="space-y-2">
              <h3 className="text-3xl sm:text-4xl font-black text-amber-950">
                {examResult.passed ? '¡FELICITACIONES, APROBASTE!' : '¡Buen intento! Casi lo logras'}
              </h3>
              <p className="text-base sm:text-lg font-semibold text-amber-800 max-w-lg mx-auto">
                {examResult.passed 
                  ? `Obtuviste ${examResult.score} aciertos de ${examResult.total} preguntas (${examResult.percentage}%). ¡Te has ganado tu Diploma de Honor oficial!`
                  : `Obtuviste ${examResult.score} de ${examResult.total} aciertos (${examResult.percentage}%). Necesitas 70% para aprobar. ¡Tómate un respiro y vuelve a intentarlo!`}
              </p>
            </div>

            {/* Score pill */}
            <div className="inline-flex items-center gap-4 p-4 rounded-3xl bg-amber-50 border-2 border-amber-200 max-w-xs mx-auto shadow-sm">
              <div>
                <span className="text-xs font-bold text-amber-700 uppercase block">Calificación</span>
                <span className="text-3xl font-black text-amber-950">{examResult.score} / {examResult.total}</span>
              </div>
              <div className="border-l-2 border-amber-200 pl-4 text-left">
                <span className="text-xs font-bold text-amber-700 uppercase block">Estado</span>
                <span className={`text-sm font-black ${examResult.passed ? 'text-emerald-600' : 'text-amber-700'}`}>
                  {examResult.passed ? '✓ APROBATORIA' : 'Reintentar'}
                </span>
              </div>
            </div>

            {/* Pass Actions: View and Print Bright Diploma */}
            {examResult.passed && (
              <div className="p-6 rounded-3xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-amber-950 max-w-lg mx-auto space-y-4 shadow-lg border-2 border-white">
                <span className="text-3xl block">🎓✨</span>
                <h4 className="text-xl sm:text-2xl font-black">
                  ¡Tu Diploma de Honor está Listo!
                </h4>
                <p className="text-xs sm:text-sm font-bold leading-relaxed">
                  Diseñado con colores brillantes, sellos dorados y motivos festivos para que lo imprimas y lo muestres a toda tu familia.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      sound.playFanfare();
                      setShowDiplomaModal(true);
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-amber-50 text-amber-950 font-black text-base shadow-md transition-transform hover:scale-105 cursor-pointer clay-button border-b-4 border-amber-300"
                  >
                    🌟 Ver y Descargar Diploma
                  </button>
                  <button
                    onClick={() => {
                      setShowDiplomaModal(true);
                      setTimeout(() => window.print(), 400);
                    }}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir Directo</span>
                  </button>
                </div>
              </div>
            )}

            {/* Detailed answers review */}
            <div className="pt-4 text-left max-w-xl mx-auto space-y-3">
              <h4 className="text-sm font-black text-amber-900 uppercase tracking-wider">
                Revisión pedagógica de tus respuestas:
              </h4>

              <div className="space-y-2">
                {activeQuestions.map((q, idx) => {
                  const userVal = userAnswers[idx];
                  const isCorrect = userVal === q.correctValue;

                  return (
                    <div 
                      key={q.id}
                      className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                        isCorrect ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950' : 'bg-rose-50/70 border-rose-300 text-rose-950'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500" />
                        )}
                      </div>
                      <div className="text-xs sm:text-sm">
                        <span className="font-bold block">{q.title}</span>
                        <span className="text-slate-600 block mt-0.5">{q.explanation}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action to take exam again */}
            <div className="pt-4">
              <button
                onClick={resetExam}
                className="px-6 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold text-sm shadow-xs transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Presentar Otro Examen</span>
              </button>
            </div>

          </div>
        )
      )}

      {/* DIPLOMA POPUP MODAL (When approved or triggered) */}
      {showDiplomaModal && examResult && (
        <DiplomaCertificate
          studentName={studentName}
          onUpdateStudentName={handleUpdateStudentName}
          ageGroup={examResult.ageGroup}
          score={examResult.score}
          total={examResult.total}
          percentage={examResult.percentage}
          dateStr={examResult.dateStr}
          avatar={avatar}
          onClose={() => setShowDiplomaModal(false)}
        />
      )}

    </div>
  );
};

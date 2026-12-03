/**
 * Types & Data models for PequesMat platform
 */

export type NavigationTab = 
  | 'home' 
  | 'operations' 
  | 'groups' 
  | 'daily' 
  | 'minigames' 
  | 'exams'
  | 'rewards'
  | 'pedagogy';

export interface ExamQuestion {
  id: number;
  title: string;
  question: string;
  visualItems: string[];
  options: { label: string; value: number; icon?: string }[];
  correctValue: number;
  explanation: string;
  conceptTag: string;
}

export interface ExamResult {
  ageGroup: AgeGroup;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  dateStr: string;
  studentName: string;
}

export type AgeGroup = '4-6' | '7-8';

export interface ChildAvatar {
  id: string;
  name: string;
  animal: string;
  color: string;
  bgGrad: string;
  greeting: string;
}

export const AVATARS: ChildAvatar[] = [
  { id: 'leo', name: 'Leoncito Leo', animal: '🦁', color: '#F59E0B', bgGrad: 'from-amber-400 to-orange-500', greeting: '¡Hola, súper matemático! ¿Listo para rugir con los números?' },
  { id: 'zuri', name: 'Zorrita Zuri', animal: '🦊', color: '#EA580C', bgGrad: 'from-orange-400 to-amber-600', greeting: '¡Hola! ¡Soy Zuri! Me encanta descubrir patrones secretos.' },
  { id: 'toby', name: 'Osito Toby', animal: '🐻', color: '#854D0E', bgGrad: 'from-amber-700 to-yellow-800', greeting: '¡Un abrazo grande! Contar juntos es súper divertido.' },
  { id: 'pip', name: 'Pandita Pip', animal: '🐼', color: '#10B981', bgGrad: 'from-emerald-400 to-teal-600', greeting: '¡Hola amigo! ¿Me ayudas a contar deliciosos bambús?' },
  { id: 'rita', name: 'Ranita Rita', animal: '🐸', color: '#84CC16', bgGrad: 'from-lime-400 to-green-600', greeting: '¡Croac croac! ¡Demos saltitos por la recta numérica!' },
  { id: 'dino', name: 'Dino Nico', animal: '🦖', color: '#06B6D4', bgGrad: 'from-cyan-400 to-blue-600', greeting: '¡Rawr! ¡Los números gigantes son mis favoritos!' }
];

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  starsRequired: number;
  category: 'sumas' | 'grupos' | 'minijuegos' | 'retos' | 'general';
}

export const ALL_BADGES: Badge[] = [
  { id: 'first_star', title: 'Primera Estrella', description: '¡Completaste tu primer ejercicio con éxito!', icon: '⭐', starsRequired: 1, category: 'general' },
  { id: 'sum_scout', title: 'Explorador de Sumas', description: 'Sumaste frutas y objetos como un genio.', icon: '🍎', starsRequired: 10, category: 'sumas' },
  { id: 'sub_wizard', title: 'Mago de las Restas', description: 'Aprendiste a quitar y encontrar lo que queda.', icon: '🪄', starsRequired: 20, category: 'sumas' },
  { id: 'multi_hero', title: 'Héroe de Canastas', description: 'Descubriste cómo multiplicar en grupos iguales.', icon: '🧺', starsRequired: 35, category: 'grupos' },
  { id: 'share_master', title: 'Rey del Reparto', description: 'Repartiste galletitas en partes exactamente iguales.', icon: '🍪', starsRequired: 50, category: 'grupos' },
  { id: 'wheel_spinner', title: 'Giro de la Fortuna', description: 'Giraste la ruleta y superaste el desafío.', icon: '🎡', starsRequired: 70, category: 'minijuegos' },
  { id: 'memory_ace', title: 'Memoria de Elefante', description: 'Encontraste todas las parejas en el memorama.', icon: '🐘', starsRequired: 90, category: 'minijuegos' },
  { id: 'daily_champion', title: 'Campeón del Día', description: 'Completaste el reto express diario.', icon: '🏆', starsRequired: 120, category: 'retos' }
];

export interface FruitItem {
  id: string;
  name: string;
  emoji: string;
}

export const COUNTING_ITEMS: FruitItem[] = [
  { id: 'apple', name: 'Manzanas', emoji: '🍎' },
  { id: 'banana', name: 'Plátanos', emoji: '🍌' },
  { id: 'strawberry', name: 'Fresas', emoji: '🍓' },
  { id: 'orange', name: 'Naranjas', emoji: '🍊' },
  { id: 'star', name: 'Estrellitas', emoji: '⭐' },
  { id: 'balloon', name: 'Globos', emoji: '🎈' }
];

export interface MathFeedback {
  type: 'success' | 'retry' | 'neutral';
  message: string;
  helperTip?: string;
}

export const PRAISE_MESSAGES = [
  '¡Increíble trabajo! ¡Lo lograste!',
  '¡Súper campeón! ¡Eres genial con los números!',
  '¡Maravilloso! ¡Tu cerebro está creciendo!',
  '¡Brillante! ¡Sigue sumando estrellas!',
  '¡Eeeeso! ¡Contaste súper bien!'
];

export const RETRY_MESSAGES = [
  '¡Casi casi! ¡Vamos a contar juntos otra vez!',
  '¡Muy buen intento! Tómate tu tiempo, tú puedes.',
  '¡Ánimo! Cuenta cada objeto con tu dedito despacito.',
  '¡Estuviste muy cerca! Probemos de nuevo.'
];

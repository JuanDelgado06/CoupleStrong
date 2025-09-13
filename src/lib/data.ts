import { UserProfile, Workout, Notification, WeeklyDiet } from '@/types';
import { sub, add } from 'date-fns';

export const users: UserProfile[] = [
  { id: 'user-1', name: 'Alex', avatarUrl: 'https://picsum.photos/seed/user1/200/200', fitnessGoal: 'muscle gain' },
  { id: 'user-2', name: 'Jordan', avatarUrl: 'https://picsum.photos/seed/user2/200/200', fitnessGoal: 'fat loss' },
];

export const workouts: Workout[] = [
  { id: 'w1', userId: 'user-1', date: new Date(), activity: 'Fuerza del Tren Superior', completed: true },
  { id: 'w2', userId: 'user-2', date: new Date(), activity: 'Cardio & Core', completed: false },
  { id: 'w3', userId: 'user-1', date: add(new Date(), {days: 2}), activity: 'Potencia del Tren Inferior', completed: false },
  { id: 'w4', userId: 'user-2', date: add(new Date(), {days: 2}), activity: 'HIIT de Cuerpo Completo', completed: false },
];

export const progressData = {
  'user-1': [
    { date: 'Ene', weight: 70, bodyFat: 15 },
    { date: 'Feb', weight: 71, bodyFat: 14.5 },
    { date: 'Mar', weight: 72, bodyFat: 14 },
    { date: 'Abr', weight: 73, bodyFat: 13.8 },
  ],
  'user-2': [
    { date: 'Ene', weight: 65, bodyFat: 25 },
    { date: 'Feb', weight: 64, bodyFat: 24 },
    { date: 'Mar', weight: 63, bodyFat: 23.5 },
    { date: 'Abr', weight: 62.5, bodyFat: 22.8 },
  ],
};

export const notifications: Notification[] = [
    { id: 'n1', userId: 'user-1', message: '¡Jordan acaba de completar un entrenamiento!', date: new Date(), read: false },
    { id: 'n2', userId: 'user-2', message: '¡Alex alcanzó un nuevo récord personal en press de banca!', date: sub(new Date(), {hours: 1}), read: false },
    { id: 'n3', userId: 'user-1', message: 'Tienes un entrenamiento programado para mañana.', date: sub(new Date(), {hours: 3}), read: true },
];

export const sampleWeeklyDiet: WeeklyDiet = {
  lunes: {
    breakfast: 'Tortilla de avena y claras\n- 4 claras + 2 huevos enteros\n- 40g de avena en hojuelas\n- 1 cucharada de queso rallado\n- Espinaca y cebolla al gusto\n- Tip: Puedes acompañar con pan integral y aguacate para subir calorías.',
    lunch: 'Ensalada de lentejas con quinua\n- 100g de lentejas cocidas\n- 100g de quinua cocida\n- Pimentón rojo y amarillo\n- Aguacate en cubos\n- Aceite de oliva + limón + sal marina\n- Tip: puedes añadir atún o pollo si quieres más proteína (Macros aprox: 600–700 kcal / 25–30g proteína).',
    dinner: 'Pasta con salmón y vegetales\n- 100g de pasta cocida\n- 120g de salmón a la plancha\n- Brócoli y zanahoria salteados\n- 1 cucharada de aceite de oliva\n- Ajo, sal y pimienta al gusto\n- Macros aprox: 800–900 kcal / 40g proteína.',
  },
  martes: {
    breakfast: 'Batido “Monster Banana Bomb”\n- 250g de KING MONSTER (1 porción)\n- 1 banano grande\n- 2 cucharadas de mantequilla de maní\n- 300ml de leche entera\n- 1 cucharadita de cacao en polvo\n- 1 pizca de canela\n- Macros aprox: 1,200 kcal / 55g proteína / 180g CH.',
    lunch: 'Sándwich hipercalórico\n- 2 rebanadas de pan integral grueso\n- 2 cucharadas de queso crema\n- 1 cucharada de mermelada natural\n- 1 puñado de nueces picadas\n- 1 cucharada de miel\n- Extra: Puedes añadir rodajas de plátano o manzana.',
    dinner: 'Ensalada de lentejas con quinua (ver lunes).',
  },
  miércoles: {
    breakfast: 'Tortilla de avena y claras (ver lunes).',
    lunch: 'Pasta con salmón y vegetales (ver lunes).',
    dinner: 'Sándwich hipercalórico (ver martes).',
  },
  jueves: {
    breakfast: 'Batido “Monster Banana Bomb” (ver martes).',
    lunch: 'Ensalada de lentejas con quinua (ver lunes).',
    dinner: 'Pasta con salmón y vegetales (ver lunes).',
  },
  viernes: {
    breakfast: 'Tortilla de avena y claras (ver lunes).',
    lunch: 'Sándwich hipercalórico (ver martes).',
    dinner: 'Ensalada de lentejas con quinua (ver lunes).',
  },
  sábado: {
    breakfast: 'Batido “Monster Banana Bomb” (ver martes).',
    lunch: 'Pasta con salmón y vegetales (ver lunes).',
    dinner: 'Sándwich hipercalórico (ver martes).',
  },
  domingo: {
    breakfast: 'Tortilla de avena y claras (ver lunes).',
    lunch: 'Ensalada de lentejas con quinua (ver lunes).',
    dinner: '¡Comida libre! Disfruta de una comida sin restricciones.',
  },
};

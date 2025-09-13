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

const muscleGainWeeklyDiet: WeeklyDiet = {
  lunes: {
    breakfast: 'Batido “Monster Banana Bomb”\n- 250g de KING MONSTER (1 porción)\n- 1 banano grande\n- 2 cucharadas de mantequilla de maní\n- 300ml de leche entera\n- 1 cucharadita de cacao en polvo\n- 1 pizca de canela',
    lunch: 'Ensalada de lentejas con quinua\n- 100g de lentejas cocidas\n- 100g de quinua cocida\n- Pimentón rojo y amarillo\n- Aguacate en cubos\n- Aceite de oliva + limón + sal marina',
    dinner: 'Pasta con salmón y vegetales\n- 100g de pasta cocida\n- 120g de salmón a la plancha\n- Brócoli y zanahoria salteados\n- 1 cucharada de aceite de oliva\n- Ajo, sal y pimienta al gusto',
  },
  martes: {
    breakfast: 'Tortilla de avena y claras\n- 4 claras + 2 huevos enteros\n- 40g de avena en hojuelas\n- 1 cucharada de queso rallado\n- Espinaca y cebolla al gusto',
    lunch: 'Sándwich hipercalórico\n- 2 rebanadas de pan integral grueso\n- 2 cucharadas de queso crema\n- 1 cucharada de mermelada natural\n- 1 puñado de nueces picadas\n- 1 cucharada de miel',
    dinner: 'Ensalada de lentejas con quinua (ver lunes).',
  },
  miércoles: {
    breakfast: 'Batido “Monster Banana Bomb” (ver lunes).',
    lunch: 'Pasta con salmón y vegetales (ver lunes).',
    dinner: 'Sándwich hipercalórico (ver martes).',
  },
  jueves: {
    breakfast: 'Tortilla de avena y claras (ver martes).',
    lunch: 'Ensalada de lentejas con quinua (ver lunes).',
    dinner: 'Pasta con salmón y vegetales (ver lunes).',
  },
  viernes: {
    breakfast: 'Batido “Monster Banana Bomb” (ver lunes).',
    lunch: 'Sándwich hipercalórico (ver martes).',
    dinner: 'Ensalada de lentejas con quinua (ver lunes).',
  },
  sábado: {
    breakfast: 'Tortilla de avena y claras (ver martes).',
    lunch: 'Pasta con salmón y vegetales (ver lunes).',
    dinner: 'Sándwich hipercalórico (ver martes).',
  },
  domingo: {
    breakfast: 'Batido “Monster Banana Bomb” (ver lunes).',
    lunch: 'Ensalada de lentejas con quinua (ver lunes).',
    dinner: '¡Comida libre! Disfruta de una comida sin restricciones.',
  },
};

const fatLossWeeklyDiet: WeeklyDiet = {
  lunes: {
    breakfast: 'Revoltillo de 3 claras con espinacas y 1 rebanada de pan integral.',
    lunch: 'Pechuga de pollo a la plancha (150g) con ensalada verde grande (lechuga, pepino, tomate) y vinagreta ligera.',
    dinner: 'Sopa de verduras con trozos de pavo.',
  },
  martes: {
    breakfast: 'Yogur griego natural (150g) con un puñado de fresas.',
    lunch: 'Filete de merluza al horno con espárragos trigueros.',
    dinner: 'Ensalada de atún (en agua) con pimiento, cebolla y un toque de limón.',
  },
  miércoles: {
    breakfast: 'Revoltillo de 3 claras con espinacas y 1 rebanada de pan integral.',
    lunch: 'Lentejas guisadas con verduras (sin chorizo ni grasas añadidas).',
    dinner: 'Wok de verduras con tofu o gambas.',
  },
  jueves: {
    breakfast: 'Yogur griego natural (150g) con un puñado de fresas.',
    lunch: 'Pechuga de pollo a la plancha (150g) con ensalada verde grande.',
    dinner: 'Crema de calabacín y puerro.',
  },
  viernes: {
    breakfast: 'Revoltillo de 3 claras con espinacas y 1 rebanada de pan integral.',
    lunch: 'Salmón a la plancha (120g) con brócoli al vapor.',
    dinner: 'Ensalada completa con huevo duro, canónigos, zanahoria y remolacha.',
  },
  sábado: {
    breakfast: 'Yogur griego natural (150g) con un puñado de fresas.',
    lunch: 'Hamburguesa de pavo casera (sin pan) con ensalada de tomate.',
    dinner: 'Parrillada de verduras (calabacín, berenjena, pimientos).',
  },
  domingo: {
    breakfast: 'Revoltillo de 3 claras con espinacas y 1 rebanada de pan integral.',
    lunch: 'Comida libre con control de porciones.',
    dinner: 'Sopa de verduras o crema de calabacín.',
  },
};

const maintenanceWeeklyDiet: WeeklyDiet = {
  lunes: {
    breakfast: 'Avena (40g) con leche semidesnatada, 1 plátano en rodajas y un puñado de almendras.',
    lunch: 'Garbanzos cocidos (150g) con espinacas y huevo duro.',
    dinner: 'Pechuga de pavo a la plancha (150g) con batata asada y ensalada.',
  },
  martes: {
    breakfast: 'Tostada de pan integral con aguacate y 2 huevos a la plancha.',
    lunch: 'Arroz integral (70g) con pollo en salsa de tomate casera y champiñones.',
    dinner: 'Salmón al horno con patata panadera y pimientos.',
  },
  miércoles: {
    breakfast: 'Avena (40g) con leche semidesnatada, 1 plátano en rodajas y un puñado de almendras.',
    lunch: 'Quinoa (80g) con verduras salteadas y dados de queso fresco.',
    dinner: 'Ternera a la plancha (150g) con puré de calabaza.',
  },
  jueves: {
    breakfast: 'Tostada de pan integral con aguacate y 2 huevos a la plancha.',
    lunch: 'Pasta integral con pesto, tomates cherry y lascas de parmesano.',
    dinner: 'Merluza en salsa verde con guisantes.',
  },
  viernes: {
    breakfast: 'Avena (40g) con leche semidesnatada, 1 plátano en rodajas y un puñado de almendras.',
    lunch: 'Lentejas estofadas con arroz integral.',
    dinner: 'Pollo asado (un cuarto) con ensalada mixta.',
  },
  sábado: {
    breakfast: 'Tostada de pan integral con aguacate y 2 huevos a la plancha.',
    lunch: 'Paella (ración moderada) o comida social.',
    dinner: 'Cena ligera: tortilla francesa (2 huevos) con ensalada.',
  },
  domingo: {
    breakfast: 'Avena (40g) con leche semidesnatada, 1 plátano en rodajas y un puñado de almendras.',
    lunch: 'Comida familiar, controlando las porciones.',
    dinner: 'Ensalada César con pollo a la plancha.',
  },
};

export const sampleWeeklyDiets = {
  'muscle-gain': muscleGainWeeklyDiet,
  'fat-loss': fatLossWeeklyDiet,
  'maintenance': maintenanceWeeklyDiet,
};

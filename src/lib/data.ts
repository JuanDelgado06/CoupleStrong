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
    breakfast: 'Avena con frutas del bosque, un puñado de almendras y una cucharada de semillas de chía.',
    lunch: 'Pechuga de pollo a la plancha con quinoa y una ensalada grande de hojas verdes con vinagreta de limón.',
    dinner: 'Salmón al horno con espárragos y una porción de batata asada.',
  },
  martes: {
    breakfast: 'Yogur griego con miel, nueces y rodajas de plátano.',
    lunch: 'Ensalada de lentejas con pimiento rojo, pepino, cebolla morada y perejil, aderezada con aceite de oliva.',
    dinner: 'Ternera magra salteada con brócoli, pimientos y un toque de salsa de soja baja en sodio, servida con arroz integral.',
  },
  miércoles: {
    breakfast: 'Tostada de pan integral con aguacate, huevo pochado y una pizca de pimiento rojo triturado.',
    lunch: 'Restos de la ternera salteada de la noche anterior.',
    dinner: 'Pimientos rellenos de pavo molido, arroz integral y verduras, horneados con salsa de tomate.',
  },
  jueves: {
    breakfast: 'Batido de proteínas con espinacas, medio plátano y leche de almendras.',
    lunch: 'Ensalada César con pollo a la parrilla, crutones integrales y aderezo ligero.',
    dinner: 'Bacalao al vapor con judías verdes y tomates cherry salteados con ajo.',
  },
  viernes: {
    breakfast: 'Avena preparada la noche anterior con leche de coco, mango y coco rallado.',
    lunch: 'Wrap de pan integral con hummus, pavo en lonchas, espinacas y rodajas de tomate.',
    dinner: 'Noche de pizza casera sobre una base de coliflor, con muchas verduras y queso bajo en grasa.',
  },
  sábado: {
    breakfast: 'Panqueques de avena y plátano con una cucharada de yogur y bayas frescas.',
    lunch: 'Hamburguesa de frijoles negros en un panecillo integral con lechuga, tomate y aguacate.',
    dinner: 'Noche de fajitas con tiras de pollo o ternera, pimientos y cebollas salteados, servidas con tortillas de maíz.',
  },
  domingo: {
    breakfast: 'Huevos revueltos con espinacas y champiñones, acompañados de una rebanada de pan integral.',
    lunch: 'Sopa de pollo y verduras casera con una porción de pan crujiente.',
    dinner: 'Pollo asado con hierbas, acompañado de un puré de coliflor cremoso y zanahorias glaseadas.',
  },
};

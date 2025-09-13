import { UserProfile, Workout, Notification, WeeklyDiet, SampleDiets } from '@/types';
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

// --- DIETAS SIN SUPLEMENTOS ---
const muscleGainWeeklyDiet_noWhey: WeeklyDiet = {
  lunes: { breakfast: "Tazón de avena (80g) con leche entera, plátano y nueces.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Filete de ternera (180g) con patatas asadas y ensalada." },
  martes: { breakfast: "Tortilla de 4 huevos con queso y espinacas. 2 rebanadas de pan integral.", lunch: "Salmón a la plancha (180g) con quinoa (120g) y espárragos.", dinner: "Lentejas estofadas con chorizo y verduras." },
  miércoles: { breakfast: "Yogur griego con granola, miel y frutas.", lunch: "Repetir almuerzo de Lunes.", dinner: "Hamburguesa casera doble con pan y ensalada." },
  jueves: { breakfast: "Tostadas francesas (2 rebanadas) con sirope de arce y frutas.", lunch: "Repetir almuerzo de Martes.", dinner: "Pasta a la boloñesa (150g de pasta) con carne picada." },
  viernes: { breakfast: "Tazón de avena (80g) con leche entera, plátano y nueces.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Pizza casera alta en proteínas." },
  sábado: { breakfast: "Tortilla de 4 huevos con queso y espinacas.", lunch: "Comida libre.", dinner: "Salmón a la plancha (180g) con quinoa (120g)." },
  domingo: { breakfast: "Yogur griego con granola, miel y frutas.", lunch: "Comida familiar.", dinner: "Lentejas estofadas con chorizo y verduras." },
};

const fatLossWeeklyDiet_noWhey: WeeklyDiet = {
  lunes: { breakfast: "Revoltillo de 3 claras con espinacas. 1 rebanada de pan integral.", lunch: "Pechuga de pollo a la plancha (150g) con ensalada verde grande.", dinner: "Sopa de verduras con trozos de pavo." },
  martes: { breakfast: "Yogur griego natural (150g) con un puñado de fresas.", lunch: "Filete de merluza al horno con espárragos.", dinner: "Ensalada de atún (en agua) con pimiento y cebolla." },
  miércoles: { breakfast: "Avena (30g) con agua y canela.", lunch: "Lentejas guisadas con verduras (sin grasas).", dinner: "Wok de verduras con tofu o gambas." },
  jueves: { breakfast: "Revoltillo de 3 claras con espinacas.", lunch: "Pechuga de pollo (150g) con ensalada.", dinner: "Crema de calabacín y puerro." },
  viernes: { breakfast: "Yogur griego natural (150g) con fresas.", lunch: "Salmón a la plancha (120g) con brócoli al vapor.", dinner: "Ensalada completa con huevo duro." },
  sábado: { breakfast: "Avena (30g) con agua y canela.", lunch: "Hamburguesa de pavo (sin pan) con ensalada.", dinner: "Parrillada de verduras." },
  domingo: { breakfast: "Revoltillo de 3 claras con espinacas.", lunch: "Comida libre controlada.", dinner: "Sopa de verduras." },
};

const maintenanceWeeklyDiet_noWhey: WeeklyDiet = {
  lunes: { breakfast: "Avena (50g) con leche, plátano y almendras.", lunch: "Garbanzos cocidos (150g) con espinacas y huevo duro.", dinner: "Pechuga de pavo (150g) con batata asada y ensalada." },
  martes: { breakfast: "Tostada integral con aguacate y 2 huevos.", lunch: "Arroz (80g) con pollo en salsa de tomate.", dinner: "Salmón al horno con patatas y pimientos." },
  miércoles: { breakfast: "Yogur griego con granola y fruta.", lunch: "Quinoa (80g) con verduras y queso fresco.", dinner: "Ternera a la plancha (150g) con puré de calabaza." },
  jueves: { breakfast: "Avena (50g) con leche y frutas.", lunch: "Pasta integral con pesto y tomates cherry.", dinner: "Merluza en salsa verde con guisantes." },
  viernes: { breakfast: "Tostada integral con aguacate y 2 huevos.", lunch: "Lentejas estofadas con arroz.", dinner: "Pollo asado con ensalada mixta." },
  sábado: { breakfast: "Yogur griego con granola.", lunch: "Comida social.", dinner: "Cena ligera: tortilla francesa y ensalada." },
  domingo: { breakfast: "Avena (50g) con leche y frutas.", lunch: "Comida familiar.", dinner: "Ensalada César con pollo." },
};

// --- DIETAS CON SUPLEMENTOS ---
const muscleGainWeeklyDiet_withWhey: WeeklyDiet = {
  lunes: { breakfast: "Tortilla de 3 huevos con queso. 2 rebanadas pan integral.", lunch: "Pechuga de pollo (150g) con arroz (150g).", dinner: "Filete de ternera (180g) con patatas. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Avena (60g) con leche, plátano y nueces.", lunch: "Salmón (180g) con quinoa (120g).", dinner: "Lentejas con chorizo. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con granola y miel.", lunch: "Repetir almuerzo de Lunes.", dinner: "Hamburguesa casera doble. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Tortilla de 3 huevos con queso.", lunch: "Repetir almuerzo de Martes.", dinner: "Pasta a la boloñesa (120g pasta). Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Avena (60g) con leche y frutas.", lunch: "Pechuga de pollo (150g) con arroz (150g).", dinner: "Pizza casera. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego con granola.", lunch: "Comida libre.", dinner: "Salmón a la plancha. Post-entreno: Batido de proteína (opcional)." },
  domingo: { breakfast: "Tortilla de 3 huevos.", lunch: "Comida familiar.", dinner: "Lentejas con chorizo." },
};

const fatLossWeeklyDiet_withWhey: WeeklyDiet = {
  lunes: { breakfast: "Yogur griego con fresas.", lunch: "Ensalada grande con pechuga de pollo (120g).", dinner: "Sopa de verduras. Post-entreno o merienda: Batido de proteína." },
  martes: { breakfast: "Revoltillo de 2 claras y 1 huevo.", lunch: "Filete de merluza con espárragos.", dinner: "Ensalada de atún en agua. Post-entreno o merienda: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con fresas.", lunch: "Lentejas con verduras (100g).", dinner: "Wok de verduras con gambas. Post-entreno o merienda: Batido de proteína." },
  jueves: { breakfast: "Revoltillo de 2 claras y 1 huevo.", lunch: "Ensalada grande con pollo (120g).", dinner: "Crema de calabacín. Post-entreno o merienda: Batido de proteína." },
  viernes: { breakfast: "Yogur griego con fresas.", lunch: "Salmón (120g) con brócoli.", dinner: "Ensalada con huevo duro. Post-entreno o merienda: Batido de proteína." },
  sábado: { breakfast: "Revoltillo de 2 claras y 1 huevo.", lunch: "Comida libre controlada.", dinner: "Parrillada de verduras. Post-entreno o merienda: Batido de proteína." },
  domingo: { breakfast: "Yogur griego con fresas.", lunch: "Pollo a la plancha con ensalada.", dinner: "Sopa de verduras." },
};

const maintenanceWeeklyDiet_withWhey: WeeklyDiet = {
  lunes: { breakfast: "Avena (40g) con leche y fruta.", lunch: "Garbanzos (120g) con espinacas y huevo.", dinner: "Pavo (150g) con batata. Merienda: Batido de proteína." },
  martes: { breakfast: "Tostada integral con aguacate y 1 huevo.", lunch: "Arroz (70g) con pollo.", dinner: "Salmón con patatas. Merienda: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con granola.", lunch: "Quinoa con verduras.", dinner: "Ternera (120g) con puré de calabaza. Merienda: Batido de proteína." },
  jueves: { breakfast: "Avena (40g) con leche y fruta.", lunch: "Pasta integral con pesto.", dinner: "Merluza en salsa verde. Merienda: Batido de proteína." },
  viernes: { breakfast: "Tostada integral con aguacate y 1 huevo.", lunch: "Lentejas con arroz.", dinner: "Pollo asado. Merienda: Batido de proteína." },
  sábado: { breakfast: "Yogur griego con granola.", lunch: "Comida social.", dinner: "Tortilla francesa y ensalada." },
  domingo: { breakfast: "Avena (40g) con leche y fruta.", lunch: "Comida familiar.", dinner: "Ensalada César." },
};


export const sampleWeeklyDiets: SampleDiets = {
  'muscle-gain': {
    withWhey: [muscleGainWeeklyDiet_withWhey],
    withoutWhey: [muscleGainWeeklyDiet_noWhey],
  },
  'fat-loss': {
    withWhey: [fatLossWeeklyDiet_withWhey],
    withoutWhey: [fatLossWeeklyDiet_noWhey],
  },
  'maintenance': {
    withWhey: [maintenanceWeeklyDiet_withWhey],
    withoutWhey: [maintenanceWeeklyDiet_noWhey],
  },
};

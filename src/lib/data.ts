import { UserProfile, Workout, Notification, WeeklyDiet, SampleDiets, Exercise, SampleWorkoutPlans } from '@/types';
import { sub, add } from 'date-fns';

export const users: UserProfile[] = [
  { 
    id: 'user-1', 
    name: 'Juan', 
    avatarUrl: 'https://picsum.photos/seed/user1/200/200', 
    fitnessGoal: 'muscle gain',
    macros: { calories: 2500, protein: 180, carbs: 250, fat: 80 },
    weight: "70",
    height: "175",
    gender: "male",
    activityLevel: 1.55,
  },
  { 
    id: 'user-2', 
    name: 'Mi Amorcito', 
    avatarUrl: 'https://picsum.photos/seed/user2/200/200', 
    fitnessGoal: 'fat loss',
    macros: { calories: 1800, protein: 150, carbs: 150, fat: 60 },
    weight: "60",
    height: "165",
    gender: "female",
    activityLevel: 1.375,
  },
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
    { id: 'n1', userId: 'user-1', message: '¡Mi Amorcito acaba de completar un entrenamiento!', date: new Date(), read: false },
    { id: 'n2', userId: 'user-2', message: '¡Juan alcanzó un nuevo récord personal en press de banca!', date: sub(new Date(), {hours: 1}), read: false },
    { id: 'n3', userId: 'user-1', message: 'Tienes un entrenamiento programado para mañana.', date: sub(new Date(), {hours: 3}), read: true },
];

export const exercises: Exercise[] = [
  { id: 'ex1', name: 'Press de Banca', group: 'Pecho', description: 'Ejercicio fundamental para el desarrollo del pectoral.' },
  { id: 'ex2', name: 'Flexiones', group: 'Pecho', description: 'Ejercicio de peso corporal para pecho, hombros y tríceps.' },
  { id: 'ex3', name: 'Aperturas con Mancuernas', group: 'Pecho', description: 'Aísla y estira los músculos del pecho.' },
  { id: 'ex4', name: 'Dominadas', group: 'Espalda', description: 'Excelente para la amplitud de la espalda y la fuerza de agarre.' },
  { id: 'ex5', name: 'Remo con Barra', group: 'Espalda', description: 'Construye densidad y grosor en la espalda media.' },
  { id: 'ex6', name: 'Peso Muerto', group: 'Espalda', description: 'Ejercicio de cuerpo completo que fortalece toda la cadena posterior.' },
  { id: 'ex7', name: 'Sentadillas', group: 'Piernas', description: 'El rey de los ejercicios de piernas para fuerza y masa.' },
  { id: 'ex8', name: 'Zancadas', group: 'Piernas', description: 'Trabaja cuádriceps, glúteos e isquiotibiales de forma unilateral.' },
  { id: 'ex9', name: 'Prensa de Piernas', group: 'Piernas', description: 'Alternativa a la sentadilla para enfocar en los cuádriceps.' },
  { id: 'ex10', name: 'Press Militar', group: 'Hombros y Brazos', description: 'Desarrolla la fuerza y el tamaño de los hombros.' },
  { id: 'ex11', name: 'Curl de Bíceps', group: 'Hombros y Brazos', description: 'Aísla y construye el pico de los bíceps.' },
  { id: 'ex12', name: 'Fondos de Tríceps', group: 'Hombros y Brazos', description: 'Ejercicio efectivo para construir tríceps masivos.' },
];


// --- DIETAS SIN SUPLEMENTOS ---
const muscleGainWeeklyDiet_noWhey: WeeklyDiet = {
  id: 'mg-nw-1',
  lunes: { breakfast: "Avena (100g) con leche entera y plátano.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Carne de res magra (200g) con patata asada (300g)." },
  martes: { breakfast: "Tortilla de 4 huevos con 2 rebanadas de pan integral.", lunch: "Salmón (200g) con quinoa (100g) y espárragos.", dinner: "Lentejas (plato grande) con arroz y verduras." },
  miércoles: { breakfast: "Yogur griego (250g) con granola y un puñado de nueces.", lunch: "Repetir almuerzo del Lunes.", dinner: "Pasta (150g) con salsa boloñesa de carne magra." },
  jueves: { breakfast: "Avena (100g) con leche y plátano.", lunch: "Repetir almuerzo del Martes.", dinner: "Dos hamburguesas caseras de ternera con pan y ensalada." },
  viernes: { breakfast: "Tortilla de 4 huevos con pan integral.", lunch: "Atún (2 latas) con arroz y maíz.", dinner: "Pizza casera con base de pollo y muchos vegetales." },
  sábado: { breakfast: "Yogur griego con granola y nueces.", lunch: "Comida trampa (disfruta con moderación).", dinner: "Repetir cena del Viernes." },
  domingo: { breakfast: "Avena (100g) con leche y plátano.", lunch: "Pollo asado entero con patatas.", dinner: "Cena ligera: ensalada con queso y pavo." },
};

const muscleGainWeeklyDiet_noWhey_2: WeeklyDiet = {
  id: 'mg-nw-2',
  lunes: { breakfast: "Panqueques de avena y 3 huevos.", lunch: "Arroz con carne picada (200g) y aguacate.", dinner: "Lasaña de carne." },
  martes: { breakfast: "Tostadas (3) con mantequilla de maní y plátano.", lunch: "Garbanzos con chorizo (plato hondo).", dinner: "Pechuga de pavo (250g) con puré de patata." },
  miércoles: { breakfast: "Panqueques de avena y 3 huevos.", lunch: "Repetir almuerzo del Lunes.", dinner: "Wrap de pollo con muchas verduras y queso." },
  jueves: { breakfast: "Tostadas (3) con mantequilla de maní.", lunch: "Repetir almuerzo del Martes.", dinner: "Merluza (250g) con patatas al vapor." },
  viernes: { breakfast: "Panqueques de avena y 3 huevos.", lunch: "Arroz con carne picada.", dinner: "Cena libre." },
  sábado: { breakfast: "Tostadas con mantequilla de maní.", lunch: "Comida trampa.", dinner: "Pechuga de pavo con puré." },
  domingo: { breakfast: "Panqueques de avena y 3 huevos.", lunch: "Comida familiar (asado, etc).", dinner: "Lo que sobró del almuerzo." },
};

const muscleGainWeeklyDiet_noWhey_3: WeeklyDiet = {
  id: 'mg-nw-3',
  lunes: { breakfast: "Bocadillo de jamón y queso con 2 rebanadas de pan.", lunch: "Macarrones con atún y tomate.", dinner: "Solomillo de cerdo (200g) con arroz y verduras." },
  martes: { breakfast: "Leche con cereales (tazón grande) y fruta.", lunch: "Judías pintas con arroz y carne.", dinner: "Contramuslos de pollo (3) al horno con boniato." },
  miércoles: { breakfast: "Bocadillo de jamón y queso.", lunch: "Repetir almuerzo del Lunes.", dinner: "Salmón (200g) con cuscús." },
  jueves: { breakfast: "Leche con cereales.", lunch: "Repetir almuerzo del Martes.", dinner: "Solomillo de cerdo con arroz." },
  viernes: { breakfast: "Bocadillo de jamón y queso.", lunch: "Macarrones con atún.", dinner: "Cena trampa." },
  sábado: { breakfast: "Leche con cereales.", lunch: "Comida libre.", dinner: "Contramuslos de pollo con boniato." },
  domingo: { breakfast: "Bocadillo de jamón y queso.", lunch: "Paella.", dinner: "Cena ligera." },
};

const fatLossWeeklyDiet_noWhey: WeeklyDiet = {
  id: 'fl-nw-1',
  lunes: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Pechuga de pollo (150g) a la plancha con ensalada verde.", dinner: "Crema de calabacín y un filete de merluza." },
  martes: { breakfast: "Yogur natural con un puñado de fresas.", lunch: "Salmón (150g) al horno con espárragos trigueros.", dinner: "Revuelto de tofu con champiñones." },
  miércoles: { breakfast: "Una rebanada de pan integral con aguacate.", lunch: "Lentejas vegetales (plato pequeño).", dinner: "Pavo a la plancha con pimientos asados." },
  jueves: { breakfast: "Tortilla de 2 huevos.", lunch: "Ensalada de garbanzos con atún y verduras.", dinner: "Caldo depurativo y un huevo cocido." },
  viernes: { breakfast: "Yogur natural con fresas.", lunch: "Merluza a la plancha con brócoli.", dinner: "Noche de fajitas de pollo sin tortillas (en un bol)." },
  sábado: { breakfast: "Pan integral con aguacate.", lunch: "Comida social: elegir la opción más saludable (carne/pescado a la plancha).", dinner: "Cena ligera: brocheta de pavo y verduras." },
  domingo: { breakfast: "Tortilla de 2 huevos.", lunch: "Pollo asado (1/4 sin piel) con ensalada.", dinner: "Crema de calabacín." },
};

const fatLossWeeklyDiet_noWhey_2: WeeklyDiet = {
  id: 'fl-nw-2',
  lunes: { breakfast: "Jugo verde (espinaca, apio, piña) y un huevo cocido.", lunch: "Ensalada de garbanzos con pimentón, cilantro y pollo desmechado (120g).", dinner: "Pescado blanco en hoja de bijao con vegetales." },
  martes: { breakfast: "Arepa integral pequeña con aguacate.", lunch: "Carne de pavo molida (150g) salteada con cebolla y tomate.", dinner: "Crema de zanahoria con un toque de jengibre." },
  miércoles: { breakfast: "Yogur griego bajo en grasa con semillas de chía.", lunch: "Sopa de lentejas (solo vegetales) con una porción de quinoa.", dinner: "Revuelto de champiñones y camarones." },
  jueves: { breakfast: "Jugo verde y un huevo cocido.", lunch: "Ensalada de fríjoles rojos con maíz, aguacate y limón.", dinner: "Pechuga de pollo al horno con finas hierbas." },
  viernes: { breakfast: "Arepa integral pequeña con aguacate.", lunch: "Salmón (120g) a la plancha con puré de ahuyama.", dinner: "Gazpacho o sopa fría de tomate." },
  sábado: { breakfast: "Yogur griego bajo en grasa.", lunch: "Comida social: elegir ceviche o carne a la plancha.", dinner: "Brochetas de pavo y vegetales." },
  domingo: { breakfast: "Jugo verde y un huevo cocido.", lunch: "Sancocho de pescado (solo caldo, pescado y un trozo de yuca).", dinner: "Caldo de pollo depurativo." },
};

const fatLossWeeklyDiet_noWhey_3: WeeklyDiet = {
  id: 'fl-nw-3',
  lunes: { breakfast: "Kéfir con frutos rojos y linaza.", lunch: "Ensalada de quinoa con aguacate, tomate y pollo desmechado (120g).", dinner: "Calabacines rellenos de carne molida de pavo." },
  martes: { breakfast: "Tostada integral con hummus y rodajas de pepino.", lunch: "Crema de espinacas. Segundo: Tofu a la plancha con vegetales salteados.", dinner: "Revuelto de dos huevos con espárragos y champiñones." },
  miércoles: { breakfast: "Yogur natural con un puñado de almendras.", lunch: "Fríjoles blancos guisados con verduras, sin embutidos.", dinner: "Filete de tilapia al horno con limón, acompañado de brócoli." },
  jueves: { breakfast: "Batido de papaya con agua y semillas de chía.", lunch: "Pollo al curry (con leche de coco light) y espinacas.", dinner: "Sopa de tomate y un huevo cocido." },
  viernes: { breakfast: "Kéfir con frutos rojos y linaza.", lunch: "Ensalada de lentejas con zanahoria, pimiento y cebolleta.", dinner: "Pinchos de pollo y pimentón a la plancha." },
  sábado: { breakfast: "Tostada integral con hummus.", lunch: "Comida social (elegir opción a la plancha o ensalada).", dinner: "Cena ligera: Gazpacho y una porción de queso pera." },
  domingo: { breakfast: "Yogur natural con almendras.", lunch: "Pollo asado (muslo, sin piel) con ensalada verde.", dinner: "Caldo depurativo de verduras." },
};

const maintenanceWeeklyDiet_noWhey: WeeklyDiet = {
  id: 'm-nw-1',
  lunes: { breakfast: "Dos rebanadas de pan integral con pavo y queso fresco.", lunch: "Arroz con pollo y verduras.", dinner: "Pescado al horno con patata panadera." },
  martes: { breakfast: "Avena (60g) con leche y fruta.", lunch: "Lentejas estofadas con verduras.", dinner: "Ensalada César con pollo a la plancha." },
  miércoles: { breakfast: "Tortilla de 2 huevos con una rebanada de pan integral.", lunch: "Pasta con pesto y tomates cherry.", dinner: "Crema de verduras y un filete de pavo." },
  jueves: { breakfast: "Yogur con muesli y fruta.", lunch: "Guiso de garbanzos con espinacas.", dinner: "Salmón a la plancha con quinoa." },
  viernes: { breakfast: "Pan integral con aguacate y tomate.", lunch: "Paella de marisco (porción moderada).", dinner: "Cena libre." },
  sábado: { breakfast: "Avena con leche y fruta.", lunch: "Comida social/libre.", dinner: "Hamburguesa casera sin exceso de salsas." },
  domingo: { breakfast: "Tortilla de 2 huevos con pan.", lunch: "Comida familiar (asado, etc).", dinner: "Cena ligera: sopa y una pieza de fruta." },
};

const maintenanceWeeklyDiet_noWhey_2: WeeklyDiet = {
  id: 'm-nw-2',
  lunes: { breakfast: "Tostadas con aguacate y huevo.", lunch: "Pollo al curry con arroz basmati.", dinner: "Dorada a la sal con ensalada." },
  martes: { breakfast: "Bol de yogur, avena y frutos rojos.", lunch: "Guiso de ternera con patatas.", dinner: "Wok de verduras con fideos de arroz." },
  miércoles: { breakfast: "Tostadas con aguacate y huevo.", lunch: "Repetir almuerzo Lunes.", dinner: "Pizza casera con base integral." },
  jueves: { breakfast: "Bol de yogur y avena.", lunch: "Repetir almuerzo Martes.", dinner: "Ensalada de pasta con atún." },
  viernes: { breakfast: "Tostadas con aguacate y huevo.", lunch: "Pollo al curry.", dinner: "Cena social." },
  sábado: { breakfast: "Bol de yogur y avena.", lunch: "Comida trampa.", dinner: "Dorada a la sal." },
  domingo: { breakfast: "Tostadas con aguacate y huevo.", lunch: "Lasaña casera.", dinner: "Sopa de pollo." },
};

const maintenanceWeeklyDiet_noWhey_3: WeeklyDiet = {
  id: 'm-nw-3',
  lunes: { breakfast: "Café con leche y 2 croissants.", lunch: "Filete de ternera con patatas fritas.", dinner: "Sopa de pescado." },
  martes: { breakfast: "Zumo de naranja y tostada con mermelada.", lunch: "Canelones de carne.", dinner: "Revuelto de setas y gambas." },
  miércoles: { breakfast: "Café con leche y croissants.", lunch: "Repetir almuerzo Lunes.", dinner: "Merluza en salsa verde." },
  jueves: { breakfast: "Zumo y tostada.", lunch: "Repetir almuerzo Martes.", dinner: "Pechuga de pollo Villaroy." },
  viernes: { breakfast: "Café con leche y croissants.", lunch: "Filete de ternera.", dinner: "Cena fuera." },
  sábado: { breakfast: "Zumo y tostada.", lunch: "Barbacoa.", dinner: "Cena ligera." },
  domingo: { breakfast: "Café con leche y croissants.", lunch: "Comida familiar.", dinner: "Sopa de pescado." },
};


// --- DIETAS CON SUPLEMENTOS ---
const muscleGainWeeklyDiet_withWhey: WeeklyDiet = {
  id: 'mg-w-1',
  lunes: { breakfast: "Avena (80g) con leche y plátano.", lunch: "Pechuga de pollo (180g) con arroz (120g).", dinner: "Carne de res magra (180g) con patata. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Tortilla de 3 huevos con pan integral.", lunch: "Salmón (180g) con quinoa.", dinner: "Lentejas con arroz. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con granola.", lunch: "Repetir almuerzo del Lunes.", dinner: "Pasta con boloñesa. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Avena con leche.", lunch: "Repetir almuerzo del Martes.", dinner: "Hamburguesas caseras. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Tortilla de 3 huevos.", lunch: "Atún con arroz.", dinner: "Pizza casera. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego.", lunch: "Comida libre.", dinner: "Repetir cena del Viernes. Post-entreno: Batido de proteína (opcional)." },
  domingo: { breakfast: "Avena con leche.", lunch: "Pollo asado con patatas.", dinner: "Ensalada y pavo." },
};

const muscleGainWeeklyDiet_withWhey_2: WeeklyDiet = {
  id: 'mg-w-2',
  lunes: { breakfast: "Avena (80g) con leche y un cazo de proteína.", lunch: "Arroz con cerdo en salsa criolla.", dinner: "Dos hamburguesas caseras. Merienda: yogur griego." },
  martes: { breakfast: "Revuelto de 4 huevos con arepa.", lunch: "Pasta con atún y maíz.", dinner: "Salmón (200g) con puré de papa. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Avena (80g) con leche y proteína.", lunch: "Repetir almuerzo del lunes.", dinner: "Fajitas de pollo con guacamole. Merienda: maní." },
  jueves: { breakfast: "Revuelto de 4 huevos con arepa.", lunch: "Repetir almuerzo del martes.", dinner: "Lasaña de carne. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Avena (80g) con leche y proteína.", lunch: "Arroz con cerdo.", dinner: "Cena libre. Merienda: yogur griego." },
  sábado: { breakfast: "Pandebono con avena.", lunch: "Comida trampa.", dinner: "Salmón (200g) con puré de papa. Post-entreno: Batido de proteína." },
  domingo: { breakfast: "Revuelto de 4 huevos con arepa.", lunch: "Asado familiar.", dinner: "Lo que sobró del almuerzo." },
};

const muscleGainWeeklyDiet_withWhey_3: WeeklyDiet = {
  id: 'mg-w-3',
  lunes: { breakfast: "Pan integral (2 rebanadas) con revuelto de 4 claras y 1 yema.", lunch: "Solomillo de cerdo (200g) con cuscús (120g).", dinner: "Pescado azul (200g) al horno con boniato. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Yogur griego (250g) con avena (50g) y un puñado de almendras.", lunch: "Pechuga de pavo (200g) con arroz integral y verduras.", dinner: "Lentejas con patata y chorizo (1 trozo). Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Panqueques de avena (80g) y plátano.", lunch: "Repetir almuerzo Lunes.", dinner: "Ternera guisada (200g) con patata y zanahoria. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Yogur griego (250g) con avena y almendras.", lunch: "Repetir almuerzo Martes.", dinner: "Pasta (120g) con pollo, brócoli y salsa de queso. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Pan integral con revuelto de claras.", lunch: "Solomillo de cerdo (200g) con cuscús.", dinner: "Cena libre. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Panqueques de avena y plátano.", lunch: "Comida trampa/libre.", dinner: "Pescado azul (200g) al horno con boniato." },
  domingo: { breakfast: "Yogur griego con avena y almendras.", lunch: "Comida familiar (sancocho, etc).", dinner: "Lentejas con patata y chorizo." },
};


const fatLossWeeklyDiet_withWhey: WeeklyDiet = {
  id: 'fl-w-1',
  lunes: { breakfast: "Yogur griego con fresas.", lunch: "Ensalada grande con pechuga de pollo (150g).", dinner: "Sopa de verduras. Post-entreno o merienda: Batido de proteína." },
  martes: { breakfast: "Revoltillo de 1 huevo y 2 claras.", lunch: "Filete de pescado con patacón asado.", dinner: "Ensalada de atún en agua. Post-entreno o merienda: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego.", lunch: "Lentejas con solo verduras (plato pequeño).", dinner: "Wok de verduras y gambas. Post-entreno o merienda: Batido de proteína." },
  jueves: { breakfast: "Revoltillo de 1 huevo y 2 claras.", lunch: "Ensalada grande con pollo (150g).", dinner: "Crema de ahuyama. Post-entreno o merienda: Batido de proteína." },
  viernes: { breakfast: "Yogur griego.", lunch: "Salmón (120g) con brócoli.", dinner: "Ensalada con huevo duro. Post-entreno o merienda: Batido de proteína." },
  sábado: { breakfast: "Revoltillo de 1 huevo y 2 claras.", lunch: "Comida libre controlada (ej. ajiaco sin crema).", dinner: "Pinchos de pollo. Post-entreno o merienda: Batido de proteína." },
  domingo: { breakfast: "Yogur griego.", lunch: "Pollo a la plancha con ensalada.", dinner: "Sopa de verduras." },
};

const fatLossWeeklyDiet_withWhey_2: WeeklyDiet = {
  id: 'fl-w-2',
  lunes: { breakfast: "Una pieza de fruta.", lunch: "Pechuga de pavo (150g) a la plancha con puré de calabacín.", dinner: "Ensalada de canónigos, tomate y queso pera. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Dos tortitas de arroz integral.", lunch: "Salmón al papillote con verduras.", dinner: "Revuelto de claras con champiñones." },
  miércoles: { breakfast: "Yogur griego natural sin azúcar.", lunch: "Pollo al curry (con leche de coco light) y brócoli.", dinner: "Caldo de verduras y un filete de merluza. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Una pieza de fruta.", lunch: "Wok de verduras con tofu.", dinner: "Crema de espárragos y un huevo cocido." },
  viernes: { breakfast: "Dos tortitas de arroz integral.", lunch: "Ensalada de lentejas con atún.", dinner: "Pescado blanco al horno con limón. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego natural sin azúcar.", lunch: "Ceviche de pescado.", dinner: "Brocheta de pavo y pimentón." },
  domingo: { breakfast: "Una pieza de fruta.", lunch: "Sancocho (caldo, presa y una papa).", dinner: "Consomé o caldo. Post-entreno: Batido de proteína." },
};

const fatLossWeeklyDiet_withWhey_3: WeeklyDiet = {
  id: 'fl-w-3',
  lunes: { breakfast: "Tortilla de 3 claras y espinacas.", lunch: "Ensalada completa con 120g de pollo a la plancha.", dinner: "Pescado blanco (150g) al horno con habichuelinas. Merienda: Batido de proteína." },
  martes: { breakfast: "Yogur natural 0% con frutos rojos.", lunch: "Sopa de lentejas vegetales (plato pequeño).", dinner: "Revuelto de tofu (150g) con champiñones." },
  miércoles: { breakfast: "Tortilla de 3 claras.", lunch: "Crema de verduras y filete de pavo (120g).", dinner: "Salmón a la plancha (120g) con ensalada. Merienda: Batido de proteína." },
  jueves: { breakfast: "Yogur natural 0%.", lunch: "Wok de pollo y pimentón.", dinner: "Ensalada de garbanzos (80g) con pimiento y atún." },
  viernes: { breakfast: "Tortilla de 3 claras y espinacas.", lunch: "Ensalada completa con 100g de camarones.", dinner: "Hamburguesa de lentejas casera sin pan. Merienda: Batido de proteína." },
  sábado: { breakfast: "Yogur natural 0%.", lunch: "Cazuela de mariscos (solo el caldo y mariscos).", dinner: "Pinchos de pollo y pimentón." },
  domingo: { breakfast: "Tortilla de 3 claras.", lunch: "Pollo asado sin piel con ensalada.", dinner: "Caldo de pollo con menudencias. Merienda: Batido de proteína." },
};


const maintenanceWeeklyDiet_withWhey: WeeklyDiet = {
  id: 'm-w-1',
  lunes: { breakfast: "Pan integral (2 rebanadas) con pavo.", lunch: "Arroz (taza) con pollo y verduras.", dinner: "Pescado al horno con patatas. Merienda: Batido de proteína." },
  martes: { breakfast: "Avena (50g) con leche.", lunch: "Lentejas estofadas.", dinner: "Ensalada César con pollo." },
  miércoles: { breakfast: "Tortilla de 2 huevos.", lunch: "Pasta con pesto.", dinner: "Crema de verduras con pavo. Merienda: Batido de proteína." },
  jueves: { breakfast: "Yogur con muesli.", lunch: "Guiso de garbanzos.", dinner: "Salmón a la plancha." },
  viernes: { breakfast: "Pan integral con aguacate.", lunch: "Paella (porción moderada).", dinner: "Cena libre. Merienda: Batido de proteína." },
  sábado: { breakfast: "Avena con leche.", lunch: "Comida social.", dinner: "Hamburguesa casera." },
  domingo: { breakfast: "Tortilla de 2 huevos.", lunch: "Comida familiar.", dinner: "Sopa y fruta." },
};

const maintenanceWeeklyDiet_withWhey_2: WeeklyDiet = {
  id: 'm-w-2',
  lunes: { breakfast: "Revuelto de 2 huevos con arepa.", lunch: "Ensalada de pasta con pollo y maíz.", dinner: "Crema de verduras y filete de pavo. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Yogur griego con avena (30g) y arándanos.", lunch: "Lentejas con arroz y verduras.", dinner: "Wok de carne de res con brócoli." },
  miércoles: { breakfast: "Arepa con aguacate y pavo.", lunch: "Pescado al horno con papa.", dinner: "Ensalada césar con pollo. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Revuelto de 2 huevos con arepa.", lunch: "Guiso de garbanzos con espinacas.", dinner: "Hamburguesa de pollo con ensalada." },
  viernes: { breakfast: "Yogur griego con avena.", lunch: "Pasta con salsa de tomate y carne molida.", dinner: "Noche de arepas rellenas. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Arepa con aguacate.", lunch: "Comida social.", dinner: "Cena ligera: revuelto de champiñones y camarones." },
  domingo: { breakfast: "Revuelto de 2 huevos con arepa.", lunch: "Comida familiar.", dinner: "Sopa de pollo y fideos." },
};

const maintenanceWeeklyDiet_withWhey_3: WeeklyDiet = {
  id: 'm-w-3',
  lunes: { breakfast: "Avena (50g) cocida con leche.", lunch: "Pechuga de pollo (150g) con arroz y ensalada.", dinner: "Salmón (150g) con espárragos. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Arepa con tomate y jamón.", lunch: "Lentejas guisadas.", dinner: "Tortilla de 3 huevos con atún." },
  miércoles: { breakfast: "Yogur griego con almendras.", lunch: "Lomo de cerdo (150g) con puré de manzana.", dinner: "Wok de verduras con camarones. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Avena (50g) cocida.", lunch: "Quinoa con pollo desmechado y aguacate.", dinner: "Pescado en salsa verde." },
  viernes: { breakfast: "Arepa con tomate y jamón.", lunch: "Carne guisada con papa.", dinner: "Cena libre. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego con almendras.", lunch: "Comida social.", dinner: "Ensalada de pasta fría con atún." },
  domingo: { breakfast: "Avena (50g) cocida.", lunch: "Paella o comida familiar.", dinner: "Crema de ahuyama y un yogur." },
};


export const sampleWeeklyDiets: SampleDiets = {
  'muscle-gain': {
    withWhey: [muscleGainWeeklyDiet_withWhey, muscleGainWeeklyDiet_withWhey_2, muscleGainWeeklyDiet_withWhey_3],
    withoutWhey: [muscleGainWeeklyDiet_noWhey, muscleGainWeeklyDiet_noWhey_2, muscleGainWeeklyDiet_noWhey_3],
  },
  'fat-loss': {
    withWhey: [fatLossWeeklyDiet_withWhey, fatLossWeeklyDiet_withWhey_2, fatLossWeeklyDiet_withWhey_3],
    withoutWhey: [fatLossWeeklyDiet_noWhey, fatLossWeeklyDiet_noWhey_2, fatLossWeeklyDiet_noWhey_3],
  },
  'maintenance': {
    withWhey: [maintenanceWeeklyDiet_withWhey, maintenanceWeeklyDiet_withWhey_2, maintenanceWeeklyDiet_withWhey_3],
    withoutWhey: [maintenanceWeeklyDiet_noWhey, maintenanceWeeklyDiet_noWhey_2, maintenanceWeeklyDiet_noWhey_3],
  },
};

// --- STATIC WORKOUT PLANS ---

export const sampleWorkoutPlans: SampleWorkoutPlans = {
  'muscle-gain': {
    '3': [
      {
        id: 'mg-3-1',
        name: 'Full Body A/B/A',
        week: {
          'Día 1': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '4x6-8' }, { name: 'Press de Banca', sets: '4x6-8' }, { name: 'Remo con Barra', sets: '4x6-8' }, { name: 'Elevaciones Laterales', sets: '3x10-12' }, { name: 'Curl de Bíceps', sets: '3x10-12' }, ] },
          'Día 2': { name: 'Descanso', exercises: [] },
          'Día 3': { name: 'Full Body B', exercises: [ { name: 'Peso Muerto', sets: '3x5' }, { name: 'Press Militar', sets: '4x6-8' }, { name: 'Dominadas', sets: '4x Fallo' }, { name: 'Prensa de Piernas', sets: '3x10-12' }, { name: 'Fondos de Tríceps', sets: '3x10-12' }, ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '4x6-8' }, { name: 'Press de Banca', sets: '4x6-8' }, { name: 'Remo con Barra', sets: '4x6-8' }, { name: 'Elevaciones Laterales', sets: '3x10-12' }, { name: 'Curl de Bíceps', sets: '3x10-12' }, ] },
        }
      },
    ],
    '4': [
      {
        id: 'mg-4-1',
        name: 'Torso/Pierna',
        week: {
          'Día 1': { name: 'Torso (Fuerza)', exercises: [ { name: 'Press de Banca', sets: '5x5' }, { name: 'Remo con Barra', sets: '5x5' }, { name: 'Press Militar', sets: '3x6-8' }, { name: 'Dominadas', sets: '3x Fallo' }, ] },
          'Día 2': { name: 'Pierna (Fuerza)', exercises: [ { name: 'Sentadillas', sets: '5x5' }, { name: 'Peso Muerto Rumano', sets: '3x8-10' }, { name: 'Prensa de Piernas', sets: '3x8-10' }, { name: 'Elevación de Talones', sets: '4x12' }, ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Torso (Hipertrofia)', exercises: [ { name: 'Press Inclinado con Mancuernas', sets: '4x8-12' }, { name: 'Remo con Mancuerna', sets: '4x8-12' }, { name: 'Elevaciones Laterales', sets: '4x10-15' }, { name: 'Curl de Bíceps', sets: '3x10-12' }, { name: 'Extensiones de Tríceps', sets: '3x10-12' }, ] },
          'Día 5': { name: 'Pierna (Hipertrofia)', exercises: [ { name: 'Zancadas', sets: '4x10-12' }, { name: 'Curl Femoral', sets: '4x10-15' }, { name: 'Extensiones de Cuádriceps', sets: '4x10-15' }, { name: 'Abductores', sets: '3x15-20' }, ] },
        }
      },
    ],
    '5': [
      {
        id: 'mg-5-1',
        name: 'Push/Pull/Legs',
        week: {
          'Día 1': { name: 'Push (Empuje)', exercises: [ { name: 'Press de Banca', sets: '4x6-8' }, { name: 'Press Militar', sets: '3x8-10' }, { name: 'Aperturas con Mancuernas', sets: '3x10-12' }, { name: 'Fondos de Tríceps', sets: '3x Fallo' }, { name: 'Elevaciones Laterales', sets: '4x10-15' }, ] },
          'Día 2': { name: 'Pull (Tirón)', exercises: [ { name: 'Dominadas', sets: '4x Fallo' }, { name: 'Remo con Barra', sets: '4x8-10' }, { name: 'Face Pulls', sets: '3x15-20' }, { name: 'Curl de Bíceps', sets: '4x10-12' }, ] },
          'Día 3': { name: 'Legs (Piernas)', exercises: [ { name: 'Sentadillas', sets: '4x8-10' }, { name: 'Peso Muerto Rumano', sets: '3x10-12' }, { name: 'Prensa de Piernas', sets: '3x10-15' }, { name: 'Elevación de Talones', sets: '4x15' }, ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Push (Empuje)', exercises: [ { name: 'Press Inclinado', sets: '4x8-12' }, { name: 'Press con Mancuernas (Hombro)', sets: '4x10-12' }, { name: 'Flexiones', sets: '3x Fallo' }, { name: 'Extensiones de Tríceps', sets: '3x10-15' }, ] },
        }
      },
    ]
  },
  'fat-loss': {
    '3': [
      {
        id: 'fl-3-1',
        name: 'Full Body + Cardio',
        week: {
          'Día 1': { name: 'Full Body & HIIT', exercises: [ { name: 'Sentadillas', sets: '3x10-12' }, { name: 'Flexiones', sets: '3x Fallo' }, { name: 'Remo con Mancuerna', sets: '3x10-12' }, { name: 'HIIT: 15 min (Cinta/Bici)', sets: '1 min on, 1 min off' }, ] },
          'Día 2': { name: 'Cardio LISS', exercises: [ { name: 'Caminata inclinada o Elíptica', sets: '45-60 min' } ] },
          'Día 3': { name: 'Full Body & HIIT', exercises: [ { name: 'Peso Muerto', sets: '3x8' }, { name: 'Press Militar', sets: '3x10' }, { name: 'Zancadas', sets: '3x12 por pierna' }, { name: 'HIIT: 15 min (Cuerda)', sets: '30s on, 30s off' }, ] },
        }
      },
    ],
    '4': [
      {
        id: 'fl-4-1',
        name: 'Torso/Pierna + Cardio',
        week: {
          'Día 1': { name: 'Torso y HIIT', exercises: [ { name: 'Press de Banca', sets: '3x10' }, { name: 'Dominadas Asistidas', sets: '3x Fallo' }, { name: 'Remo en Polea', sets: '3x12' }, { name: 'HIIT en Remo: 10 min', sets: '20s on, 40s off' }, ] },
          'Día 2': { name: 'Pierna y Core', exercises: [ { name: 'Prensa de Piernas', sets: '3x15' }, { name: 'Curl Femoral', sets: '3x15' }, { name: 'Sentadilla Goblet', sets: '3x12' }, { name: 'Plancha', sets: '3x 60s' }, ] },
          'Día 3': { name: 'Cardio LISS', exercises: [ { name: 'Ciclismo o Elíptica', sets: '45 min' } ] },
          'Día 4': { name: 'Circuito Full Body', exercises: [ { name: 'Realizar 3-4 rondas de:', sets: 'Flexiones, Zancadas, Remo, Hombro, Plancha' } ] },
        }
      },
    ],
    '5': [
      {
        id: 'fl-5-1',
        name: 'Full Body 3x + Cardio 2x',
        week: {
          'Día 1': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '3x12' }, { name: 'Press de Banca', sets: '3x12' }, { name: 'Remo con Barra', sets: '3x12' } ] },
          'Día 2': { name: 'HIIT', exercises: [ { name: '20 min de Sprints en cinta o bici' } ] },
          'Día 3': { name: 'Full Body B', exercises: [ { name: 'Peso Muerto', sets: '3x10' }, { name: 'Press Militar', sets: '3x12' }, { name: 'Dominadas', sets: '3x Fallo' } ] },
          'Día 4': { name: 'Cardio LISS', exercises: [ { name: '45-60 min de cardio moderado' } ] },
          'Día 5': { name: 'Full Body C (Metabólico)', exercises: [ { name: 'Circuito: Kettlebell Swings, Burpees, Zancadas, Flexiones' } ] },
        }
      },
    ],
  },
  'maintenance': {
    '3': [
      {
        id: 'm-3-1',
        name: 'Full Body Clásico',
        week: {
          'Día 1': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '3x8-10' }, { name: 'Press de Banca', sets: '3x8-10' }, { name: 'Remo con Barra', sets: '3x8-10' }, ] },
          'Día 2': { name: 'Descanso / Actividad Ligera', exercises: [] },
          'Día 3': { name: 'Full Body B', exercises: [ { name: 'Peso Muerto Rumano', sets: '3x10' }, { name: 'Press Militar', sets: '3x8-10' }, { name: 'Dominadas', sets: '3x Fallo' }, ] },
          'Día 4': { name: 'Descanso / Actividad Ligera', exercises: [] },
          'Día 5': { name: 'Full Body A (Variación)', exercises: [ { name: 'Prensa de Piernas', sets: '3x10-12' }, { name: 'Press Inclinado', sets: '3x10-12' }, { name: 'Remo con Mancuerna', sets: '3x10-12' }, ] },
        }
      },
    ],
    '4': [
       {
        id: 'm-4-1',
        name: 'Torso/Pierna Clásico',
        week: {
          'Día 1': { name: 'Torso', exercises: [ { name: 'Press de Banca', sets: '3x8-12' }, { name: 'Remo con Barra', sets: '3x8-12' }, { name: 'Elevaciones Laterales', sets: '3x10-15' }, { name: 'Curl de Bíceps', sets: '2x10-15' }, ] },
          'Día 2': { name: 'Pierna', exercises: [ { name: 'Sentadillas', sets: '3x8-12' }, { name: 'Curl Femoral', sets: '3x10-15' }, { name: 'Elevación de Talones', sets: '3x15-20' }, ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Torso', exercises: [ { name: 'Press Militar', sets: '3x8-12' }, { name: 'Dominadas', sets: '3x Fallo' }, { name: 'Fondos de Tríceps', sets: '3x10-15' }, { name: 'Face Pulls', sets: '2x15-20' }, ] },
          'Día 5': { name: 'Pierna', exercises: [ { name: 'Peso Muerto', sets: '3x6-8' }, { name: 'Zancadas', sets: '3x10-12 por pierna' }, { name: 'Prensa de Piernas', sets: '3x10-15' }, ] },
        }
      },
    ],
    '5': [
       {
        id: 'm-5-1',
        name: 'Rutina Variada',
        week: {
          'Día 1': { name: 'Pierna (Énfasis Cuádriceps)', exercises: [ { name: 'Sentadillas', sets: '4x8' }, { name: 'Prensa de Piernas', sets: '3x12' }, { name: 'Extensiones de Cuádriceps', sets: '3x15' }, ] },
          'Día 2': { name: 'Torso (Énfasis Pecho)', exercises: [ { name: 'Press de Banca', sets: '4x8' }, { name: 'Aperturas Inclinadas', sets: '3x12' }, { name: 'Flexiones', sets: '3x Fallo' }, ] },
          'Día 3': { name: 'Pierna (Énfasis Femoral)', exercises: [ { name: 'Peso Muerto Rumano', sets: '4x10' }, { name: 'Curl Femoral', sets: '3x15' }, { name: 'Hip Thrust', sets: '3x12' }, ] },
          'Día 4': { name: 'Torso (Énfasis Espalda)', exercises: [ { name: 'Dominadas', sets: '4x Fallo' }, { name: 'Remo con Barra T', sets: '3x10' }, { name: 'Pullover en polea', sets: '3x15' }, ] },
          'Día 5': { name: 'Hombros y Brazos', exercises: [ { name: 'Press Militar', sets: '4x8' }, { name: 'Elevaciones Laterales', sets: '4x15' }, { name: 'Curl de Bíceps', sets: '3x12' }, { name: 'Press Francés', sets: '3x12' }, ] },
        }
      },
    ],
  },
};

    

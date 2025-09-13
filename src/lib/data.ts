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
  lunes: { breakfast: "Tazón de avena (80g) con leche entera, plátano y nueces.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Filete de ternera (180g) con patatas asadas y ensalada." },
  martes: { breakfast: "Tortilla de 4 huevos con queso y espinacas. 2 rebanadas de pan integral.", lunch: "Salmón a la plancha (180g) con quinoa (120g) y espárragos.", dinner: "Lentejas estofadas con chorizo y verduras." },
  miércoles: { breakfast: "Yogur griego con granola, miel y frutas.", lunch: "Repetir almuerzo de Lunes.", dinner: "Hamburguesa casera doble con pan y ensalada." },
  jueves: { breakfast: "Tostadas francesas (2 rebanadas) con sirope de arce y frutas.", lunch: "Repetir almuerzo de Martes.", dinner: "Pasta a la boloñesa (150g de pasta) con carne picada." },
  viernes: { breakfast: "Tazón de avena (80g) con leche entera, plátano y nueces.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Pizza casera alta en proteínas." },
  sábado: { breakfast: "Tortilla de 4 huevos con queso y espinacas.", lunch: "Comida libre.", dinner: "Salmón a la plancha (180g) con quinoa (120g)." },
  domingo: { breakfast: "Yogur griego con granola, miel y frutas.", lunch: "Comida familiar.", dinner: "Lentejas estofadas con chorizo y verduras." },
};

const muscleGainWeeklyDiet_noWhey_2: WeeklyDiet = {
  id: 'mg-nw-2',
  lunes: { breakfast: "Revuelto de 3 huevos enteros y 2 claras con aguacate y una arepa de maíz.", lunch: "Carne de cerdo guisada (200g) con arroz blanco (150g) y plátano maduro frito.", dinner: "Pechuga de pavo (200g) a la plancha con puré de batata y ensalada verde." },
  martes: { breakfast: "Panqueques de avena (100g) con miel, fresas y un puñado de almendras.", lunch: "Garbanzos guisados (200g) con costillas de cerdo y verduras.", dinner: "Filete de atún rojo (180g) a la plancha con cuscús (120g) y pimientos asados." },
  miércoles: { breakfast: "Tostadas de pan de centeno con queso cottage, tomate y aceite de oliva.", lunch: "Repetir almuerzo de Lunes.", dinner: "Muslos de pollo al horno (250g) con patatas panaderas y cebolla." },
  jueves: { breakfast: "Revuelto de 3 huevos enteros y 2 claras con aguacate y una arepa de maíz.", lunch: "Repetir almuerzo de Martes.", dinner: "Lasaña de carne casera con extra queso." },
  viernes: { breakfast: "Panqueques de avena (100g) con miel, fresas y un puñado de almendras.", lunch: "Carne de cerdo guisada (200g) con arroz blanco (150g) y plátano maduro frito.", dinner: "Noche de tacos con carne picada, guacamole, queso y varias tortillas." },
  sábado: { breakfast: "Tostadas de pan de centeno con queso cottage, tomate y aceite de oliva.", lunch: "Comida trampa/libre.", dinner: "Filete de atún rojo (180g) a la plancha con cuscús (120g)." },
  domingo: { breakfast: "Revuelto de 3 huevos enteros y 2 claras con aguacate y una arepa de maíz.", lunch: "Comida familiar (ej. paella, asado).", dinner: "Muslos de pollo al horno (250g) con patatas panaderas." },
};

const muscleGainWeeklyDiet_noWhey_3: WeeklyDiet = {
  id: 'mg-nw-3',
  lunes: { breakfast: "Gachas de avena (100g) con leche, mantequilla de cacahuete y rodajas de plátano.", lunch: "Lomo de cerdo al horno (200g) con arroz integral (150g) y judías verdes.", dinner: "Bacalao a la vizcaína (200g) con patatas cocidas." },
  martes: { breakfast: "Sándwich de pan integral con 4 huevos revueltos, queso y pavo.", lunch: "Pollo al ajillo (200g) con cuscús (150g) y ensalada.", dinner: "Sopa de lentejas rojas con verduras y un toque de comino." },
  miércoles: { breakfast: "Yogur griego (200g) con nueces, miel y un puñado de arándanos.", lunch: "Repetir almuerzo del lunes.", dinner: "Pasta carbonara (150g) con guanciale, huevo y queso pecorino." },
  jueves: { breakfast: "Sándwich de pan integral con 4 huevos revueltos, queso y pavo.", lunch: "Repetir almuerzo del martes.", dinner: "Solomillo de ternera (180g) a la plancha con puré de boniato." },
  viernes: { breakfast: "Gachas de avena (100g) con leche, mantequilla de cacahuete y plátano.", lunch: "Lomo de cerdo al horno (200g) con arroz integral (150g).", dinner: "Cena libre con amigos." },
  sábado: { breakfast: "Yogur griego (200g) con nueces y miel.", lunch: "Comida trampa/libre.", dinner: "Bacalao a la vizcaína (200g) con patatas." },
  domingo: { breakfast: "Sándwich de pan integral con 4 huevos revueltos y queso.", lunch: "Barbacoa o asado familiar.", dinner: "Sopa de lentejas rojas para una cena ligera." },
};

const fatLossWeeklyDiet_noWhey: WeeklyDiet = {
  id: 'fl-nw-1',
  lunes: { breakfast: "Revoltillo de 3 claras con espinacas. 1 rebanada de pan integral.", lunch: "Pechuga de pollo a la plancha (150g) con ensalada verde grande.", dinner: "Sopa de verduras con trozos de pavo." },
  martes: { breakfast: "Yogur griego natural (150g) con un puñado de fresas.", lunch: "Filete de merluza al horno con espárragos.", dinner: "Ensalada de atún (en agua) con pimiento y cebolla." },
  miércoles: { breakfast: "Avena (30g) con agua y canela.", lunch: "Lentejas guisadas con verduras (sin grasas).", dinner: "Wok de verduras con tofu o gambas." },
  jueves: { breakfast: "Revoltillo de 3 claras con espinacas.", lunch: "Pechuga de pollo (150g) con ensalada.", dinner: "Crema de calabacín y puerro." },
  viernes: { breakfast: "Yogur griego natural (150g) con fresas.", lunch: "Salmón a la plancha (120g) con brócoli al vapor.", dinner: "Ensalada completa con huevo duro." },
  sábado: { breakfast: "Avena (30g) con agua y canela.", lunch: "Hamburguesa de pavo (sin pan) con ensalada.", dinner: "Parrillada de verduras." },
  domingo: { breakfast: "Revoltillo de 3 claras con espinacas.", lunch: "Comida libre controlada.", dinner: "Sopa de verduras." },
};

const fatLossWeeklyDiet_noWhey_2: WeeklyDiet = {
  id: 'fl-nw-2',
  lunes: { breakfast: "Batido verde con espinacas, manzana y jengibre.", lunch: "Ensalada de garbanzos con pepino, tomate y limón.", dinner: "Pescado blanco al vapor con judías verdes." },
  martes: { breakfast: "Dos tortitas de arroz con aguacate.", lunch: "Pavo a la plancha (150g) con setas salteadas.", dinner: "Crema de zanahoria y jengibre." },
  miércoles: { breakfast: "Yogur de soja con arándanos.", lunch: "Quinoa (60g en seco) con verduras asadas.", dinner: "Revuelto de champiñones y gambas." },
  jueves: { breakfast: "Batido verde con espinacas, manzana y jengibre.", lunch: "Ensalada de lentejas con pimiento rojo y cebolla morada.", dinner: "Pollo al horno con hierbas y limón." },
  viernes: { breakfast: "Dos tortitas de arroz con aguacate.", lunch: "Salmón (120g) al papillote con calabacín y pimiento.", dinner: "Gazpacho andaluz." },
  sábado: { breakfast: "Yogur de soja con arándanos.", lunch: "Comida social con elecciones conscientes.", dinner: "Brochetas de pollo y verduras." },
  domingo: { breakfast: "Batido verde con espinacas, manzana y jengibre.", lunch: "Paella de marisco (porción controlada).", dinner: "Caldo de verduras depurativo." },
};

const fatLossWeeklyDiet_noWhey_3: WeeklyDiet = {
  id: 'fl-nw-3',
  lunes: { breakfast: "Kéfir natural con semillas de lino y frambuesas.", lunch: "Ensalada de quinoa con aguacate, tomate y pollo desmenuzado (120g).", dinner: "Calabacines rellenos de carne picada de pavo y verduras." },
  martes: { breakfast: "Tostada de pan de centeno con hummus y rodajas de pepino.", lunch: "Crema de puerros y calabacín. Segundo: Sepia a la plancha con ajo y perejil.", dinner: "Revuelto de dos huevos con espárragos trigueros y champiñones." },
  miércoles: { breakfast: "Yogur natural con un puñado de nueces.", lunch: "Alubias blancas con verduras, sin embutidos.", dinner: "Filete de panga al horno con limón y hierbas, acompañado de brócoli al vapor." },
  jueves: { breakfast: "Batido de frutos rojos con bebida de almendras sin azúcar.", lunch: "Pechuga de pollo al curry (con leche de coco light) y espinacas.", dinner: "Sopa juliana y un huevo duro." },
  viernes: { breakfast: "Kéfir natural con semillas de lino y frambuesas.", lunch: "Ensalada de lentejas pardinas con zanahoria, pimiento y cebolleta.", dinner: "Brochetas de pavo y verduras (pimiento, cebolla, calabacín)." },
  sábado: { breakfast: "Tostada de pan de centeno con hummus y rodajas de pepino.", lunch: "Comida social (elegir opción a la plancha o ensalada).", dinner: "Cena ligera: Gazpacho y una porción de queso fresco." },
  domingo: { breakfast: "Yogur natural con un puñado de nueces.", lunch: "Pollo asado (muslo, sin piel) con ensalada verde.", dinner: "Caldo depurativo de verduras." },
};

const maintenanceWeeklyDiet_noWhey: WeeklyDiet = {
  id: 'm-nw-1',
  lunes: { breakfast: "Avena (50g) con leche, plátano y almendras.", lunch: "Garbanzos cocidos (150g) con espinacas y huevo duro.", dinner: "Pechuga de pavo (150g) con batata asada y ensalada." },
  martes: { breakfast: "Tostada integral con aguacate y 2 huevos.", lunch: "Arroz (80g) con pollo en salsa de tomate.", dinner: "Salmón al horno con patatas y pimientos." },
  miércoles: { breakfast: "Yogur griego con granola y fruta.", lunch: "Quinoa (80g) con verduras y queso fresco.", dinner: "Ternera a la plancha (150g) con puré de calabaza." },
  jueves: { breakfast: "Avena (50g) con leche y frutas.", lunch: "Pasta integral con pesto y tomates cherry.", dinner: "Merluza en salsa verde con guisantes." },
  viernes: { breakfast: "Tostada integral con aguacate y 2 huevos.", lunch: "Lentejas estofadas con arroz.", dinner: "Pollo asado con ensalada mixta." },
  sábado: { breakfast: "Yogur griego con granola.", lunch: "Comida social.", dinner: "Cena ligera: tortilla francesa y ensalada." },
  domingo: { breakfast: "Avena (50g) con leche y frutas.", lunch: "Comida familiar.", dinner: "Ensalada César con pollo." },
};

const maintenanceWeeklyDiet_noWhey_2: WeeklyDiet = {
  id: 'm-nw-2',
  lunes: { breakfast: "Dos tostadas de pan integral con tomate rallado, jamón serrano y aceite de oliva.", lunch: "Salmorejo cordobés con huevo duro picado y jamón.", dinner: "Filete de lubina a la espalda con ajo y perejil, acompañado de brócoli al vapor." },
  martes: { breakfast: "Bowl de yogur natural con kiwi, semillas de chía y un chorrito de miel.", lunch: "Potaje de lentejas con verduras (zanahoria, puerro, pimiento).", dinner: "Revuelto de setas y espárragos trigueros con gambas." },
  miércoles: { breakfast: "Avena cocida (40g) con leche, canela y manzana en trozos.", lunch: "Pechuga de pollo a la plancha con pimientos de padrón y ensalada de rúcula y parmesano.", dinner: "Crema de calabaza asada con jengibre." },
  jueves: { breakfast: "Dos tostadas de pan integral con aguacate y salmón ahumado.", lunch: "Arroz integral salteado con verduras estilo oriental y tofu.", dinner: "Merluza en salsa verde con almejas." },
  viernes: { breakfast: "Bowl de yogur natural con kiwi, semillas de chía y un chorrito de miel.", lunch: "Ensalada campera (patata cocida, atún, pimiento, cebolla, huevo duro).", dinner: "Solomillo de cerdo a la plancha con salsa de champiñones y boniato asado." },
  sábado: { breakfast: "Tostadas francesas con fruta fresca.", lunch: "Comida libre (pizza, hamburguesa...).", dinner: "Cena ligera: ensalada de tomate y mozzarella con albahaca." },
  domingo: { breakfast: "Avena cocida (40g) con leche, canela y manzana en trozos.", lunch: "Comida familiar (ej. cocido, paella).", dinner: "Caldo de pollo casero con fideos y pollo desmenuzado." },
};

const maintenanceWeeklyDiet_noWhey_3: WeeklyDiet = {
  id: 'm-nw-3',
  lunes: { breakfast: "Tortilla de dos huevos con queso fresco y una tostada integral.", lunch: "Guiso de ternera con patatas y zanahorias.", dinner: "Ensalada de cuscús con verduras asadas y garbanzos." },
  martes: { breakfast: "Batido de yogur, espinacas, mango y jengibre.", lunch: "Macarrones integrales con boloñesa de lentejas rojas.", dinner: "Dorada a la sal con ensalada de tomate." },
  miércoles: { breakfast: "Pan de centeno con requesón, miel y nueces.", lunch: "Judías verdes salteadas con jamón y patata cocida.", dinner: "Muslos de pollo al horno con hierbas provenzales y boniato." },
  jueves: { breakfast: "Tortilla de dos huevos con queso fresco y una tostada integral.", lunch: "Paella de verduras (porción moderada).", dinner: "Crema de champiñones y picatostes." },
  viernes: { breakfast: "Batido de yogur, espinacas, mango y jengibre.", lunch: "Lentejas a la riojana (versión ligera, con chorizo de pavo).", dinner: "Tacos de pescado con col lombarda, aguacate y salsa de yogur." },
  sábado: { breakfast: "Pan de centeno con requesón, miel y nueces.", lunch: "Comida social libre.", dinner: "Cena social libre." },
  domingo: { breakfast: "Chocolate con churros (ocasional).", lunch: "Comida familiar (asado o similar).", dinner: "Sándwich vegetal con pan integral." },
};


// --- DIETAS CON SUPLEMENTOS ---
const muscleGainWeeklyDiet_withWhey: WeeklyDiet = {
  id: 'mg-w-1',
  lunes: { breakfast: "Tortilla de 3 huevos con queso. 2 rebanadas pan integral.", lunch: "Pechuga de pollo (150g) con arroz (150g).", dinner: "Filete de ternera (180g) con patatas. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Avena (60g) con leche, plátano y nueces.", lunch: "Salmón (180g) con quinoa (120g).", dinner: "Lentejas con chorizo. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con granola y miel.", lunch: "Repetir almuerzo de Lunes.", dinner: "Hamburguesa casera doble. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Tortilla de 3 huevos con queso.", lunch: "Repetir almuerzo de Martes.", dinner: "Pasta a la boloñesa (120g pasta). Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Avena (60g) con leche y frutas.", lunch: "Pechuga de pollo (150g) con arroz (150g).", dinner: "Pizza casera. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego con granola.", lunch: "Comida libre.", dinner: "Salmón a la plancha. Post-entreno: Batido de proteína (opcional)." },
  domingo: { breakfast: "Tortilla de 3 huevos.", lunch: "Comida familiar.", dinner: "Lentejas con chorizo." },
};

const muscleGainWeeklyDiet_withWhey_2: WeeklyDiet = {
  id: 'mg-w-2',
  lunes: { breakfast: "Avena (80g) con leche y un cazo de proteína en polvo sabor chocolate.", lunch: "Arroz basmati (150g) con magro de cerdo en salsa de tomate.", dinner: "Dos hamburguesas de ternera con queso y ensalada. Merienda: yogur griego y fruta." },
  martes: { breakfast: "Revuelto de 4 huevos con jamón y dos tostadas integrales.", lunch: "Pasta (150g) con atún, tomate y aceitunas.", dinner: "Salmón a la plancha (200g) con puré de patata. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Avena (80g) con leche y un cazo de proteína en polvo sabor vainilla.", lunch: "Repetir almuerzo del lunes.", dinner: "Fajitas de pollo con pimientos, cebolla y guacamole. Merienda: puñado de frutos secos." },
  jueves: { breakfast: "Revuelto de 4 huevos con jamón y dos tostadas integrales.", lunch: "Repetir almuerzo del martes.", dinner: "Lasaña de carne. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Avena (80g) con leche y un cazo de proteína en polvo.", lunch: "Arroz basmati (150g) con magro de cerdo.", dinner: "Cena libre. Merienda: yogur griego." },
  sábado: { breakfast: "Tortitas de avena con plátano y sirope.", lunch: "Comida trampa.", dinner: "Salmón a la plancha (200g) con puré de patata. Post-entreno: Batido de proteína." },
  domingo: { breakfast: "Revuelto de 4 huevos con jamón y tostadas.", lunch: "Asado familiar.", dinner: "Lo que sobró del almuerzo." },
};

const muscleGainWeeklyDiet_withWhey_3: WeeklyDiet = {
  id: 'mg-w-3',
  lunes: { breakfast: "Pan integral (2 rebanadas) con revuelto de 4 claras y 1 yema.", lunch: "Solomillo de cerdo (200g) con cuscús (120g).", dinner: "Pescado azul (200g) al horno con boniato. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Tazón de yogur griego (250g) con avena (50g) y miel.", lunch: "Pechuga de pavo (200g) con arroz integral (120g).", dinner: "Lentejas con verduras y taquitos de pavo. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Panqueques de avena y plátano (2 unidades).", lunch: "Repetir almuerzo Lunes.", dinner: "Ternera guisada (200g) con patatas. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Tazón de yogur griego (250g) con avena (50g) y miel.", lunch: "Repetir almuerzo Martes.", dinner: "Pasta (120g) con salmón y salsa de eneldo. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Pan integral (2 rebanadas) con revuelto de 4 claras y 1 yema.", lunch: "Solomillo de cerdo (200g) con cuscús (120g).", dinner: "Cena libre. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Panqueques de avena y plátano (2 unidades).", lunch: "Comida trampa/libre.", dinner: "Pescado azul (200g) al horno con boniato." },
  domingo: { breakfast: "Tazón de yogur griego (250g) con avena (50g) y miel.", lunch: "Comida familiar (paella, etc).", dinner: "Lentejas con verduras y taquitos de pavo." },
};


const fatLossWeeklyDiet_withWhey: WeeklyDiet = {
  id: 'fl-w-1',
  lunes: { breakfast: "Yogur griego con fresas.", lunch: "Ensalada grande con pechuga de pollo (120g).", dinner: "Sopa de verduras. Post-entreno o merienda: Batido de proteína." },
  martes: { breakfast: "Revoltillo de 2 claras y 1 huevo.", lunch: "Filete de merluza con espárragos.", dinner: "Ensalada de atún en agua. Post-entreno o merienda: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con fresas.", lunch: "Lentejas con verduras (100g).", dinner: "Wok de verduras con gambas. Post-entreno o merienda: Batido de proteína." },
  jueves: { breakfast: "Revoltillo de 2 claras y 1 huevo.", lunch: "Ensalada grande con pollo (120g).", dinner: "Crema de calabacín. Post-entreno o merienda: Batido de proteína." },
  viernes: { breakfast: "Yogur griego con fresas.", lunch: "Salmón (120g) con brócoli.", dinner: "Ensalada con huevo duro. Post-entreno o merienda: Batido de proteína." },
  sábado: { breakfast: "Revoltillo de 2 claras y 1 huevo.", lunch: "Comida libre controlada.", dinner: "Parrillada de verduras. Post-entreno o merienda: Batido de proteína." },
  domingo: { breakfast: "Yogur griego con fresas.", lunch: "Pollo a la plancha con ensalada.", dinner: "Sopa de verduras." },
};

const fatLossWeeklyDiet_withWhey_2: WeeklyDiet = {
  id: 'fl-w-2',
  lunes: { breakfast: "Batido de proteína con agua y una pieza de fruta.", lunch: "Pechuga de pavo (150g) a la plancha con puré de calabacín.", dinner: "Ensalada de canónigos, tomate cherry y queso fresco." },
  martes: { breakfast: "Dos tortitas de avena y claras.", lunch: "Salmón al papillote con verduras.", dinner: "Revuelto de claras con champiñones y espinacas." },
  miércoles: { breakfast: "Yogur griego natural sin azúcar.", lunch: "Pollo al curry (con leche de coco light) y brócoli.", dinner: "Caldo de verduras y un filete de merluza. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Batido de proteína con agua y una pieza de fruta.", lunch: "Wok de verduras con tofu.", dinner: "Crema de espárragos y un huevo cocido." },
  viernes: { breakfast: "Dos tortitas de avena y claras.", lunch: "Ensalada de lentejas con atún.", dinner: "Pescado blanco al horno con limón. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego natural sin azúcar.", lunch: "Comida social controlada.", dinner: "Cena ligera, como una brocheta de pavo y pimiento." },
  domingo: { breakfast: "Batido de proteína con agua y una pieza de fruta.", lunch: "Comida familiar, eligiendo la opción más saludable.", dinner: "Consomé o caldo." },
};

const fatLossWeeklyDiet_withWhey_3: WeeklyDiet = {
  id: 'fl-w-3',
  lunes: { breakfast: "Tortilla de 3 claras y espinacas.", lunch: "Ensalada completa con 100g de pollo a la plancha.", dinner: "Pescado blanco (150g) al horno con judías verdes. Merienda: Batido de proteína." },
  martes: { breakfast: "Yogur natural 0% con frutos rojos.", lunch: "Lentejas vegetales (plato pequeño).", dinner: "Revuelto de tofu (150g) con champiñones. Merienda: Batido de proteína." },
  miércoles: { breakfast: "Tortilla de 3 claras y espinacas.", lunch: "Crema de verduras y filete de pavo (120g).", dinner: "Salmón a la plancha (120g) con ensalada. Merienda: Batido de proteína." },
  jueves: { breakfast: "Yogur natural 0% con frutos rojos.", lunch: "Wok de pollo y verduras con muy poco aceite.", dinner: "Ensalada de garbanzos (80g) con pimiento y atún al natural. Merienda: Batido de proteína." },
  viernes: { breakfast: "Tortilla de 3 claras y espinacas.", lunch: "Ensalada completa con 100g de gambas cocidas.", dinner: "Hamburguesa de pavo casera sin pan. Merienda: Batido de proteína." },
  sábado: { breakfast: "Yogur natural 0% con frutos rojos.", lunch: "Comida libre controlada.", dinner: "Brochetas de pollo y pimiento." },
  domingo: { breakfast: "Tortilla de 3 claras y espinacas.", lunch: "Pollo asado sin piel con ensalada.", dinner: "Caldo de verduras con pollo desmenuzado." },
};


const maintenanceWeeklyDiet_withWhey: WeeklyDiet = {
  id: 'm-w-1',
  lunes: { breakfast: "Avena (40g) con leche y fruta.", lunch: "Garbanzos (120g) con espinacas y huevo.", dinner: "Pavo (150g) con batata. Merienda: Batido de proteína." },
  martes: { breakfast: "Tostada integral con aguacate y 1 huevo.", lunch: "Arroz (70g) con pollo.", dinner: "Salmón con patatas. Merienda: Batido de proteína." },
  miércoles: { breakfast: "Yogur griego con granola.", lunch: "Quinoa con verduras.", dinner: "Ternera (120g) con puré de calabaza. Merienda: Batido de proteína." },
  jueves: { breakfast: "Avena (40g) con leche y fruta.", lunch: "Pasta integral con pesto.", dinner: "Merluza en salsa verde. Merienda: Batido de proteína." },
  viernes: { breakfast: "Tostada integral con aguacate y 1 huevo.", lunch: "Lentejas con arroz.", dinner: "Pollo asado. Merienda: Batido de proteína." },
  sábado: { breakfast: "Yogur griego con granola.", lunch: "Comida social.", dinner: "Tortilla francesa y ensalada." },
  domingo: { breakfast: "Avena (40g) con leche y fruta.", lunch: "Comida familiar.", dinner: "Ensalada César." },
};

const maintenanceWeeklyDiet_withWhey_2: WeeklyDiet = {
  id: 'm-w-2',
  lunes: { breakfast: "Revuelto de 2 huevos con tostada integral.", lunch: "Ensalada de pasta con pollo, maíz y salsa de yogur.", dinner: "Crema de verduras y filete de pavo a la plancha. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Yogur griego con avena (30g) y arándanos.", lunch: "Lentejas con arroz y verduras.", dinner: "Wok de ternera con brócoli y salsa de soja." },
  miércoles: { breakfast: "Tostada con aguacate y pavo.", lunch: "Pescado al horno con patata panadera.", dinner: "Ensalada césar con pollo a la plancha. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Revuelto de 2 huevos con tostada integral.", lunch: "Guiso de garbanzos con espinacas.", dinner: "Hamburguesa de pollo con ensalada." },
  viernes: { breakfast: "Yogur griego con avena (30g) y arándanos.", lunch: "Pasta con salsa de tomate casera y carne picada.", dinner: "Noche de pizza casera. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Tostada con aguacate y pavo.", lunch: "Comida social.", dinner: "Cena ligera: revuelto de champiñones y gambas." },
  domingo: { breakfast: "Revuelto de 2 huevos con tostada integral.", lunch: "Comida familiar.", dinner: "Sopa de pollo y fideos." },
};

const maintenanceWeeklyDiet_withWhey_3: WeeklyDiet = {
  id: 'm-w-3',
  lunes: { breakfast: "Avena (50g) cocida con leche y canela.", lunch: "Pechuga de pollo (150g) a la plancha con arroz integral y ensalada.", dinner: "Salmón (150g) al horno con espárragos trigueros. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Tostadas integrales con tomate y jamón.", lunch: "Lentejas guisadas con verduras.", dinner: "Tortilla de 3 huevos con atún y pimientos." },
  miércoles: { breakfast: "Yogur griego con un puñado de almendras y miel.", lunch: "Solomillo de cerdo (150g) a la plancha con puré de manzana.", dinner: "Wok de verduras con gambas y fideos de arroz. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Avena (50g) cocida con leche y canela.", lunch: "Quinoa con pollo desmenuzado, aguacate y tomate.", dinner: "Merluza en salsa verde con guisantes." },
  viernes: { breakfast: "Tostadas integrales con tomate y jamón.", lunch: "Ternera guisada con patatas.", dinner: "Cena libre. Post-entreno: Batido de proteína." },
  sábado: { breakfast: "Yogur griego con un puñado de almendras y miel.", lunch: "Comida social (pizza, hamburguesa, etc.).", dinner: "Ensalada de pasta fría con atún, maíz y aceitunas." },
  domingo: { breakfast: "Avena (50g) cocida con leche y canela.", lunch: "Paella o comida familiar.", dinner: "Crema de calabacín y un yogur." },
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
          'Día 4': { name: 'Circuito Full Body', exercises: [ { name: 'Realizar 3-4 rondas de:', sets: 'Flexiones, Zancadas, Remo, Press Hombro, Plancha' } ] },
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

import { UserProfile, Notification, WeeklyDiet, SampleDiets, Exercise, SampleWorkoutPlans, ProgressMetric } from '@/types';
import { sub } from 'date-fns';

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
    completedWorkouts: [],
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
    completedWorkouts: [],
  },
];

export const progressData: { [key: string]: ProgressMetric[] } = {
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
  { id: 'ex1', name: 'Press de Banca', group: 'Pecho', description: 'Ejercicio fundamental para el desarrollo del pectoral.', imageUrl: 'https://picsum.photos/seed/ex1/200/200' },
  { id: 'ex2', name: 'Flexiones', group: 'Pecho', description: 'Ejercicio de peso corporal para pecho, hombros y tríceps.', imageUrl: 'https://picsum.photos/seed/ex2/200/200' },
  { id: 'ex3', name: 'Aperturas con Mancuernas', group: 'Pecho', description: 'Aísla y estira los músculos del pecho.', imageUrl: 'https://picsum.photos/seed/ex3/200/200' },
  { id: 'ex4', name: 'Dominadas', group: 'Espalda', description: 'Excelente para la amplitud de la espalda y la fuerza de agarre.', imageUrl: 'https://picsum.photos/seed/ex4/200/200' },
  { id: 'ex5', name: 'Remo con Barra', group: 'Espalda', description: 'Construye densidad y grosor en la espalda media.', imageUrl: 'https://picsum.photos/seed/ex5/200/200' },
  { id: 'ex6', name: 'Peso Muerto', group: 'Espalda', description: 'Ejercicio de cuerpo completo que fortalece toda la cadena posterior.', imageUrl: 'https://picsum.photos/seed/ex6/200/200' },
  { id: 'ex7', name: 'Sentadillas', group: 'Piernas', description: 'El rey de los ejercicios de piernas para fuerza y masa.', imageUrl: 'https://picsum.photos/seed/ex7/200/200' },
  { id: 'ex8', name: 'Zancadas', group: 'Piernas', description: 'Trabaja cuádriceps, glúteos e isquiotibiales de forma unilateral.', imageUrl: 'https://picsum.photos/seed/ex8/200/200' },
  { id: 'ex9', name: 'Prensa de Piernas', group: 'Piernas', description: 'Alternativa a la sentadilla para enfocar en los cuádriceps.', imageUrl: 'https://picsum.photos/seed/ex9/200/200' },
  { id: 'ex10', name: 'Press Militar', group: 'Hombros y Brazos', description: 'Desarrolla la fuerza y el tamaño de los hombros.', imageUrl: 'https://picsum.photos/seed/ex10/200/200' },
  { id: 'ex11', name: 'Curl de Bíceps', group: 'Hombros y Brazos', description: 'Aísla y construye el pico de los bíceps.', imageUrl: 'https://picsum.photos/seed/ex11/200/200' },
  { id: 'ex12', name: 'Fondos de Tríceps', group: 'Hombros y Brazos', description: 'Ejercicio efectivo para construir tríceps masivos.', imageUrl: 'https://picsum.photos/seed/ex12/200/200' },
];

// --- DIETAS AMPLIADAS ---

const muscleGainWeeklyDiet_1: WeeklyDiet = {
  id: 'mg-w-1',
  lunes: { breakfast: "Avena (100g) con leche, proteína en polvo y plátano.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Carne de res (200g) con patata asada (300g)." },
  martes: { breakfast: "Tortilla de 4 huevos con 2 rebanadas de pan integral.", lunch: "Salmón (200g) con quinoa (100g) y espárragos.", dinner: "Lentejas (plato grande) con arroz y chorizo." },
  miércoles: { breakfast: "Yogur griego (250g) con granola, nueces y miel.", lunch: "Pechuga de pavo (200g) con pasta (150g) y tomate.", dinner: "Filete de ternera (200g) con batata al horno." },
  jueves: { breakfast: "Avena (100g) con leche, proteína y plátano.", lunch: "Salmón (200g) con quinoa (100g) y aguacate.", dinner: "Dos hamburguesas caseras de ternera con queso." },
  viernes: { breakfast: "Tortilla de 4 huevos con pan integral y jamón.", lunch: "Atún (2 latas) con pasta y maíz.", dinner: "Pizza casera con base de pollo y extra queso." },
  sábado: { breakfast: "Yogur griego con granola, nueces y miel.", lunch: "Comida libre.", dinner: "Pollo asado entero con patatas fritas." },
  domingo: { breakfast: "Avena (100g) con leche, proteína y plátano.", lunch: "Comida familiar (pasta, lasaña...)", dinner: "Ensalada completa con pavo, queso y frutos secos. Post-entreno: Batido de proteína." },
};

const muscleGainWeeklyDiet_2: WeeklyDiet = {
  id: 'mg-w-2',
  lunes: { breakfast: "Pan integral (2 rebanadas) con revuelto de 4 claras y 1 yema.", lunch: "Solomillo de cerdo (200g) con cuscús (120g).", dinner: "Pescado azul (200g) al horno con boniato. Post-entreno: Batido de proteína." },
  martes: { breakfast: "Crepes de avena (80g) y claras, con sirope de arce y frutas.", lunch: "Pasta (150g) con carne picada de ternera (180g) y salsa de tomate.", dinner: "Muslos de pollo (250g) al horno con patatas." },
  miércoles: { breakfast: "Arroz con leche y canela, con un cazo de proteína.", lunch: "Garbanzos guisados con chorizo y espinacas.", dinner: "Burritos de ternera con arroz, frijoles y queso." },
  jueves: { breakfast: "Tostadas francesas con pan brioche, huevos y leche.", lunch: "Lasaña de carne.", dinner: "Salmón (200g) con arroz y salsa de aguacate." },
  viernes: { breakfast: "Batido con leche, 100g de avena, plátano y proteína.", lunch: "Pechugas de pollo villaroy (empanadas con bechamel).", dinner: "Cena libre." },
  sábado: { breakfast: "Tortitas americanas con bacon y sirope.", lunch: "Comida trampa (hamburguesa, pizza...).", dinner: "Pollo al curry con arroz basmati." },
  domingo: { breakfast: "Huevos benedictinos sobre muffins ingleses.", lunch: "Comida familiar (ej. paella).", dinner: "Sándwich club con pollo, bacon, huevo, y mayonesa." },
};

const muscleGainWeeklyDiet_3: WeeklyDiet = {
  id: 'mg-w-3',
  lunes: { breakfast: "Gofres de avena y proteína con chocolate negro y frutas del bosque.", lunch: "Filete de cadera de ternera (200g) a la plancha con chimichurri y yuca frita.", dinner: "Sepia a la plancha con patata cocida y alioli." },
  martes: { breakfast: "Porridge de avena 'overnight' con semillas de chía, proteína y mantequilla de cacahuete.", lunch: "Costillas de cerdo a la barbacoa con mazorca de maíz.", dinner: "Fideos chinos con gambas, verduras y salsa de soja." },
  miércoles: { breakfast: "Bocadillo de pan rústico con lomo de cerdo a la plancha, pimientos y queso.", lunch: "Cachopo de ternera con patatas fritas.", dinner: "Judiones con chorizo y morcilla." },
  jueves: { breakfast: "Smoothie bowl con açaí, granola casera, coco rallado y fruta fresca.", lunch: "Bacalao a la vizcaína.", dinner: "Entraña a la parrilla con puré de patata." },
  viernes: { breakfast: "Tostada de pan de masa madre con sobrasada y miel.", lunch: "Rabo de toro estofado al vino tinto.", dinner: "Noche de tapas: tortilla de patatas, croquetas, calamares..." },
  sábado: { breakfast: "Brunch: Huevos rotos con jamón y patatas.", lunch: "Barbacoa con amigos.", dinner: "Curry rojo tailandés con pollo y arroz." },
  domingo: { breakfast: "Bizcocho casero de avena y plátano.", lunch: "Cocido completo (sopa, garbanzos, carnes).", dinner: "Wraps de pollo y aguacate." },
};

const fatLossWeeklyDiet_1: WeeklyDiet = {
  id: 'fl-w-1',
  lunes: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Pechuga de pollo (150g) a la plancha con ensalada verde grande.", dinner: "Crema de calabacín y un filete de merluza al vapor." },
  martes: { breakfast: "Yogur natural 0% con un puñado de fresas y arándanos.", lunch: "Salmón (150g) al horno con espárragos y limón.", dinner: "Revuelto de tofu o claras con champiñones y gambas." },
  miércoles: { breakfast: "Rebanada de pan integral con aguacate y tomate.", lunch: "Lentejas vegetales (plato pequeño) sin grasas añadidas.", dinner: "Pavo a la plancha con pimientos asados. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Ensalada de garbanzos con atún al natural, pimiento y cebolla.", dinner: "Caldo depurativo y un huevo cocido." },
  viernes: { breakfast: "Yogur natural 0% con un puñado de fresas.", lunch: "Merluza a la plancha con brócoli al vapor.", dinner: "Wok de verduras con tiras de pollo." },
  sábado: { breakfast: "Rebanada de pan integral con aguacate y pavo.", lunch: "Comida social (elegir la opción más saludable, ej: pescado a la plancha).", dinner: "Brocheta de pavo y verduras a la plancha." },
  domingo: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Pollo asado (muslo, sin piel) con ensalada.", dinner: "Crema de calabacín y un yogur." },
};

const fatLossWeeklyDiet_2: WeeklyDiet = {
  id: 'fl-w-2',
  lunes: { breakfast: "Café solo. Ayuno intermitente hasta el almuerzo.", lunch: "Ensalada grande con 150g de pechuga de pavo, hojas verdes, tomate, pepino y vinagreta ligera.", dinner: "Pescado blanco (200g) al horno con judías verdes." },
  martes: { breakfast: "Yogur griego 0% (150g) con 5 nueces.", lunch: "Filete de ternera magra (150g) a la plancha con pimientos de padrón.", dinner: "Sopa de miso con tofu y algas. Post-entreno: Batido de proteína." },
  miércoles: { breakfast: "Té verde. Ayuno intermitente.", lunch: "Bowl de quinoa (60g en seco) con verduras asadas (brócoli, calabacín) y 100g de pollo.", dinner: "Revuelto de 3 claras con gambas y ajetes." },
  jueves: { breakfast: "Rebanada de pan de centeno con 1/2 aguacate.", lunch: "Pulpo a la gallega (150g) con cachelos (patata cocida pequeña).", dinner: "Crema de champiñones y un yogur 0%." },
  viernes: { breakfast: "Café con leche desnatada.", lunch: "Wok de fideos de konjac con verduras y 150g de sepia.", dinner: "Cena social: Sashimi o tartar de atún." },
  sábado: { breakfast: "Tortilla de 1 huevo y 2 claras con espinacas.", lunch: "Brochetas de pollo y verduras a la parrilla.", dinner: "Carpaccio de ternera con rúcula y lascas de parmesano." },
  domingo: { breakfast: "Té matcha. Ayuno intermitente.", lunch: "Parrillada de verduras con un filete de atún (150g).", dinner: "Consomé de pollo y 100g de pavo a la plancha." },
};

const fatLossWeeklyDiet_3: WeeklyDiet = {
  id: 'fl-w-3',
  lunes: { breakfast: "Kéfir con frutos rojos y linaza.", lunch: "Ensalada de quinoa con aguacate, tomate y pollo desmechado (120g).", dinner: "Calabacines rellenos de carne molida de pavo." },
  martes: { breakfast: "Tostada integral con hummus y rodajas de pepino.", lunch: "Crema de espinacas. Segundo: Tofu a la plancha con vegetales salteados.", dinner: "Revuelto de dos huevos con espárragos y champiñones." },
  miércoles: { breakfast: "Yogur natural con un puñado de almendras.", lunch: "Fríjoles blancos guisados con verduras, sin embutidos.", dinner: "Filete de tilapia al horno con limón, acompañado de brócoli." },
  jueves: { breakfast: "Batido de papaya con agua y semillas de chía.", lunch: "Pollo al curry (con leche de coco light) y espinacas.", dinner: "Sopa de tomate y un huevo cocido. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Avena (40g) preparada con agua, canela y manzana.", lunch: "Lentejas rojas en ensalada con pimiento, cebolla y atún.", dinner: "Pinchos morunos de pavo con ensalada de pepino." },
  sábado: { breakfast: "Huevo cocido y una pieza de fruta.", lunch: "Comida libre controlada (ej: 2 porciones de pizza y ensalada).", dinner: "Gazpacho y una lata de berberechos al natural." },
  domingo: { breakfast: "Pan wasa con queso fresco batido y pavo.", lunch: "Conejo al ajillo con champiñones.", dinner: "Ensalada de cogollos con anchoas y pimiento rojo." },
};

const maintenanceWeeklyDiet_1: WeeklyDiet = {
  id: 'm-w-1',
  lunes: { breakfast: "Dos rebanadas de pan integral con pavo y tomate.", lunch: "Arroz integral con pollo a la plancha y verduras salteadas.", dinner: "Pescado blanco al horno con patata panadera." },
  martes: { breakfast: "Avena (60g) con leche semidesnatada y una pieza de fruta.", lunch: "Lentejas estofadas con verduras (ración normal).", dinner: "Ensalada César con pollo a la plancha y salsa ligera." },
  miércoles: { breakfast: "Tortilla de 2 huevos con una rebanada de pan integral.", lunch: "Pasta integral con pesto, tomates cherry y parmesano.", dinner: "Crema de verduras y un filete de pavo a la plancha. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Yogur natural con muesli sin azúcar y fruta.", lunch: "Guiso de garbanzos con espinacas y huevo duro.", dinner: "Salmón a la plancha con quinoa y espárragos." },
  viernes: { breakfast: "Pan integral con aguacate y tomate.", lunch: "Paella de marisco (porción moderada).", dinner: "Cena libre/social." },
  sábado: { breakfast: "Avena con leche y fruta.", lunch: "Comida social.", dinner: "Hamburguesa casera con pan integral y ensalada." },
  domingo: { breakfast: "Tortilla de 2 huevos con pavo.", lunch: "Comida familiar (lasaña, canelones...).", dinner: "Sopa de pollo y una pieza de fruta." },
};

const maintenanceWeeklyDiet_2: WeeklyDiet = {
  id: 'm-w-2',
  lunes: { breakfast: "Tostada integral con aceite de oliva y jamón serrano.", lunch: "Potaje de garbanzos con arroz y verduras.", dinner: "Dorada a la sal con ensalada mixta." },
  martes: { breakfast: "Bowl de yogur con granola y kiwi.", lunch: "Pollo asado con patatas y pimientos.", dinner: "Brócoli salteado con jamón y un huevo a la plancha." },
  miércoles: { breakfast: "Dos huevos revueltos con champiñones.", lunch: "Spaghetti a la boloñesa (carne magra).", dinner: "Merluza en salsa verde con almejas. Post-entreno: Batido de proteína." },
  jueves: { breakfast: "Porridge de avena con canela y manzana.", lunch: "Escalope de ternera con puré de patata.", dinner: "Crema de calabaza y zanahoria." },
  viernes: { breakfast: "Sándwich de pan integral con atún, lechuga y tomate.", lunch: "Marmitako de atún.", dinner: "Pizza casera de base fina." },
  sábado: { breakfast: "Café con leche y una tostada con mermelada.", lunch: "Comida social (barbacoa, restaurante...).", dinner: "Restos del almuerzo o algo ligero." },
  domingo: { breakfast: "Chocolate con churros (ocasional).", lunch: "Arroz al horno o similar (comida familiar).", dinner: "Ensalada de pasta con pollo, maíz y piña." },
};

const maintenanceWeeklyDiet_3: WeeklyDiet = {
  id: 'm-w-3',
  lunes: { breakfast: "Batido de frutas con yogur y avena.", lunch: "Alubias rojas con sus sacramentos (versión ligera).", dinner: "Emperador a la plancha con ajo y perejil." },
  martes: { breakfast: "Tostada con aguacate y huevo poché.", lunch: "Macarrones con chorizo y tomate.", dinner: "Wok de verduras con pollo y salsa teriyaki." },
  miércoles: { breakfast: "Yogur de kéfir con un puñado de nueces.", lunch: "Filetes rusos con tomate frito casero.", dinner: "Sopa juliana y un filete de pavo." },
  jueves: { breakfast: "Pan de pueblo con tomate rallado y aceite.", lunch: "Lentejas a la jardinera (solo verduras).", dinner: "Salmón ahumado con alcaparras y pan integral. Post-entreno: Batido de proteína." },
  viernes: { breakfast: "Crepes con jamón y queso.", lunch: "Fideuá.", dinner: "Cena de picoteo: hummus, guacamole, crudités..." },
  sábado: { breakfast: "Croissant a la plancha con mantequilla y mermelada.", lunch: "Salida a comer fuera.", dinner: "Bocadillo de calamares." },
  domingo: { breakfast: "Zumo de naranja natural y pincho de tortilla.", lunch: "Paella.", dinner: "Ensalada campera (patata, atún, huevo, pimientos)." },
};

// --- Dietas sin suplemento (copias de las anteriores, pero sin la mención al batido)
const muscleGainWeeklyDiet_noWhey_1: WeeklyDiet = { ...muscleGainWeeklyDiet_1, id: 'mg-nw-1', domingo: { ...muscleGainWeeklyDiet_1.domingo, dinner: "Ensalada completa con pavo, queso y frutos secos." }};
const muscleGainWeeklyDiet_noWhey_2: WeeklyDiet = { ...muscleGainWeeklyDiet_2, id: 'mg-nw-2', lunes: { ...muscleGainWeeklyDiet_2.lunes, dinner: "Pescado azul (200g) al horno con boniato." }};
const muscleGainWeeklyDiet_noWhey_3: WeeklyDiet = { ...muscleGainWeeklyDiet_3, id: 'mg-nw-3' }; // No tiene batido

const fatLossWeeklyDiet_noWhey_1: WeeklyDiet = { ...fatLossWeeklyDiet_1, id: 'fl-nw-1', miércoles: { ...fatLossWeeklyDiet_1.miércoles, dinner: "Pavo a la plancha con pimientos asados." }};
const fatLossWeeklyDiet_noWhey_2: WeeklyDiet = { ...fatLossWeeklyDiet_2, id: 'fl-nw-2', martes: { ...fatLossWeeklyDiet_2.martes, dinner: "Sopa de miso con tofu y algas." }};
const fatLossWeeklyDiet_noWhey_3: WeeklyDiet = { ...fatLossWeeklyDiet_3, id: 'fl-nw-3', jueves: { ...fatLossWeeklyDiet_3.jueves, dinner: "Sopa de tomate y un huevo cocido." }};

const maintenanceWeeklyDiet_noWhey_1: WeeklyDiet = { ...maintenanceWeeklyDiet_1, id: 'm-nw-1', miércoles: { ...maintenanceWeeklyDiet_1.miércoles, dinner: "Crema de verduras y un filete de pavo a la plancha." }};
const maintenanceWeeklyDiet_noWhey_2: WeeklyDiet = { ...maintenanceWeeklyDiet_2, id: 'm-nw-2', miércoles: { ...maintenanceWeeklyDiet_2.miércoles, dinner: "Merluza en salsa verde con almejas." }};
const maintenanceWeeklyDiet_noWhey_3: WeeklyDiet = { ...maintenanceWeeklyDiet_3, id: 'm-nw-3', jueves: { ...maintenanceWeeklyDiet_3.jueves, dinner: "Salmón ahumado con alcaparras y pan integral." }};


export const sampleWeeklyDiets: SampleDiets = {
  'muscle-gain': {
    withWhey: [muscleGainWeeklyDiet_1, muscleGainWeeklyDiet_2, muscleGainWeeklyDiet_3],
    withoutWhey: [muscleGainWeeklyDiet_noWhey_1, muscleGainWeeklyDiet_noWhey_2, muscleGainWeeklyDiet_noWhey_3],
  },
  'fat-loss': {
    withWhey: [fatLossWeeklyDiet_1, fatLossWeeklyDiet_2, fatLossWeeklyDiet_3],
    withoutWhey: [fatLossWeeklyDiet_noWhey_1, fatLossWeeklyDiet_noWhey_2, fatLossWeeklyDiet_noWhey_3],
  },
  'maintenance': {
    withWhey: [maintenanceWeeklyDiet_1, maintenanceWeeklyDiet_2, maintenanceWeeklyDiet_3],
    withoutWhey: [maintenanceWeeklyDiet_noWhey_1, maintenanceWeeklyDiet_noWhey_2, maintenanceWeeklyDiet_noWhey_3],
  },
};

// --- RUTINAS SIMPLIFICADAS Y MEJORADAS ---

export const sampleWorkoutPlans: SampleWorkoutPlans = {
  'muscle-gain': {
    '4': [
      {
        id: 'mg-h-4-1',
        name: 'Torso-Pierna Dividida (Volumen)',
        week: {
          'Día 1': { name: 'Torso - Énfasis Empuje', exercises: [ { name: 'Press de Banca', sets: '4x6-8' }, { name: 'Press inclinado con mancuernas', sets: '3x10-12' }, { name: 'Press Militar', sets: '3x8-10' }, { name: 'Elevaciones Laterales', sets: '3x12-15' }, { name: 'Fondos en paralelas (o máquina)', sets: '3xAl fallo' } ] },
          'Día 2': { name: 'Pierna - Énfasis Cuádriceps', exercises: [ { name: 'Sentadillas', sets: '4x6-8' }, { name: 'Prensa de Piernas', sets: '3x10-12' }, { name: 'Zancadas', sets: '3x12 por pierna' }, { name: 'Extensiones de Cuádriceps', sets: '3x15' }, { name: 'Elevación de Gemelos de pie', sets: '4x15' } ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Torso - Énfasis Tirón', exercises: [ { name: 'Dominadas (o Jalón al pecho)', sets: '4xAl fallo' }, { name: 'Remo con Barra', sets: '4x8-10' }, { name: 'Remo con mancuerna', sets: '3x10-12' }, { name: 'Curl de Bíceps con barra', sets: '3x10-12' }, { name: 'Face Pulls', sets: '3x15-20' } ] },
          'Día 5': { name: 'Pierna - Énfasis Femoral', exercises: [ { name: 'Peso Muerto Rumano', sets: '4x10-12' }, { name: 'Hip Thrust', sets: '4x10-12' }, { name: 'Curl Femoral acostado', sets: '3x12-15' }, { name: 'Prensa (pies altos)', sets: '3x15' }, { name: 'Elevación de Gemelos sentado', sets: '4x20' } ] },
        }
      },
      {
        id: 'mg-h-4-2',
        name: 'Superior/Inferior (Fuerza/Hipertrofia)',
        week: {
          'Día 1': { name: 'Superior (Fuerza)', exercises: [ { name: 'Press de Banca', sets: '5x5' }, { name: 'Remo con Barra', sets: '5x5' }, { name: 'Press Militar', sets: '3x6-8' }, { name: 'Dominadas con lastre', sets: '3x6-8' }, { name: 'Curl de Bíceps pesado', sets: '3x8' } ] },
          'Día 2': { name: 'Inferior (Fuerza)', exercises: [ { name: 'Sentadillas', sets: '5x5' }, { name: 'Peso Muerto', sets: '1x5' }, { name: 'Prensa', sets: '3x8' }, { name: 'Curl Femoral', sets: '3x8' }, { name: 'Elevación de Gemelos', sets: '3x10' } ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Superior (Hipertrofia)', exercises: [ { name: 'Press inclinado con mancuernas', sets: '4x12' }, { name: 'Jalón al pecho', sets: '4x12' }, { name: 'Elevaciones Laterales', sets: '4x15' }, { name: 'Remo en polea baja', sets: '3x15' }, { name: 'Extensiones de Tríceps en polea', sets: '3x15' } ] },
          'Día 5': { name: 'Inferior (Hipertrofia)', exercises: [ { name: 'Sentadilla Hack', sets: '4x12' }, { name: 'Peso Muerto Rumano con mancuernas', sets: '4x15' }, { name: 'Zancadas búlgaras', sets: '3x15 por pierna' }, { name: 'Extensiones de Cuádriceps', sets: '3x20' }, { name: 'Hiperextensiones (foco glúteo)', sets: '3x20' } ] },
        }
      }
    ],
    '5': [
      {
        id: 'mg-h-5-1',
        name: 'Push/Pull/Legs Clásica (Volumen)',
        week: {
          'Día 1': { name: 'Push (Pecho, Hombro, Tríceps)', exercises: [ { name: 'Press de Banca', sets: '4x8-10' }, { name: 'Press Inclinado con Mancuernas', sets: '3x10-12' }, { name: 'Press Militar', sets: '3x10' }, { name: 'Elevaciones Laterales', sets: '4x15' }, { name: 'Fondos de Tríceps', sets: '3x12' } ] },
          'Día 2': { name: 'Pull (Espalda, Bíceps)', exercises: [ { name: 'Dominadas', sets: '4xAl Fallo' }, { name: 'Remo con Barra', sets: '4x8-10' }, { name: 'Remo en Polea Baja', sets: '3x12' }, { name: 'Curl de Bíceps', sets: '3x12' }, { name: 'Curl Martillo', sets: '3x15' } ] },
          'Día 3': { name: 'Legs (Pierna Completa)', exercises: [ { name: 'Sentadillas', sets: '4x8-10' }, { name: 'Prensa', sets: '3x12' }, { name: 'Peso Muerto Rumano', sets: '3x12' }, { name: 'Extensiones de Cuádriceps', sets: '3x15' }, { name: 'Elevación de Gemelos', sets: '4x15' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Torso (Fuerza)', exercises: [ { name: 'Press de Banca', sets: '5x5' }, { name: 'Remo Pendlay', sets: '5x5' }, { name: 'Press Militar de pie', sets: '3x8' }, { name: 'Dominadas con lastre', sets: '3x8' } ] },
        }
      },
      {
        id: 'mg-h-5-2',
        name: 'PPL + Superior/Inferior Híbrida',
        week: {
          'Día 1': { name: 'Push (Fuerza)', exercises: [ { name: 'Press de Banca', sets: '5x5' }, { name: 'Press Militar', sets: '4x8' }, { name: 'Press inclinado', sets: '3x10' }, { name: 'Fondos con lastre', sets: '3x10' }, { name: 'Elevaciones laterales', sets: '3x15' } ] },
          'Día 2': { name: 'Pull (Fuerza)', exercises: [ { name: 'Peso Muerto', sets: '5x5' }, { name: 'Dominadas con lastre', sets: '4x8' }, { name: 'Remo con barra', sets: '3x10' }, { name: 'Curl de Bíceps pesado', sets: '3x10' }, { name: 'Face Pulls', sets: '3x15' } ] },
          'Día 3': { name: 'Legs (Fuerza)', exercises: [ { name: 'Sentadillas', sets: '5x5' }, { name: 'Prensa', sets: '4x10' }, { name: 'Curl Femoral', sets: '3x10' }, { name: 'Elevación de Gemelos', sets: '4x12' }, { name: 'Abdominales con peso', sets: '3x12' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Full Body (Hipertrofia)', exercises: [ { name: 'Press inclinado con mancuernas', sets: '4x12-15' }, { name: 'Jalón al pecho', sets: '4x12-15' }, { name: 'Sentadilla Goblet', sets: '4x15' }, { name: 'Elevaciones laterales', sets: '4x15-20' }, { name: 'Curl de Bíceps en polea', sets: '3x15' }, { name: 'Extensiones de Tríceps en polea', sets: '3x15' } ] },
        }
      }
    ]
  },
  'fat-loss': {
    '4': [
       {
        id: 'fl-m-4-1',
        name: 'Full Body y Cardio (Énfasis Glúteo)',
        week: {
          'Día 1': { name: 'Full Body A (Énfasis Glúteo)', exercises: [ { name: 'Hip Thrust', sets: '4x12-15' }, { name: 'Sentadilla Goblet', sets: '3x12' }, { name: 'Remo con mancuerna', sets: '3x15' }, { name: 'Flexiones (o de rodillas)', sets: '3xAl fallo' } ] },
          'Día 2': { name: 'Cardio y Core', exercises: [ { name: '30-40 min cardio moderado (elíptica, bici...)' , sets: '' }, { name: 'Plancha', sets: '3x60s' }, { name: 'Elevación de piernas', sets: '3x20' } ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Full Body B (Énfasis Pierna)', exercises: [ { name: 'Peso Muerto Rumano con mancuernas', sets: '4x15' }, { name: 'Zancadas', sets: '3x12 por pierna' }, { name: 'Press de Hombro con mancuernas', sets: '3x15' }, { name: 'Jalón al pecho', sets: '3x15' } ] },
          'Día 5': { name: 'Cardio HIIT y Abdominales', exercises: [ { name: '15 min de intervalos (correr, saltar...)' , sets: '' }, { name: 'Crunch abdominal', sets: '3x20' }, { name: 'Plancha lateral', sets: '3x30s por lado' } ] },
        }
      },
      {
        id: 'fl-m-4-2',
        name: 'Superior/Inferior + Cardio',
        week: {
          'Día 1': { name: 'Superior + HIIT', exercises: [ { name: 'Press de banca con mancuernas', sets: '3x12-15' }, { name: 'Remo en polea', sets: '3x12-15' }, { name: 'Press de hombro', sets: '3x12-15' }, { name: 'Curl de bíceps alterno', sets: '3x15' }, { name: '10 min HIIT en cinta' , sets: '' } ] },
          'Día 2': { name: 'Inferior', exercises: [ { name: 'Sentadillas', sets: '4x10-12' }, { name: 'Hip Thrust', sets: '4x12-15' }, { name: 'Prensa de Piernas', sets: '3x15' }, { name: 'Curl Femoral', sets: '3x15' }, { name: 'Abductores en máquina', sets: '3x20' } ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Superior + HIIT', exercises: [ { name: 'Flexiones', sets: '3xAl fallo' }, { name: 'Jalón al pecho', sets: '3x12-15' }, { name: 'Elevaciones laterales', sets: '3x15-20' }, { name: 'Extensiones de tríceps', sets: '3x15' }, { name: '10 min HIIT en elíptica' , sets: '' } ] },
          'Día 5': { name: 'Inferior', exercises: [ { name: 'Peso Muerto Rumano', sets: '4x12-15' }, { name: 'Sentadilla búlgara', sets: '3x12 por pierna' }, { name: 'Patada de glúteo en polea', sets: '3x15 por pierna' }, { name: 'Extensiones de cuádriceps', sets: '3x20' }, { name: 'Plancha', sets: '3xAl fallo' } ] },
        }
      }
    ],
    '5': [
      {
        id: 'fl-m-5-1',
        name: 'Fuerza 3 días + Cardio 2 días',
        week: {
          'Día 1': { name: 'Full Body A (Énfasis Glúteo)', exercises: [ { name: 'Hip Thrust', sets: '4x12' }, { name: 'Sentadilla búlgara', sets: '3x15 por pierna' }, { name: 'Remo en polea', sets: '3x15' }, { name: 'Press de banca con mancuernas', sets: '3x15' } ] },
          'Día 2': { name: 'Cardio HIIT', exercises: [ { name: '20 min de intervalos (burpees, saltos...)' , sets: '' }, { name: 'Plancha', sets: '4x45s' } ] },
          'Día 3': { name: 'Full Body B (Énfasis Pierna)', exercises: [ { name: 'Peso Muerto Rumano', sets: '4x12' }, { name: 'Prensa de Piernas', sets: '3x15' }, { name: 'Jalón al pecho', sets: '3x15' }, { name: 'Press de Hombro', sets: '3x15' } ] },
          'Día 4': { name: 'Cardio LISS (Baja Intensidad)', exercises: [ { name: '45-60 min caminando rápido o elíptica' , sets: '' } ] },
          'Día 5': { name: 'Full Body C (Metabólico y Glúteo)', exercises: [ { name: 'Sentadilla Goblet', sets: '3x20' }, { name: 'Patada de glúteo en polea', sets: '3x20 por pierna' }, { name: 'Flexiones', sets: '3xAl Fallo' }, { name: 'Plancha con remo', sets: '3x12 por brazo' } ] },
        }
      },
      {
        id: 'fl-m-5-2',
        name: 'PPL + Cardio (Enfoque Pérdida de Grasa)',
        week: {
          'Día 1': { name: 'Push + Cardio', exercises: [ { name: 'Press inclinado', sets: '4x12' }, { name: 'Aperturas en polea', sets: '3x15' }, { name: 'Press de hombro Arnold', sets: '3x12' }, { name: 'Extensiones de tríceps', sets: '3x15' }, { name: '20 min cardio moderado' , sets: '' } ] },
          'Día 2': { name: 'Pull + Core', exercises: [ { name: 'Jalón al pecho', sets: '4x12' }, { name: 'Remo con mancuerna', sets: '3x12' }, { name: 'Face Pulls', sets: '3x20' }, { name: 'Curl de bíceps alterno', sets: '3x15' }, { name: 'Elevación de piernas colgado', sets: '3xAl fallo' } ] },
          'Día 3': { name: 'Legs', exercises: [ { name: 'Prensa de Piernas', sets: '4x15' }, { name: 'Sentadilla búlgara', sets: '4x12 por pierna' }, { name: 'Curl Femoral', sets: '4x15' }, { name: 'Elevación de Gemelos', sets: '4x20' } ] },
          'Día 4': { name: 'Descanso / Cardio Ligero', exercises: [ { name: '45 min de caminata inclinada' , sets: '' } ] },
          'Día 5': { name: 'Full Body Metabólico', exercises: [ { name: 'Thrusters con mancuernas', sets: '4x15' }, { name: 'Burpees', sets: '4x10' }, { name: 'Balanceo de Kettlebell', sets: '4x20' }, { name: 'Plancha con remo', sets: '3x10 por brazo' }, { name: 'Mountain climbers', sets: '3x45s' } ] },
        }
      }
    ]
  },
  'maintenance': {
    '3': [
      {
        id: 'm-3-1',
        name: 'Full Body Clásico (3 Días)',
        week: {
          'Día 1': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '3x10-12' }, { name: 'Press de Banca', sets: '3x10-12' }, { name: 'Remo con Barra', sets: '3x10-12' }, { name: 'Elevaciones Laterales', sets: '2x15' }, { name: 'Plancha', sets: '3x45s' } ] },
          'Día 2': { name: 'Descanso', exercises: [] },
          'Día 3': { name: 'Full Body B', exercises: [ { name: 'Peso Muerto', sets: '3x8-10' }, { name: 'Press Militar', sets: '3x10-12' }, { name: 'Dominadas o Jalón al Pecho', sets: '3xAl fallo o 12 reps' }, { name: 'Curl de Bíceps', sets: '2x15' }, { name: 'Zancadas', sets: '2x12 por pierna' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Full Body C', exercises: [ { name: 'Prensa de Piernas', sets: '3x12-15' }, { name: 'Flexiones', sets: '3xAl fallo' }, { name: 'Remo en polea baja', sets: '3x12-15' }, { name: 'Extensiones de Tríceps', sets: '2x15' }, { name: 'Elevación de talones', sets: '3x20' } ] },
        }
      },
      {
        id: 'm-3-2',
        name: 'Full Body Alterno (3 Días)',
        week: {
          'Día 1': { name: 'Full Body (Énfasis Tren Superior)', exercises: [ { name: 'Press inclinado con mancuernas', sets: '3x12' }, { name: 'Jalón al pecho agarre neutro', sets: '3x12' }, { name: 'Press de hombro sentado', sets: '3x12' }, { name: 'Sentadilla Goblet', sets: '3x15' }, { name: 'Curl martillo', sets: '2x15' } ] },
          'Día 2': { name: 'Descanso', exercises: [] },
          'Día 3': { name: 'Full Body (Énfasis Tren Inferior)', exercises: [ { name: 'Hip Thrust', sets: '4x12' }, { name: 'Prensa de piernas', sets: '4x15' }, { name: 'Peso muerto rumano con mancuernas', sets: '3x15' }, { name: 'Flexiones', sets: '3xAl fallo' }, { name: 'Remo al mentón', sets: '2x15' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Full Body (Compuestos)', exercises: [ { name: 'Sentadillas', sets: '3x10' }, { name: 'Press de banca', sets: '3x10' }, { name: 'Remo con barra', sets: '3x10' }, { name: 'Press militar', sets: '3x10' }, { name: 'Abdominales en polea', sets: '3x15' } ] },
        }
      }
    ],
    '5': [
      {
        id: 'm-5-1',
        name: 'Mantenimiento 5 Días (Fuerza + Cardio)',
        week: {
          'Día 1': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '4x10' }, { name: 'Press de Banca', sets: '4x10' }, { name: 'Remo con Barra', sets: '4x10' } ] },
          'Día 2': { name: 'Cardio y Core', exercises: [ { name: '30 min cardio moderado' , sets: '' }, { name: 'Plancha', sets: '3x60s' }, { name: 'Crunch', sets: '3x20' } ] },
          'Día 3': { name: 'Full Body B', exercises: [ { name: 'Peso Muerto', sets: '4x8' }, { name: 'Press Militar', sets: '4x10' }, { name: 'Jalón al pecho', sets: '4x12' } ] },
          'Día 4': { name: 'Cardio y Movilidad', exercises: [ { name: '20 min cardio ligero' , sets: '' }, { name: 'Estiramientos dinámicos y foam roller' , sets: '15 min' } ] },
          'Día 5': { name: 'Full Body C', exercises: [ { name: 'Prensa de Piernas', sets: '4x12' }, { name: 'Flexiones', sets: '4xAl Fallo' }, { name: 'Remo con mancuernas', sets: '4x12' } ] },
        }
      },
      {
        id: 'm-5-2',
        name: 'Superior/Inferior + Full Body (Mantenimiento)',
        week: {
          'Día 1': { name: 'Superior', exercises: [ { name: 'Press inclinado', sets: '3x10' }, { name: 'Dominadas', sets: '3xAl fallo' }, { name: 'Elevaciones laterales', sets: '3x15' }, { name: 'Curl de bíceps', sets: '2x12' }, { name: 'Extensiones de tríceps', sets: '2x12' } ] },
          'Día 2': { name: 'Inferior', exercises: [ { name: 'Sentadillas', sets: '3x10' }, { name: 'Peso muerto rumano', sets: '3x12' }, { name: 'Zancadas', sets: '3x10 por pierna' }, { name: 'Elevación de gemelos', sets: '3x15' } ] },
          'Día 3': { name: 'Descanso o cardio ligero', exercises: [] },
          'Día 4': { name: 'Superior', exercises: [ { name: 'Press de banca con mancuernas', sets: '3x10' }, { name: 'Remo en polea', sets: '3x12' }, { name: 'Press militar', sets: '3x10' }, { name: 'Face Pulls', sets: '3x15' } ] },
          'Día 5': { name: 'Inferior', exercises: [ { name: 'Prensa', sets: '3x12' }, { name: 'Hip Thrust', sets: '3x12' }, { name: 'Curl femoral', sets: '3x15' }, { name: 'Plancha', sets: '3xAl fallo' } ] },
        }
      }
    ]
  }
};


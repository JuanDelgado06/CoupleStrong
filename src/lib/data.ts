import { UserProfile, Workout, Notification, WeeklyDiet, SampleDiets, Exercise, SampleWorkoutPlans, ProgressMetric } from '@/types';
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


// --- DIETAS SIMPLIFICADAS ---

const muscleGainWeeklyDiet: WeeklyDiet = {
  id: 'mg-1',
  lunes: { breakfast: "Avena (100g) con leche, proteína en polvo y plátano.", lunch: "Pechuga de pollo (200g) con arroz (150g) y brócoli.", dinner: "Carne de res (200g) con patata asada (300g)." },
  martes: { breakfast: "Tortilla de 4 huevos con 2 rebanadas de pan integral.", lunch: "Salmón (200g) con quinoa (100g) y espárragos.", dinner: "Lentejas (plato grande) con arroz y chorizo." },
  miércoles: { breakfast: "Yogur griego (250g) con granola, nueces y miel.", lunch: "Pechuga de pavo (200g) con pasta (150g) y tomate.", dinner: "Filete de ternera (200g) con batata al horno." },
  jueves: { breakfast: "Avena (100g) con leche, proteína y plátano.", lunch: "Salmón (200g) con quinoa (100g) y aguacate.", dinner: "Dos hamburguesas caseras de ternera con queso." },
  viernes: { breakfast: "Tortilla de 4 huevos con pan integral y jamón.", lunch: "Atún (2 latas) con pasta y maíz.", dinner: "Pizza casera con base de pollo y extra queso." },
  sábado: { breakfast: "Yogur griego con granola, nueces y miel.", lunch: "Comida libre.", dinner: "Pollo asado entero con patatas fritas." },
  domingo: { breakfast: "Avena (100g) con leche, proteína y plátano.", lunch: "Comida familiar (pasta, lasaña...)", dinner: "Ensalada completa con pavo, queso y frutos secos." },
};

const fatLossWeeklyDiet: WeeklyDiet = {
  id: 'fl-1',
  lunes: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Pechuga de pollo (150g) a la plancha con ensalada verde grande.", dinner: "Crema de calabacín y un filete de merluza al vapor." },
  martes: { breakfast: "Yogur natural 0% con un puñado de fresas y arándanos.", lunch: "Salmón (150g) al horno con espárragos y limón.", dinner: "Revuelto de tofu o claras con champiñones y gambas." },
  miércoles: { breakfast: "Rebanada de pan integral con aguacate y tomate.", lunch: "Lentejas vegetales (plato pequeño) sin grasas añadidas.", dinner: "Pavo a la plancha con pimientos asados." },
  jueves: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Ensalada de garbanzos con atún al natural, pimiento y cebolla.", dinner: "Caldo depurativo y un huevo cocido." },
  viernes: { breakfast: "Yogur natural 0% con un puñado de fresas.", lunch: "Merluza a la plancha con brócoli al vapor.", dinner: "Wok de verduras con tiras de pollo." },
  sábado: { breakfast: "Rebanada de pan integral con aguacate y pavo.", lunch: "Comida social (elegir la opción más saludable, ej: pescado a la plancha).", dinner: "Brocheta de pavo y verduras a la plancha." },
  domingo: { breakfast: "Tortilla de 2 huevos con espinacas.", lunch: "Pollo asado (muslo, sin piel) con ensalada.", dinner: "Crema de calabacín y un yogur." },
};

const maintenanceWeeklyDiet: WeeklyDiet = {
  id: 'm-1',
  lunes: { breakfast: "Dos rebanadas de pan integral con pavo y tomate.", lunch: "Arroz integral con pollo a la plancha y verduras salteadas.", dinner: "Pescado blanco al horno con patata panadera." },
  martes: { breakfast: "Avena (60g) con leche semidesnatada y una pieza de fruta.", lunch: "Lentejas estofadas con verduras (ración normal).", dinner: "Ensalada César con pollo a la plancha y salsa ligera." },
  miércoles: { breakfast: "Tortilla de 2 huevos con una rebanada de pan integral.", lunch: "Pasta integral con pesto, tomates cherry y parmesano.", dinner: "Crema de verduras y un filete de pavo a la plancha." },
  jueves: { breakfast: "Yogur natural con muesli sin azúcar y fruta.", lunch: "Guiso de garbanzos con espinacas y huevo duro.", dinner: "Salmón a la plancha con quinoa y espárragos." },
  viernes: { breakfast: "Pan integral con aguacate y tomate.", lunch: "Paella de marisco (porción moderada).", dinner: "Cena libre/social." },
  sábado: { breakfast: "Avena con leche y fruta.", lunch: "Comida social.", dinner: "Hamburguesa casera con pan integral y ensalada." },
  domingo: { breakfast: "Tortilla de 2 huevos con pavo.", lunch: "Comida familiar (lasaña, canelones...).", dinner: "Sopa de pollo y una pieza de fruta." },
};

export const sampleWeeklyDiets: SampleDiets = {
  'muscle-gain': {
    withWhey: [muscleGainWeeklyDiet],
    withoutWhey: [muscleGainWeeklyDiet],
  },
  'fat-loss': {
    withWhey: [fatLossWeeklyDiet],
    withoutWhey: [fatLossWeeklyDiet],
  },
  'maintenance': {
    withWhey: [maintenanceWeeklyDiet],
    withoutWhey: [maintenanceWeeklyDiet],
  },
};

// --- RUTINAS SIMPLIFICADAS Y MEJORADAS ---

export const sampleWorkoutPlans: SampleWorkoutPlans = {
  'muscle-gain': {
    '4': [
      {
        id: 'mg-h-4-1',
        name: 'Torso-Pierna Volumen',
        week: {
          'Día 1': { name: 'Torso (Fuerza)', exercises: [ { name: 'Press de Banca', sets: '4x6-8' }, { name: 'Remo con Barra', sets: '4x6-8' }, { name: 'Press Militar', sets: '3x8-10' }, { name: 'Curl de Bíceps con barra', sets: '3x10' } ] },
          'Día 2': { name: 'Pierna (Fuerza)', exercises: [ { name: 'Sentadillas', sets: '4x6-8' }, { name: 'Peso Muerto Rumano', sets: '4x8-10' }, { name: 'Prensa', sets: '3x10-12' }, { name: 'Elevación de Gemelos', sets: '3x10-12' } ] },
          'Día 3': { name: 'Descanso', exercises: [] },
          'Día 4': { name: 'Torso (Hipertrofia)', exercises: [ { name: 'Press Inclinado con Mancuernas', sets: '4x10-12' }, { name: 'Dominadas o Jalón al Pecho', sets: '4xAl fallo o 10-12' }, { name: 'Fondos de Tríceps o Press Francés', sets: '3x10-12' }, { name: 'Elevaciones Laterales', sets: '3x12-15' } ] },
          'Día 5': { name: 'Pierna (Hipertrofia)', exercises: [ { name: 'Zancadas con mancuernas', sets: '4x10-12 por pierna' }, { name: 'Curl Femoral', sets: '3x12-15' }, { name: 'Extensiones de Cuádriceps', sets: '3x12-15' }, { name: 'Abductores en máquina', sets: '3x15' } ] },
        }
      }
    ],
    '5': [
      {
        id: 'mg-h-5-1',
        name: 'Push/Pull/Legs + Upper/Lower',
        week: {
          'Día 1': { name: 'Push (Pecho, Hombro, Tríceps)', exercises: [ { name: 'Press de Banca', sets: '4x8-10' }, { name: 'Press Militar', sets: '3x10' }, { name: 'Aperturas en cable', sets: '3x12' }, { name: 'Extensiones de Tríceps', sets: '3x12' } ] },
          'Día 2': { name: 'Pull (Espalda, Bíceps)', exercises: [ { name: 'Dominadas', sets: '4xAl Fallo' }, { name: 'Remo con Barra', sets: '4x8-10' }, { name: 'Face Pulls', sets: '3x15' }, { name: 'Curl de Bíceps', sets: '3x12' } ] },
          'Día 3': { name: 'Legs (Pierna Completa)', exercises: [ { name: 'Sentadillas', sets: '4x8-10' }, { name: 'Peso Muerto Rumano', sets: '3x12' }, { name: 'Prensa', sets: '3x12' }, { name: 'Elevación de Gemelos', sets: '4x15' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Upper Body (Torso)', exercises: [ { name: 'Press Inclinado', sets: '4x10' }, { name: 'Jalón al pecho', sets: '4x12' }, { name: 'Elevaciones Laterales', sets: '4x15' }, { name: 'Curl Martillo', sets: '3x12' } ] },
          'Día 6': { name: 'Lower Body (Pierna y Glúteo)', exercises: [ { name: 'Zancadas', sets: '4x12 por pierna' }, { name: 'Curl Femoral', sets: '4x15' }, { name: 'Extensiones de Cuádriceps', sets: '4x15' }, { name: 'Hip Thrust', sets: '4x12' } ] },
        }
      }
    ]
  },
  'fat-loss': {
    '4': [
       {
        id: 'fl-m-4-1',
        name: 'Full Body y Cardio con Enfoque en Glúteo',
        week: {
          'Día 1': { name: 'Full Body (Énfasis Glúteo)', exercises: [ { name: 'Hip Thrust', sets: '4x12-15' }, { name: 'Flexiones (o de rodillas)', sets: '3xAl fallo' }, { name: 'Remo con mancuerna', sets: '3x15' }, { name: 'Patada de glúteo en polea', sets: '3x15 por pierna' } ] },
          'Día 2': { name: 'Cardio y Core', exercises: [ { name: '30-40 min cardio moderado (elíptica, bici...)' , sets: '' }, { name: 'Plancha', sets: '3x60s' }, { name: 'Elevación de piernas', sets: '3x20' } ] },
          'Día 3': { name: 'Full Body (Énfasis Pierna)', exercises: [ { name: 'Sentadilla Goblet', sets: '4x12' }, { name: 'Peso Muerto Rumano con mancuernas', sets: '3x15' }, { name: 'Press de Hombro con mancuernas', sets: '3x15' }, { name: 'Jalón al pecho', sets: '3x15' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Cardio HIIT y Abdominales', exercises: [ { name: '15 min de intervalos (correr, saltar...)' , sets: '' }, { name: 'Crunch abdominal', sets: '3x20' }, { name: 'Plancha lateral', sets: '3x30s por lado' } ] },
        }
      }
    ],
    '5': [
      {
        id: 'fl-m-5-1',
        name: 'Fuerza 3 días + Cardio 2 días',
        week: {
          'Día 1': { name: 'Full Body A (Énfasis Glúteo)', exercises: [ { name: 'Hip Thrust', sets: '4x12' }, { name: 'Sentadilla dividida', sets: '3x15 por pierna' }, { name: 'Remo en polea', sets: '3x15' }, { name: 'Press de banca con mancuernas', sets: '3x15' } ] },
          'Día 2': { name: 'Cardio HIIT', exercises: [ { name: '20 min de intervalos (burpees, saltos...)' , sets: '' }, { name: 'Plancha', sets: '4x45s' } ] },
          'Día 3': { name: 'Full Body B (Énfasis Pierna)', exercises: [ { name: 'Peso Muerto Rumano', sets: '4x12' }, { name: 'Prensa de Piernas', sets: '3x15' }, { name: 'Jalón al pecho', sets: '3x15' }, { name: 'Press de Hombro', sets: '3x15' } ] },
          'Día 4': { name: 'Cardio LISS (Baja Intensidad)', exercises: [ { name: '45-60 min caminando rápido o elíptica' , sets: '' } ] },
          'Día 5': { name: 'Full Body C (Metabólico)', exercises: [ { name: 'Sentadilla Goblet', sets: '3x20' }, { name: 'Flexiones', sets: '3xAl Fallo' }, { name: 'Zancadas caminando', sets: '3x20 por pierna' }, { name: 'Plancha con remo', sets: '3x12 por brazo' } ] },
        }
      }
    ]
  },
  'maintenance': {
    '3': [
      {
        id: 'm-3-1',
        name: 'Full Body Mantenimiento 3 Días',
        week: {
          'Día 1': { name: 'Full Body A', exercises: [ { name: 'Sentadillas', sets: '3x10-12' }, { name: 'Press de Banca', sets: '3x10-12' }, { name: 'Remo con Barra', sets: '3x10-12' }, { name: 'Elevaciones Laterales', sets: '2x15' } ] },
          'Día 2': { name: 'Descanso', exercises: [] },
          'Día 3': { name: 'Full Body B', exercises: [ { name: 'Peso Muerto', sets: '3x8-10' }, { name: 'Press Militar', sets: '3x10-12' }, { name: 'Dominadas o Jalón al Pecho', sets: '3xAl fallo o 12 reps' }, { name: 'Curl de Bíceps', sets: '2x15' } ] },
          'Día 4': { name: 'Descanso', exercises: [] },
          'Día 5': { name: 'Full Body C', exercises: [ { name: 'Prensa de Piernas', sets: '3x12-15' }, { name: 'Flexiones', sets: '3xAl fallo' }, { name: 'Remo en polea baja', sets: '3x12-15' }, { name: 'Extensiones de Tríceps', sets: '2x15' } ] },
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
      }
    ]
  }
};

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

const muscleGainWeeklyDiet1: WeeklyDiet = {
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

const muscleGainWeeklyDiet2: WeeklyDiet = {
  lunes: {
    breakfast: "Gachas de avena 'power'\n- 80g de avena\n- 400ml de leche\n- 1 scoop de proteína en polvo sabor vainilla\n- 1 plátano en rodajas\n- 1 cucharada de semillas de chía",
    lunch: "Bowl de arroz con ternera y brócoli\n- 150g de arroz basmati cocido\n- 150g de ternera en tiras\n- 1 taza de brócoli al vapor\n- Salsa de soja y jengibre al gusto",
    dinner: "Filete de pechuga de pollo (200g) empanado en avena con puré de batata (250g) y espárragos",
  },
  martes: {
    breakfast: "Tostadas francesas proteicas\n- 2 rebanadas de pan de molde integral\n- 2 huevos enteros + 2 claras\n- Canela y sirope de arce sin azúcar",
    lunch: "Lentejas estofadas con chorizo y patata\n- 150g de lentejas cocidas\n- 50g de chorizo\n- 1 patata mediana\n- Verduras (zanahoria, cebolla, pimiento)",
    dinner: "Salmón a la plancha (200g) con quinoa (100g) y ensalada de aguacate",
  },
  miércoles: {
    breakfast: "Gachas de avena 'power' (ver lunes)",
    lunch: "Bowl de arroz con ternera y brócoli (ver lunes)",
    dinner: "Pizza casera con base integral, tomate, queso, pollo desmenuzado y verduras",
  },
  jueves: {
    breakfast: "Tostadas francesas proteicas (ver martes)",
    lunch: "Lentejas estofadas con chorizo y patata (ver martes)",
    dinner: "Filete de pechuga de pollo (200g) empanado en avena con puré de batata (250g) y espárragos",
  },
  viernes: {
    breakfast: "Gachas de avena 'power' (ver lunes)",
    lunch: "Bowl de arroz con ternera y brócoli (ver lunes)",
    dinner: "Salmón a la plancha (200g) con quinoa (100g) y ensalada de aguacate",
  },
  sábado: {
    breakfast: "Tostadas francesas proteicas (ver martes)",
    lunch: "Comida trampa / Social",
    dinner: "Hamburguesa doble casera con queso y bacon, acompañada de patatas gajo al horno",
  },
  domingo: {
    breakfast: "Gachas de avena 'power' (ver lunes)",
    lunch: "Lentejas estofadas con chorizo y patata (ver martes)",
    dinner: "Pizza casera con base integral, tomate, queso, pollo desmenuzado y verduras",
  },
};


const fatLossWeeklyDiet1: WeeklyDiet = {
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

const fatLossWeeklyDiet2: WeeklyDiet = {
  lunes: {
    breakfast: "Café solo o con leche desnatada. Tortilla de 2 huevos con champiñones.",
    lunch: "Ensalada de garbanzos (100g cocidos) con pimiento, tomate, pepino y atún al natural.",
    dinner: "Crema de calabaza y zanahoria. Filete de merluza a la plancha con ajo y perejil.",
  },
  martes: {
    breakfast: "Yogur natural 0% con un puñado de arándanos y nueces.",
    lunch: "Pechuga de pavo (150g) a la plancha con pimientos de padrón.",
    dinner: "Revuelto de espárragos trigueros y gambas.",
  },
  miércoles: {
    breakfast: "Café solo o con leche desnatada. Tostada de pan de centeno con aguacate.",
    lunch: "Judías verdes al vapor con patata cocida y huevo duro.",
    dinner: "Sopa juliana. Sepia a la plancha.",
  },
  jueves: {
    breakfast: "Yogur natural 0% con un puñado de arándanos y nueces.",
    lunch: "Ensalada de lentejas (100g cocidas), tomate, cebolla y zanahoria.",
    dinner: "Caldo de pollo bajo en grasa. Muslo de pollo al horno (sin piel).",
  },
  viernes: {
    breakfast: "Café solo o con leche desnatada. Tortilla de 2 huevos con champiñones.",
    lunch: "Salmón al horno con rodajas de limón y eneldo. Brócoli al vapor.",
    dinner: "Wok de verduras (brócoli, pimiento, calabacín, cebolla) con tofu.",
  },
  sábado: {
    breakfast: "Yogur natural 0% con un puñado de arándanos y nueces.",
    lunch: "Comida social con control: Elige opciones a la plancha, evita fritos y salsas.",
    dinner: "Ensalada de canónigos y rúcula con queso fresco, tomate y nueces.",
  },
  domingo: {
    breakfast: "Café solo o con leche desnatada. Tostada de pan de centeno con aguacate.",
    lunch: "Gazpacho. Brochetas de pollo y verduras a la plancha.",
    dinner: "Crema de calabaza y zanahoria.",
  },
};


const maintenanceWeeklyDiet1: WeeklyDiet = {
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

const maintenanceWeeklyDiet2: WeeklyDiet = {
  lunes: {
    breakfast: "Yogur griego con miel y un puñado de granola casera.",
    lunch: "Wrap integral con hummus, pollo a la plancha desmenuzado, espinacas y tomate.",
    dinner: "Filete de ternera (150g) a la plancha con pimientos asados y una patata pequeña.",
  },
  martes: {
    breakfast: "Dos tostadas integrales con mermelada de frutas sin azúcar y queso fresco.",
    lunch: "Sopa de fideos con pollo y verduras.",
    dinner: "Bacalao al horno con una cama de cebolla y tomate.",
  },
cércoles: {
    breakfast: "Bowl de açaí con plátano, fresas y coco rallado.",
    lunch: "Arroz tres delicias casero (con arroz integral, guisantes, zanahoria, tortilla y jamón).",
    dinner: "Muslos de pollo al limón al horno con romero y brócoli.",
  },
  jueves: {
    breakfast: "Yogur griego con miel y un puñado de granola casera.",
    lunch: "Ensalada de pasta con atún, maíz, aceitunas y huevo duro.",
    dinner: "Lomo de cerdo a la plancha con puré de manzana casero.",
  },
  viernes: {
    breakfast: "Dos tostadas integrales con mermelada de frutas sin azúcar y queso fresco.",
    lunch: "Potaje de garbanzos con espinacas y bacalao.",
    dinner: "Noche de fajitas: Tortillas integrales con tiras de pollo/ternera salteadas con pimientos y cebolla.",
  },
  sábado: {
    breakfast: "Bowl de açaí con plátano, fresas y coco rallado.",
    lunch: "Comida social/libre, disfrutando con moderación.",
    dinner: "Cena social/libre o algo ligero como una ensalada o crema de verduras.",
  },
  domingo: {
    breakfast: "Yogur griego con miel y un puñado de granola casera.",
    lunch: "Paella de marisco o asado familiar.",
    dinner: "Revuelto de champiñones y ajos tiernos con pan integral.",
  },
};

type SampleDiets = {
  'muscle-gain': WeeklyDiet[];
  'fat-loss': WeeklyDiet[];
  'maintenance': WeeklyDiet[];
}

export const sampleWeeklyDiets: SampleDiets = {
  'muscle-gain': [muscleGainWeeklyDiet1, muscleGainWeeklyDiet2],
  'fat-loss': [fatLossWeeklyDiet1, fatLossWeeklyDiet2],
  'maintenance': [maintenanceWeeklyDiet1, maintenanceWeeklyDiet2],
};

'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { useState } from 'react';
import type { WeeklyDiet } from '@/types';
import { Button } from '@/components/ui/button';

export default function NutritionPage() {
  const [macros, setMacros] = useState({ calories: 2200, protein: 165, carbs: 220, fat: 73 });
  const [plan, setPlan] = useState<WeeklyDiet | null>(null);

  const generateDynamicPlan = () => {
    if (!macros || !macros.calories) {
      return;
    }
    // Caloric needs per meal (approx. 33% each)
    const mealCalories = macros.calories / 3;
    const breakfastCalories = mealCalories;
    const lunchCalories = mealCalories;
    const dinnerCalories = mealCalories;

    // Protein needs per meal
    const mealProtein = macros.protein / 3;

    // Fat needs per meal (approx. allocation)
    const breakfastFatGrams = macros.fat * 0.3; // e.g., nuts, seeds
    const lunchFatGrams = macros.fat * 0.35; // e.g., olive oil
    const dinnerFatGrams = macros.fat * 0.35; // e.g., salmon, oil

    // Calories from fat per meal
    const breakfastFatCalories = breakfastFatGrams * 9;
    const lunchFatCalories = lunchFatGrams * 9;
    const dinnerFatCalories = dinnerFatGrams * 9;

    // Kcal per gram for protein and carbs
    const PROTEIN_KCAL_PER_G = 4;
    const CARBS_KCAL_PER_G = 4;
    
    // Macronutrient content of common foods (grams per 100g)
    const FOOD_DATA = {
        oats: { protein: 13.5, carbs: 66, fat: 6.5 },
        chicken: { protein: 31, carbs: 0, fat: 3.6 },
        quinoa: { protein: 14, carbs: 64, fat: 6 },
        salmon: { protein: 25, carbs: 0, fat: 15 },
        sweet_potato: { protein: 1.6, carbs: 20, fat: 0.1 },
        beef: { protein: 26, carbs: 0, fat: 15 },
        broccoli: { protein: 2.8, carbs: 7, fat: 0.4 },
        lentils: { protein: 24, carbs: 63, fat: 1 },
        egg: { protein: 13, carbs: 1.1, fat: 11 }, // Per 100g (approx 2 large eggs)
        tuna: { protein: 29, carbs: 0, fat: 6 },
        chickpeas: { protein: 19, carbs: 61, fat: 6 },
    };

    // Calculate grams based on remaining calories after accounting for fat and protein
    const calculateGrams = (
      targetCalories: number,
      targetProtein: number,
      fatCalories: number,
      mainProteinSource: keyof typeof FOOD_DATA,
      mainCarbSource: keyof typeof FOOD_DATA | null
    ) => {
      // Ensure protein source has protein
      const proteinPer100g = FOOD_DATA[mainProteinSource].protein;
      if (proteinPer100g === 0) return { proteinGrams: 0, carbGrams: 0 };

      const proteinGramsTarget = (targetProtein / proteinPer100g) * 100;
      const caloriesFromProtein = proteinGramsTarget * (proteinPer100g / 100) * PROTEIN_KCAL_PER_G;
      
      let carbGrams = 0;
      if (mainCarbSource) {
        const carbsPer100g = FOOD_DATA[mainCarbSource].carbs;
        if (carbsPer100g > 0) {
          const remainingCaloriesForCarbs = targetCalories - caloriesFromProtein - fatCalories;
          if (remainingCaloriesForCarbs > 0) {
             carbGrams = (remainingCaloriesForCarbs / CARBS_KCAL_PER_G) / (carbsPer100g / 100);
          }
        }
      }
      
      return { proteinGrams: Math.max(0, Math.round(proteinGramsTarget)), carbGrams: Math.max(0, Math.round(carbGrams)) };
    };

    const breakfastOats = calculateGrams(breakfastCalories, mealProtein, breakfastFatCalories, 'oats', null);
    const monLunch = calculateGrams(lunchCalories, mealProtein, lunchFatCalories, 'chicken', 'quinoa');
    const monDinner = calculateGrams(dinnerCalories, mealProtein, dinnerFatCalories, 'salmon', 'sweet_potato');
    const tueDinner = calculateGrams(dinnerCalories, mealProtein, dinnerFatCalories, 'beef', 'broccoli');
    const wedLunch = calculateGrams(lunchCalories, mealProtein, lunchFatCalories, 'tuna', 'chickpeas');
    const wedDinner = calculateGrams(dinnerCalories, mealProtein, dinnerFatCalories, 'chicken', 'quinoa');
    const thuBreakfast = calculateGrams(breakfastCalories, mealProtein, breakfastFatCalories, 'egg', null);
    const friLunch = calculateGrams(lunchCalories, mealProtein, lunchFatCalories, 'chicken', 'sweet_potato');
    const satLunch = calculateGrams(lunchCalories, mealProtein, lunchFatCalories, 'lentils', 'quinoa');
    const sunDinner = calculateGrams(dinnerCalories, mealProtein, dinnerFatCalories, 'chicken', 'sweet_potato');

    const newPlan: WeeklyDiet = {
      lunes: {
        breakfast: `Avena con frutas del bosque y almendras (~${breakfastOats.proteinGrams}g de avena).`,
        lunch: `Pechuga de pollo a la plancha (~${monLunch.proteinGrams}g) con quinoa (~${monLunch.carbGrams}g) y ensalada verde.`,
        dinner: `Salmón al horno (~${monDinner.proteinGrams}g) con espárragos y batata asada (~${monDinner.carbGrams}g).`,
      },
      martes: {
        breakfast: 'Yogur griego con miel y nueces.',
        lunch: 'Ensalada de lentejas con verduras frescas.',
        dinner: `Ternera magra salteada (~${tueDinner.proteinGrams}g) con brócoli y pimientos (~${tueDinner.carbGrams}g de brócoli).`,
      },
      miércoles: {
        breakfast: 'Tostada integral con aguacate y huevo pochado.',
        lunch: `Ensalada de garbanzos (~${wedLunch.carbGrams}g) con atún (~${wedLunch.proteinGrams}g) y verduras frescas.`,
        dinner: `Muslos de pollo al horno (~${wedDinner.proteinGrams}g) con arroz integral (~${wedDinner.carbGrams}g).`,
      },
      jueves: {
        breakfast: `Huevos revueltos (~${thuBreakfast.proteinGrams}g de huevo) con espinacas.`,
        lunch: 'Ensalada César con pollo a la parrilla y aderezo ligero.',
        dinner: 'Bacalao al vapor con judías verdes y tomates cherry.',
      },
      viernes: {
        breakfast: 'Avena preparada la noche anterior con leche de coco y mango.',
        lunch: `Wrap integral con pavo en lonchas (~${friLunch.proteinGrams}g) y batata asada en tiras (~${friLunch.carbGrams}g).`,
        dinner: 'Noche de pizza casera sobre una base de coliflor, con muchas verduras y queso bajo en grasa.',
      },
      sábado: {
        breakfast: 'Panqueques de avena y plátano con yogur y bayas.',
        lunch: `Hamburguesa de lentejas (~${satLunch.proteinGrams}g de lentejas) en panecillo integral con quinoa (~${satLunch.carbGrams}g).`,
        dinner: 'Fajitas con tiras de pollo, pimientos y cebollas.',
      },
      domingo: {
        breakfast: 'Huevos revueltos con champiñones.',
        lunch: 'Sopa de pollo y verduras casera.',
        dinner: `Pollo asado con hierbas (~${sunDinner.proteinGrams}g) y puré de batata (~${sunDinner.carbGrams}g).`,
      },
    };
    setPlan(newPlan);
  };

  const planKey = macros ? Object.values(macros).join('-') : 'no-plan';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Centro de Nutrición</h1>
          <p className="text-muted-foreground">
            Alimenta tus metas con elecciones nutricionales inteligentes y recetas deliciosas.
          </p>
        </div>
        <div className="flex gap-2">
            <RecipeGenerator />
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={setMacros} />
      
      <div className="flex justify-center">
        <Button onClick={generateDynamicPlan} size="lg">
          Generar mi plan de dieta
        </Button>
      </div>

      <WeeklyDietGenerator key={planKey} plan={plan} />
    </div>
  );
}

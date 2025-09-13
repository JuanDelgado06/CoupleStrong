'use server';

/**
 * @fileOverview A flow for generating a weekly diet plan based on macronutrient targets.
 *
 * - generateWeeklyDiet - A function that generates a weekly diet plan.
 * - WeeklyDietInput - The input type for the generateWeeklydiet function.
 * - WeeklyDietOutput - The return type for the generateWeeklyDiet function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';
import type {WeeklyDiet} from '@/types';

const MealPlanSchema = z.object({
  breakfast: z.string().describe('La comida de desayuno para el día.'),
  lunch: z.string().describe('La comida de almuerzo para el día.'),
  dinner: z.string().describe('La comida de cena para el día.'),
});

const WeeklyDietSchema = z.object({
  lunes: MealPlanSchema,
  martes: MealPlanSchema,
  miércoles: MealPlanSchema,
  jueves: MealPlanSchema,
  viernes: MealPlanSchema,
  sábado: MealPlanSchema,
  domingo: MealPlanSchema,
});

const WeeklyDietInputSchema = z.object({
  calories: z.number().describe('Calorías diarias objetivo.'),
  protein: z.number().describe('Proteínas diarias objetivo en gramos.'),
  carbs: z.number().describe('Carbohidratos diarios objetivo en gramos.'),
  fat: z.number().describe('Grasas diarias objetivo en gramos.'),
  wheyProtein: z
    .number()
    .optional()
    .describe('Gramos de proteína de suero que el usuario consume al día.'),
  wheyCalories: z
    .number()
    .optional()
    .describe('Calorías que el batido de suero le aporta al usuario al día.'),
});

export type WeeklyDietInput = z.infer<typeof WeeklyDietInputSchema>;
export type WeeklyDietOutput = WeeklyDiet;

export async function generateWeeklyDiet(
  input: WeeklyDietInput
): Promise<WeeklyDietOutput> {
  return generateWeeklyDietFlow(input);
}

const dietPrompt = ai.definePrompt({
  name: 'generateWeeklyDietPrompt',
  input: {schema: WeeklyDietInputSchema},
  output: {schema: WeeklyDietSchema},
  model: googleAI('gemini-1.5-flash-latest'),
  prompt: `Eres un nutricionista experto. Tu tarea es crear un plan de comidas semanal, variado y saludable, basado en los objetivos de macronutrientes del usuario.

Sigue estas reglas estrictamente:
1.  **Estructura del Plan**: Crea un plan para los 7 días de la semana. Las claves del objeto JSON para los días deben ser en minúsculas y sin tildes: lunes, martes, miercoles, jueves, viernes, sabado, domingo.
2.  **Formato de Comida**: Para cada día, proporciona sugerencias específicas para el desayuno, el almuerzo y la cena.
3.  **Especifica Cantidades**: Para los componentes clave de cada comida (ej. pollo, arroz, avena), especifica la cantidad sugerida en gramos (ej. 150g de pechuga de pollo, 70g de avena).
4.  **No uses Placeholders**: Cada sugerencia de comida debe ser única. No uses textos como "sobras de la cena anterior".

Aquí tienes un ejemplo de un plan de dieta de alta calidad para un usuario en fase de volumen. Úsalo como inspiración para la estructura, variedad y detalle:

### EJEMPLO DE PLAN DE DIETA PARA VOLUMEN

**Parámetros del usuario de ejemplo:**
*   **Meta**: Subir de 58 kg a 80 kg, priorizando masa muscular.
*   **Entrenamiento**: Torso-pierna, 4 veces por semana.
*   **Suplemento**: KING MONSTER (1,000 kcal, 50 g proteína, 180 g CH por porción).
*   **Calorías Objetivo**: ~3,200–3,500 kcal/día.
*   **Proteína Objetivo**: ~130 g/día.

**Estructura Diaria Sugerida (ejemplo con ~3,400 kcal):**
*   **Desayuno**: Avena + leche entera + banano + mantequilla de maní + huevos revueltos (3).
*   **Media mañana**: KING MONSTER (250 g) + 1 fruta (papaya o mango).
*   **Almuerzo**: Arroz + carne magra (pollo, res o cerdo) + lentejas + aguacate + ensalada.
*   **Merienda**: Pan integral + queso + mermelada + nueces o maní.
*   **Cena**: Pasta + atún o salmón + vegetales salteados + aceite de oliva.
*   **Post-entreno**: Opcional, KING MONSTER si no se tomó antes + plátano maduro.

**Justificación del ejemplo:**
*   El suplemento se usa estratégicamente para alcanzar el superávit calórico.
*   La proteína se distribuye en 20-30 g por comida.
*   Se priorizan carbohidratos para energía y grasas saludables para soporte hormonal.
*   Se incluyen fibra y micronutrientes.

---

Ahora, crea un nuevo plan de dieta basado en los siguientes objetivos del **usuario actual**:

**Objetivos del Usuario Actual:**
- Calorías: {{calories}}
- Proteínas: {{protein}}g
- Carbohidratos: {{carbs}}g
- Grasas: {{fat}}g

{{#if wheyProtein}}
{{#if wheyCalories}}
**Información del Suplemento del Usuario Actual:**
*   El usuario consume un suplemento que le aporta {{wheyProtein}}g de proteína y {{wheyCalories}} calorías. Ten esto en cuenta para ajustar las cantidades en las comidas y cumplir los objetivos generales.
{{/if}}
{{/if}}

Genera el plan de dieta para el usuario actual ahora, siguiendo el formato y la calidad del ejemplo.`,
});

const generateWeeklyDietFlow = ai.defineFlow(
  {
    name: 'generateWeeklyDietFlow',
    inputSchema: WeeklyDietInputSchema,
    outputSchema: WeeklyDietSchema,
  },
  async input => {
    const {output} = await dietPrompt(input);
    return output!;
  }
);

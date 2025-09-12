'use server';

/**
 * @fileOverview Generates personalized workout plans based on user fitness goals, resources, and past data.
 *
 * - generateWorkoutPlan - A function that generates workout plan.
 * - WorkoutPlanInput - The input type for the generateWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generateWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutPlanInputSchema = z.object({
  fitnessGoal: z
    .string()
    .describe('The user fitness goal (muscle gain, fat loss, maintenance).'),
  availableResources: z
    .string()
    .describe('The available workout resources (gym, home, equipment).'),
  pastWorkoutData: z.string().describe('Past workout data (exercises, reps, sets, weight).'),
  experienceLevel: z
    .string()
    .describe('User experience level (beginner, intermediate, advanced).'),
  daysPerWeek: z.number().describe('Number of workout days per week.'),
});
export type WorkoutPlanInput = z.infer<typeof WorkoutPlanInputSchema>;

const WorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('The generated workout plan.'),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;

export async function generateWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlanOutput> {
  return generateWorkoutPlanFlow(input);
}

const workoutPlanPrompt = ai.definePrompt({
  name: 'workoutPlanPrompt',
  input: {schema: WorkoutPlanInputSchema},
  output: {schema: WorkoutPlanOutputSchema},
  prompt: `You are an expert fitness coach specializing in creating personalized workout plans.

  Based on the user's fitness goal, available resources, past workout data, experience level and number of training days, create a workout plan that follows progressive overload principles.
  The workout plan must be comprehensive, taking into account the user's experience level. For beginner make sure to suggest easier exercises and provide extensive descriptions how to perform them.

  Fitness Goal: {{{fitnessGoal}}}
  Available Resources: {{{availableResources}}}
  Past Workout Data: {{{pastWorkoutData}}}
  Experience level: {{{experienceLevel}}}
  Training days per week: {{{daysPerWeek}}}

  Workout Plan:`,
});

const generateWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generateWorkoutPlanFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await workoutPlanPrompt(input);
    return output!;
  }
);

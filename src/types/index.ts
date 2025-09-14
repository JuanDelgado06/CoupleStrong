export type UserProfile = {
  id: string;
  name: string;
  avatarUrl: string | null;
  fitnessGoal: 'muscle gain' | 'fat loss' | 'maintenance';
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  weight?: string;
  height?: string;
  gender?: 'male' | 'female';
  activityLevel?: number;
  targetWeight?: string;
  startWeight?: string;
  usesWhey?: boolean;
  wheyProtein?: string;
  wheyCalories?: string;
  currentDiet?: WeeklyDiet | null;
  currentWorkoutPlan?: StaticWorkoutPlan | null;
  completedWorkouts?: string[];
  progress?: ProgressMetric[];
};

export type Workout = {
  id: string;
  userId: string;
  date: string;
  activity: string;
  completed: boolean;
};

export type ProgressMetric = {
  date: string;
  weight: number;
  bodyFat: number;
};

export type Notification = {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  date: Date;
};

export type MealPlan = {
  breakfast: string;
  lunch: string;
  dinner: string;
};

export type WeeklyDiet = {
  id: string;
  lunes: MealPlan;
  martes: MealPlan;
  miércoles: MealPlan;
  jueves: MealPlan;
  viernes: MealPlan;
  sábado: MealPlan;
  domingo: MealPlan;
};

export type MacroResults = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  goal: string;
  wheyProtein?: number;
  wheyCalories?: number;
};

export type WeeklyDietInput = Omit<MacroResults, 'goal'>;

export type DietCollection = {
  withWhey: WeeklyDiet[];
  withoutWhey: WeeklyDiet[];
}

export type SampleDiets = {
  'muscle-gain': DietCollection;
  'fat-loss': DietCollection;
  'maintenance': DietCollection;
};

export type Exercise = {
  id: string;
  name: string;
  group: 'Pecho' | 'Espalda' | 'Piernas' | 'Hombros y Brazos';
  description: string;
  imageUrl?: string;
};

// --- Static Workout Plan Types ---
export type WorkoutExercise = {
  name: string;
  sets: string;
};

export type WorkoutDay = {
  name: string;
  exercises: WorkoutExercise[];
};

export type StaticWorkoutPlan = {
  id: string;
  name: string;
  week: {
    [key: string]: WorkoutDay;
  };
};

export type PlanFrequency = {
  '3'?: StaticWorkoutPlan[];
  '4'?: StaticWorkoutPlan[];
  '5'?: StaticWorkoutPlan[];
};

export type SampleWorkoutPlans = {
  'muscle-gain': PlanFrequency;
  'fat-loss': PlanFrequency;
  'maintenance': PlanFrequency;
};

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  generateWorkoutPlan,
  WorkoutPlanInput,
  WorkoutPlanOutput,
} from '@/ai/flows/adaptive-workout-plan-generation';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export function WorkoutPlanGenerator() {
  const [form, setForm] = useState<WorkoutPlanInput>({
    fitnessGoal: 'muscle gain',
    availableResources: 'Gimnasio completo',
    pastWorkoutData: '3 meses de levantamiento constante',
    experienceLevel: 'intermedio',
    daysPerWeek: 4,
  });
  const [generatedPlan, setGeneratedPlan] = useState<WorkoutPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedPlan(null);
    try {
      const result = await generateWorkoutPlan(form);
      setGeneratedPlan(result);
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to generate workout plan:', error);
      toast({
        variant: "destructive",
        title: "Falló la Generación",
        description: "No se pudo generar un plan de entrenamiento. Por favor, inténtalo de nuevo."
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleInputChange = (field: keyof WorkoutPlanInput, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button>
            <Wand2 className="mr-2 h-4 w-4" />
            Generar Nuevo Plan de Entrenamiento
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">Generar Plan de Entrenamiento</DialogTitle>
            <DialogDescription>
              Proporciona tus detalles y deja que nuestra IA cree un plan personalizado para ti.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fitnessGoal" className="text-right">
                Meta
              </Label>
              <Select
                value={form.fitnessGoal}
                onValueChange={(value) => handleInputChange('fitnessGoal', value)}
              >
                <SelectTrigger id="fitnessGoal" className="col-span-3">
                  <SelectValue placeholder="Seleccionar meta" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="muscle gain">Ganar Músculo</SelectItem>
                  <SelectItem value="fat loss">Perder Grasa</SelectItem>
                  <SelectItem value="maintenance">Mantenimiento</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="experienceLevel" className="text-right">
                Experiencia
              </Label>
              <Select
                value={form.experienceLevel}
                onValueChange={(value) => handleInputChange('experienceLevel', value)}
              >
                <SelectTrigger id="experienceLevel" className="col-span-3">
                  <SelectValue placeholder="Seleccionar nivel de experiencia" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Principiante</SelectItem>
                  <SelectItem value="intermediate">Intermedio</SelectItem>
                  <SelectItem value="advanced">Avanzado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="daysPerWeek" className="text-right">
                Días/Semana
              </Label>
              <Input
                id="daysPerWeek"
                type="number"
                value={form.daysPerWeek}
                onChange={(e) => handleInputChange('daysPerWeek', parseInt(e.target.value))}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="availableResources" className="text-right">
                Equipo
              </Label>
              <Input
                id="availableResources"
                value={form.availableResources}
                onChange={(e) => handleInputChange('availableResources', e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="pastWorkoutData" className="text-right pt-2">
                Datos Anteriores
              </Label>
              <Textarea
                id="pastWorkoutData"
                value={form.pastWorkoutData}
                onChange={(e) => handleInputChange('pastWorkoutData', e.target.value)}
                className="col-span-3"
                placeholder="ej: Press de banca: 3x5 @ 100kg"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generar Plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {isLoading && (
        <Card>
            <CardHeader>
                <CardTitle>Generando tu plan...</CardTitle>
                <CardDescription>La IA está creando el entrenamiento perfecto para ti.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </CardContent>
        </Card>
      )}

      {generatedPlan && (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Tu Nuevo Plan de Entrenamiento</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose prose-stone dark:prose-invert max-w-none whitespace-pre-wrap">
                    {generatedPlan.workoutPlan}
                </div>
            </CardContent>
        </Card>
      )}
    </>
  );
}

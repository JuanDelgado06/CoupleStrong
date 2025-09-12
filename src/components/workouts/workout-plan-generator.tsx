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
    availableResources: 'Full Gym',
    pastWorkoutData: '3 months of consistent lifting',
    experienceLevel: 'intermediate',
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
        title: "Generation Failed",
        description: "Could not generate a workout plan. Please try again."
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
            Generate New Workout Plan
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">Generate Workout Plan</DialogTitle>
            <DialogDescription>
              Provide your details and let our AI create a personalized plan for you.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fitnessGoal" className="text-right">
                Goal
              </Label>
              <Select
                value={form.fitnessGoal}
                onValueChange={(value) => handleInputChange('fitnessGoal', value)}
              >
                <SelectTrigger id="fitnessGoal" className="col-span-3">
                  <SelectValue placeholder="Select goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="muscle gain">Muscle Gain</SelectItem>
                  <SelectItem value="fat loss">Fat Loss</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="experienceLevel" className="text-right">
                Experience
              </Label>
              <Select
                value={form.experienceLevel}
                onValueChange={(value) => handleInputChange('experienceLevel', value)}
              >
                <SelectTrigger id="experienceLevel" className="col-span-3">
                  <SelectValue placeholder="Select experience level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="daysPerWeek" className="text-right">
                Days/Week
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
                Equipment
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
                Past Data
              </Label>
              <Textarea
                id="pastWorkoutData"
                value={form.pastWorkoutData}
                onChange={(e) => handleInputChange('pastWorkoutData', e.target.value)}
                className="col-span-3"
                placeholder="e.g., Bench Press: 3x5 @ 100kg"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {isLoading && (
        <Card>
            <CardHeader>
                <CardTitle>Generating your plan...</CardTitle>
                <CardDescription>AI is crafting the perfect workout for you.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </CardContent>
        </Card>
      )}

      {generatedPlan && (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Your New Workout Plan</CardTitle>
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

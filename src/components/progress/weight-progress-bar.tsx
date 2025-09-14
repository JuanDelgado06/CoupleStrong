'use client';

import { Progress } from "@/components/ui/progress";
import { UserProfile } from "@/types";
import { TrendingDown, TrendingUp, Target } from "lucide-react";

type WeightProgressBarProps = {
    user: UserProfile;
};

export function WeightProgressBar({ user }: WeightProgressBarProps) {
    const startWeight = parseFloat(user.startWeight || '0');
    const currentWeight = parseFloat(user.weight || '0');
    const targetWeight = parseFloat(user.targetWeight || '0');
    const goal = user.fitnessGoal;

    if (!startWeight || !targetWeight || !currentWeight) {
        return (
            <div className="text-center text-muted-foreground py-8">
                <p>Define tu peso inicial y objetivo en la página de Nutrición para ver tu progreso.</p>
            </div>
        );
    }
    
    const isLosingWeight = goal === 'fat loss';
    const totalWeightChangeGoal = Math.abs(startWeight - targetWeight);
    const currentWeightChange = startWeight - currentWeight;
    
    let progressPercentage = 0;
    if (totalWeightChangeGoal > 0) {
        if (isLosingWeight) {
            // For fat loss, progress increases as weight decreases
            progressPercentage = (currentWeightChange / totalWeightChangeGoal) * 100;
        } else {
            // For muscle gain, progress increases as weight increases
            progressPercentage = (-currentWeightChange / totalWeightChangeGoal) * 100;
        }
    }

    // Clamp the percentage between 0 and 100
    progressPercentage = Math.max(0, Math.min(100, progressPercentage));

    const weightChanged = Math.abs(startWeight - currentWeight);
    const weightRemaining = Math.abs(currentWeight - targetWeight);

    const summaryText = isLosingWeight 
        ? `Has perdido ${weightChanged.toFixed(1)} kg. ¡Te quedan ${weightRemaining.toFixed(1)} kg para tu meta!`
        : `Has ganado ${weightChanged.toFixed(1)} kg. ¡Sigue así, te quedan ${weightRemaining.toFixed(1)} kg para tu meta!`;
    
    return (
        <div className="space-y-4 py-4">
            <div className="flex justify-between items-end px-1">
                <div className="text-center">
                    {isLosingWeight ? <TrendingDown className="h-6 w-6 mx-auto text-red-500"/> : <TrendingUp className="h-6 w-6 mx-auto text-green-500" />}
                    <p className="font-bold text-xl">{startWeight.toFixed(1)} kg</p>
                    <p className="text-xs text-muted-foreground">Inicial</p>
                </div>
                <div className="text-center">
                    <p className="font-bold text-3xl text-primary">{currentWeight.toFixed(1)} kg</p>
                    <p className="text-sm font-medium text-muted-foreground">Actual</p>
                </div>
                 <div className="text-center">
                    <Target className="h-6 w-6 mx-auto text-primary"/>
                    <p className="font-bold text-xl">{targetWeight.toFixed(1)} kg</p>
                    <p className="text-xs text-muted-foreground">Objetivo</p>
                </div>
            </div>

            <Progress value={progressPercentage} className="h-3" />

            <p className="text-center text-muted-foreground text-sm pt-2">
                {summaryText}
            </p>
        </div>
    );
}

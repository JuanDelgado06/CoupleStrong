import { Skeleton } from '@/components/ui/skeleton';
import { Heart } from 'lucide-react';

export function AppSidebarSkeleton() {
  return (
    <div className="hidden md:flex flex-col border-r h-svh w-[16rem] p-2 gap-2">
      <div className="flex items-center gap-2 p-2">
        <Heart className="w-8 h-8 text-primary" />
        <h2 className="text-2xl font-headline font-bold">CoupleStrong</h2>
      </div>
      <div className="flex flex-col gap-1 p-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="mt-auto p-4 flex flex-col gap-4">
        <div className="flex items-center gap-3 w-full">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-16" />
            </div>
        </div>
        <div className="flex flex-col gap-1 w-full">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
      </div>
    </div>
  );
}

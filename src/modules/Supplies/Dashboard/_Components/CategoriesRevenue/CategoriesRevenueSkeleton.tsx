import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function CategoriesRevenueSkeleton() {
  return (
    <div>
      <div className="flex justify-between gap-5 pt-5">
        <Skeleton className="h-[20px] w-full " />
      </div>
      <div className="flex justify-between gap-5 pt-5">
        <Skeleton className="h-[20px] w-full " />
      </div>
      <div className="flex justify-between gap-5 pt-5">
        <Skeleton className="h-[20px] w-full " />
      </div>
      <div className="flex justify-between gap-5 pt-5">
        <Skeleton className="h-[20px] w-full " />
      </div>
      <div className="flex justify-between gap-5 pt-5">
        <Skeleton className="h-[20px] w-full " />
      </div>
    </div>
  );
}

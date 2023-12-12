import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function CategoryListSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Skeleton className="h-[40px] w-full " />
      <Skeleton className="h-[40px] w-full " />
      <Skeleton className="h-[40px] w-full " />
      <Skeleton className="h-[40px] w-full " />
    </div>
  );
}

import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function MainSkeleton() {
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between gap-5">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
      <Skeleton className="mt-5 h-28" />
      <div className="mt-5 flex flex-wrap gap-5">
        <Skeleton className="h-[210px] w-[203px]" />
        <Skeleton className="h-[210px] w-[203px]" />
        <Skeleton className="h-[210px] w-[203px]" />
        <Skeleton className="h-[210px] w-[203px]" />
        <Skeleton className="h-[210px] w-[203px]" />
        <Skeleton className="h-[210px] w-[203px]" />
        <Skeleton className="h-[210px] w-[203px]" />
      </div>
    </div>
  );
}

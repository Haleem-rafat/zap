import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function CardSkeleton() {
  return (
    <div className="mt-5 flex flex-wrap gap-5">
      <Skeleton className="h-[210px] w-[203px]" />
      <Skeleton className="h-[210px] w-[203px]" />
      <Skeleton className="h-[210px] w-[203px]" />
      <Skeleton className="h-[210px] w-[203px]" />
      <Skeleton className="h-[210px] w-[203px]" />
      <Skeleton className="h-[210px] w-[203px]" />
      <Skeleton className="h-[210px] w-[203px]" />
    </div>
  );
}

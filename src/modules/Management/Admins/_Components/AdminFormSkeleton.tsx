import { Skeleton } from '@/shadecn/components/ui/skeleton';

const AdminFormSkeleton = () => {
  return (
    <div>
      <div className="flex flex-col justify-between gap-5 pt-5">
        <Skeleton className="h-[40px] w-full " />
        <Skeleton className="h-[40px] w-full " />
        <Skeleton className="h-[40px] w-full " />
        <Skeleton className="h-[40px] w-full " />
        <Skeleton className="h-[40px] w-full " />
      </div>
    </div>
  );
};

export default AdminFormSkeleton;

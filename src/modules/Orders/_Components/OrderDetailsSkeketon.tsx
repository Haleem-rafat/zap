import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function OrderDetailsSkeketon() {
  return (
    <div>
      <Skeleton className="mb-10 h-10  w-32  " />
      <div className="my-10 flex gap-2">
        <Skeleton className="h-10 w-10 rounded-full " />
        <Skeleton className="h-10 w-32  " />
      </div>
      <div className=" flex justify-between">
        <Skeleton className="h-10 w-80  " />
        <Skeleton className="h-10 w-32  " />
      </div>
      <div>
        <Skeleton className="mt-4 h-60 w-full " />
      </div>
      <div className="flex gap-5">
        <Skeleton className="mt-4 h-60 w-full " />
        <Skeleton className="mt-4 h-60 w-full " />
      </div>
    </div>
  );
}

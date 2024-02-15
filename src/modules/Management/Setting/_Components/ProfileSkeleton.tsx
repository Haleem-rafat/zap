import { Skeleton } from '@/shadecn/components/ui/skeleton';

const ProfileSkeleton = () => {
  return (
    <div className="mt-12 flex h-full  w-full flex-col items-center  justify-start gap-10 ">
      <Skeleton className="h-[120px] w-[120px] rounded-full  " />
      <Skeleton className="h-[80px] w-[60%]  " />
      <Skeleton className="h-[80px] w-[60%]  " />
      <Skeleton className="h-[80px] w-[60%]  " />
    </div>
  );
};

export default ProfileSkeleton;

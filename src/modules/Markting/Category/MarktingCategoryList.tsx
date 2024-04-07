import { useEffect, useState } from 'react';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import i18n from '@app/locales/i18n';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import { Button, MainAvatar } from '@UI/index';
import { EventCategory } from '@servicesTypes/event.types';
import marktingService from '@services/markting.service';
import { MarketingServiceCategory } from '@servicesTypes/markting.types';
import PopOverMenuCategory from './_Components/PopOverMenuCategory';
import AddMarktingCategoryForm from './_Components/AddMarktingCategoryForm';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import CategoryListSkeleton from '@/modules/Supplies/Category/_Components/CategoryListSkeleton';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function MarktingCategoryList() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('categoryId');
  const [openCategorySheet, setOpenCategorySheet] = useState(false);

  const [oldData, setOldData] = useState<{
    name: string;
    pictureUrl: string;
  }>();

  const {
    data: marktingCategoryList,
    isLoading: marktingCategoryloading,
    mutate: marktingCategoryMutate,
  } = useSWR(['get-all-markting-Category'], () =>
    marktingService
      .marktingCategoryList()
      .then((data) => data?.payload?.data as MarketingServiceCategory[])
  );

  const canCreat = usePermission({
    role: EPermissionRole.MARKTING_SERVICE_CATEGORY,
    action: EPermissionAction.CREATE,
  });

  useEffect(() => {
    !openCategorySheet && setSearchParams({});
  }, [openCategorySheet]);

  return (
    <div className="relative mb-20">
      {marktingCategoryloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl">Categories</h1>
        <div>
          <Button disable={!canCreat} onClick={() => setOpenCategorySheet(true)}>
            + Add new Category
          </Button>
        </div>
      </div>

      {marktingCategoryList?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-sm font-medium text-placeholder">
            Total {marktingCategoryList?.length} <span className="">Categories</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
            {marktingCategoryloading ? (
              <CategoryListSkeleton />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead className="min-w-[100px]">Name</TableHead>
                    <TableHead className="min-w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(marktingCategoryList as EventCategory[])?.map((Category) => (
                    <TableRow key={Category?._id}>
                      <TableCell>
                        <a href={Category?.pictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar name={Category?.name} src={Category?.pictureUrl} size="lg" />
                        </a>
                      </TableCell>
                      <TableCell className="min-w-[100px]">{Category?.name}</TableCell>
                      <TableCell className="min-w-[100px]">
                        <PopOverMenuCategory
                          categoryOldData={{
                            name: Category?.name,
                            pictureUrl: Category?.pictureUrl,
                          }}
                          setOldData={setOldData}
                          categoryId={Category?._id}
                          setOpenCategorySheet={setOpenCategorySheet}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      )}

      <Sheet open={openCategorySheet} onOpenChange={() => setOpenCategorySheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{categoryId ? 'Edit category' : 'Add new category'}</SheetTitle>
            <AddMarktingCategoryForm
              oldData={oldData}
              categoryMutate={marktingCategoryMutate}
              setOpenCategorySheet={setOpenCategorySheet}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

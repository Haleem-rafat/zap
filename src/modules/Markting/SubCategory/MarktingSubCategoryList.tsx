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
import PopOverMenuSubCategory from './_Components/PopOverMenuSubCategory';
import AddMarktingSubCategoryForm from './_Components/AddMarktingSubCategoryForm';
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

export default function MarktingSubCategoryList() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const subCategoryId = searchParams.get('subCategoryId');
  const [openSubCategorySheet, setOpenSubCategorySheet] = useState(false);

  const [oldData, setOldData] = useState<{
    name: string;
    pictureUrl: string;
  }>();

  const {
    data: marktingSubCategoryList,
    isLoading: marktingSubCategoryloading,
    mutate: marktingSubCategoryMutate,
  } = useSWR(['get-all-marktingSubCategory'], () =>
    marktingService.marktingSubCategoryList().then((data) => data?.payload)
  );

  useEffect(() => {
    !openSubCategorySheet && setSearchParams({});
  }, [openSubCategorySheet]);

  return (
    <div className="relative">
      {marktingSubCategoryloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Sub categories</h1>
        <div>
          <Button onClick={() => setOpenSubCategorySheet(true)}>+ Add new sub Category</Button>
        </div>
      </div>

      {marktingSubCategoryList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {marktingSubCategoryList?.data?.length} <span className="">Categories</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
            {marktingSubCategoryloading ? (
              <CategoryListSkeleton />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(marktingSubCategoryList?.data as EventCategory[])?.map((Category) => (
                    <TableRow key={Category?._id}>
                      <TableCell>
                        <a href={Category?.pictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar name={Category?.name} src={Category?.pictureUrl} size="lg" />
                        </a>
                      </TableCell>
                      <TableCell>{Category?.name}</TableCell>
                      <TableCell>
                        <PopOverMenuSubCategory
                          categoryOldData={{
                            name: Category?.name,
                            pictureUrl: Category?.pictureUrl,
                          }}
                          setOldData={setOldData}
                          subCategoryId={Category?._id}
                          setOpenCategorySheet={setOpenSubCategorySheet}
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

      <Sheet open={openSubCategorySheet} onOpenChange={() => setOpenSubCategorySheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{subCategoryId ? 'Edit sub category' : 'Add new sub category'}</SheetTitle>
            <AddMarktingSubCategoryForm
              oldData={oldData}
              subcategoryMutate={marktingSubCategoryMutate}
              setOpenSubCategorySheet={setOpenSubCategorySheet}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

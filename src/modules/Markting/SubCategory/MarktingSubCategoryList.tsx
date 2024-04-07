import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { IOption } from '@UI/MainSelect/MinaSelect';
import { Button, MainAvatar } from '@UI/index';
import i18n from '@app/locales/i18n';
import emtyState from '@assets/icons/emty-state.svg';
import marktingService from '@services/markting.service';
import { EventCategory } from '@servicesTypes/event.types';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ReactSVG } from 'react-svg';
import useSWR from 'swr';
import {
  MarketingServiceCategory,
  MarketingServiceSubCategory,
} from '@servicesTypes/markting.types';
import AddMarktingSubCategoryForm from './_Components/AddMarktingSubCategoryForm';
import PopOverMenuSubCategory from './_Components/PopOverMenuSubCategory';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import CategoryListSkeleton from '@/modules/Supplies/Category/_Components/CategoryListSkeleton';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function MarktingSubCategoryList() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const subCategoryId = searchParams.get('subCategoryId');
  const [openSubCategorySheet, setOpenSubCategorySheet] = useState(false);
  const [categoryId, setCategoryId] = useState('');

  const [oldData, setOldData] = useState<{
    name: string;
    pictureUrl: string;
    marketingServiceCategoryId: IOption;
  }>();

  const {
    data: marktingCategoryList,
    isLoading: marktingCategoryloading,
    mutate: marktingCategoryMutate,
  } = useSWR(['get-all-marktingCategory-options'], () =>
    marktingService
      .marktingCategoryList()
      .then((data) => data?.payload?.data as MarketingServiceCategory[])
  );

  const {
    data: marktingSubCategoryList,
    isLoading: marktingSubCategoryloading,
    mutate: marktingSubCategoryMutate,
  } = useSWR(
    ['get-all-markting-Sub-Category', categoryId],
    () =>
      categoryId &&
      marktingService
        .marktingSubCategoryList({ marketingServiceCategoryId: categoryId })
        .then((data) => data?.payload?.data as MarketingServiceSubCategory[])
  );

  const canCreat = usePermission({
    role: EPermissionRole.MARKTING_SERVICE_CATEGORY,
    action: EPermissionAction.CREATE,
  });

  useEffect(() => {
    !openSubCategorySheet && setSearchParams({});
    marktingCategoryMutate();
  }, [openSubCategorySheet]);

  useEffect(() => {
    setCategoryId(marktingCategoryList && marktingCategoryList[0]?._id);
  }, [marktingCategoryList]);

  return (
    <div className="relative mb-20">
      {marktingSubCategoryloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl">Sub categories</h1>
        <div>
          <Button disable={!canCreat} onClick={() => setOpenSubCategorySheet(true)}>
            + Add new sub Category
          </Button>
        </div>
      </div>
      <div>
        <p className="pb-2 font-bold text-primary">Select category </p>
        <Select
          defaultValue={marktingCategoryList && marktingCategoryList[0]?.name}
          onValueChange={(e) => setCategoryId(e)}>
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent className="py-1">
            {marktingCategoryList &&
              marktingCategoryList?.map((e) => (
                <SelectItem key={e?._id} value={e?._id}>
                  <div className="flex items-center gap-2 py-1">
                    <img className="h-10 w-10 rounded-full object-cover py-1" src={e?.pictureUrl} />
                    <p>{e?.name}</p>
                  </div>
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        <p className="pt-0.5 text-xs text-gray-500">
          You must be select category to view sub category list
        </p>
      </div>

      {marktingSubCategoryList?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {marktingSubCategoryList?.length} <span className="">Categories</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
            {marktingSubCategoryloading || marktingCategoryloading ? (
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
                  {(marktingSubCategoryList as MarketingServiceSubCategory[])?.map(
                    (subCategory) => (
                      <TableRow key={subCategory?._id}>
                        <TableCell>
                          <a href={subCategory?.pictureUrl} target="_blank" rel="noreferrer">
                            <MainAvatar
                              name={subCategory?.name}
                              src={subCategory?.pictureUrl}
                              size="lg"
                            />
                          </a>
                        </TableCell>
                        <TableCell className="min-w-[100px]">{subCategory?.name}</TableCell>
                        <TableCell className="min-w-[100px]">
                          <PopOverMenuSubCategory
                            subcategoryOldData={{
                              name: subCategory?.name,
                              pictureUrl: subCategory?.pictureUrl,
                              marketingServiceCategoryId: {
                                label: subCategory?.marketingServiceCategory?.name,
                                value: subCategory?.marketingServiceCategory?._id,
                              },
                            }}
                            setOldData={setOldData}
                            subCategoryId={subCategory?._id}
                            setOpenSubCategorySheet={setOpenSubCategorySheet}
                          />
                        </TableCell>
                      </TableRow>
                    )
                  )}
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

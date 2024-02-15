import { useState } from 'react';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import i18n from '@app/locales/i18n';
import eventService from '@services/event.service';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import { Button, MainAvatar } from '@UI/index';
import AddEventCategoryForm from './_Components/AddEventCategoryForm';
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

export default function EventCategoryList() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const [openCategorySheet, setOpenCategorySheet] = useState(false);
  const {
    data: eventCategoryList,
    isLoading: eventCategoryloading,
    mutate: eventCategoryMutate,
  } = useSWR(['get-all-eventCategory'], () =>
    eventService.eventCategory().then((data) => data?.payload)
  );

  return (
    <div className="relative">
      {eventCategoryloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Categories</h1>
        <div>
          <Button onClick={() => setOpenCategorySheet(true)}>+ Add new Category</Button>
        </div>
      </div>

      {eventCategoryList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {eventCategoryList?.data?.length} <span className="">Categories</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
            {eventCategoryloading ? (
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
                  {(eventCategoryList?.data as any[])?.map((Category) => (
                    <TableRow key={Category?._id}>
                      <TableCell>
                        <a href={Category?.pictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar name={Category?.name} src={Category?.pictureUrl} size="lg" />
                        </a>
                      </TableCell>
                      <TableCell>{Category?.name}</TableCell>
                      <TableCell>Comming soon</TableCell>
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
            <SheetTitle>{'Add new category'}</SheetTitle>
            <AddEventCategoryForm
              categoryMutate={eventCategoryMutate}
              setOpenCategorySheet={setOpenCategorySheet}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

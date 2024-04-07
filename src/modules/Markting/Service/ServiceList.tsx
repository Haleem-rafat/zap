import marktingService from '@services/markting.service';
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { useSearchParams } from 'react-router-dom';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button, MainAvatar } from '@UI/index';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IMarktingService } from '@servicesTypes/markting.types';
import { truncateString } from '@app/utils/truncateString';
import { displaySectors } from '@app/utils/display-sectors';
import AddServiceForm from './_Components/AddServiceForm';
import PopOverMenuService from './_Components/PopOverMenuService';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import CategoryListSkeleton from '@/modules/Supplies/Category/_Components/CategoryListSkeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function ServiceList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search');

  const serviceId = searchParams.get('serviceId');

  const [openServiceSheet, setOpenServiceSheet] = useState<boolean>(false);
  const [indexPage, setIndexPage] = useState<number>(1);

  const fetchMarktingServiceList = () => {
    return marktingService
      .MarktingServiceList({ page: indexPage, limit: 20, search })
      .then(({ payload }) => payload);
  };

  const {
    data: marktingServiceDataList,
    isLoading: marktingServiceloading,
    mutate: marktingServiceMutate,
  } = useSWR(['markting-service-list', indexPage, search], fetchMarktingServiceList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    marktingServiceDataList,
    marktingServiceMutate,
    setIndexPage,
    marktingServiceloading
  );

  const canCreat = usePermission({
    role: EPermissionRole.MARKTING_SERVICE,
    action: EPermissionAction.CREATE,
  });

  useEffect(() => {
    !openServiceSheet && setSearchParams({});
  }, [openServiceSheet]);

  return (
    <div className="relative mb-20">
      {marktingServiceloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl">Service</h1>
        <div>
          <Button disable={!canCreat} onClick={() => setOpenServiceSheet(true)}>
            + Add Service
          </Button>
        </div>
      </div>

      {marktingServiceDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-sm font-medium text-placeholder">
            Total {marktingServiceDataList?.data?.length} <span className="">Service</span>
          </p>
          <div>
            {marktingServiceloading ? (
              <CategoryListSkeleton />
            ) : (
              <div
                className=" rounded-xl bg-white p-4 shadow "
                id="scrollableDiv"
                style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
                <InfiniteScroll
                  dataLength={dataList.length || 0}
                  next={handleLoadMore}
                  hasMore={hasMore}
                  loader={<CategoryListSkeleton />}
                  scrollableTarget="scrollableDiv">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Image</TableHead>
                        <TableHead className="min-w-[150px]">Title</TableHead>
                        <TableHead className="min-w-[150px]">description</TableHead>
                        <TableHead className="min-w-[100px]">price</TableHead>
                        <TableHead className="min-w-[100px]">Category</TableHead>
                        <TableHead className="min-w-[100px]">Sub category</TableHead>
                        <TableHead className="min-w-[100px]">Items offered</TableHead>
                        <TableHead className="min-w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(dataList as IMarktingService[])?.map((service) => (
                        <TableRow key={service?._id}>
                          <TableCell>
                            <a
                              href={service?.images && service?.images[0]}
                              target="_blank"
                              rel="noreferrer">
                              <MainAvatar src={service?.images && service?.images[0]} size="lg" />
                            </a>
                          </TableCell>
                          <TableCell className="min-w-[150px]">{service?.title}</TableCell>
                          <TableCell className="min-w-[150px]">
                            {truncateString(service?.description, 20)}
                          </TableCell>
                          <TableCell className="min-w-[100px]">{`${service?.price} ${service?.currency}`}</TableCell>
                          <TableCell className="min-w-[100px]">
                            {service?.marketingServiceCategory?.name}
                          </TableCell>
                          <TableCell className="min-w-[100px]">
                            {service?.marketingServiceSubCategory?.name}
                          </TableCell>
                          <TableCell className="min-w-[100px]">
                            {displaySectors(
                              service?.itemsOffered?.map((e) => e),
                              2
                            )}
                          </TableCell>
                          <TableCell className="min-w-[100px]">
                            <PopOverMenuService
                              serviceId={service?._id}
                              setOpenServiceSheet={setOpenServiceSheet}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </InfiniteScroll>
              </div>
            )}
          </div>
        </div>
      )}

      <Sheet open={openServiceSheet} onOpenChange={() => setOpenServiceSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{serviceId ? 'Edit service' : 'Add new service'}</SheetTitle>
            <AddServiceForm
              marktingServiceMutate={marktingServiceMutate}
              setOpenServiceSheet={setOpenServiceSheet}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

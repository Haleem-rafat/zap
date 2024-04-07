import { Button } from '@UI/index';
import { ROUTES } from '@constants/routes';
import offersService from '@services/offers.service';
import { IOfferList } from '@servicesTypes/offer.types';
import moment from 'moment';
import { useState } from 'react';
import { FaEye } from 'react-icons/fa';
import InfiniteScroll from 'react-infinite-scroll-component';
import { generatePath, useNavigate } from 'react-router-dom';
import useSWR from 'swr';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import ProductsListSkeleton from '../Products/_Components/Products/ProductsListSkeleton';
import AddOfferSheetContent from './_Components/OfferList/AddOfferSheetContent';
import { Tabs, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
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
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function OffersList() {
  const navigate = useNavigate();
  const [openOfferSheet, setOpenOfferSheet] = useState(false);
  const [status, setstatus] = useState<string>('active');
  const [indexPage, setIndexPage] = useState<number>(1);

  const canCreate = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.CREATE,
  });

  const fetchList = () => {
    return offersService
      .offerList({
        page: indexPage,
        limit: 20,
        status: status,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: offerDataList,
    isLoading: offerloading,
    mutate: offerMutate,
  } = useSWR(['offers-list', indexPage, status], fetchList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    offerDataList,
    offerMutate,
    setIndexPage,
    offerloading
  );

  const handleOfferStatusTabsChange = (newOfferStatus: string) => {
    setIndexPage(1);
    setstatus(newOfferStatus);
  };

  return (
    <div className="relative mb-10">
      {offerloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl">Offers</h1>
        <div>
          <Button disable={!canCreate} onClick={() => setOpenOfferSheet(true)}>
            + Add new offer
          </Button>
        </div>
      </div>

      <Tabs defaultValue="active" className="mb-5">
        <TabsList>
          <TabsTrigger
            value="active"
            disabled={offerloading}
            onClick={() => handleOfferStatusTabsChange('active')}>
            Active
          </TabsTrigger>
          <TabsTrigger
            value="expired"
            disabled={offerloading}
            onClick={() => handleOfferStatusTabsChange('expired')}>
            Expired
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {offerDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} offer
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 400px)', overflow: 'auto' }}>
            <InfiniteScroll
              dataLength={dataList?.length || 0}
              next={handleLoadMore}
              hasMore={hasMore}
              loader={<ProductsListSkeleton />}
              scrollableTarget="scrollableDiv">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[100px]">Name</TableHead>
                    <TableHead className="min-w-[100px]">Discount</TableHead>
                    <TableHead className="min-w-[100px]">Discount type</TableHead>
                    <TableHead className="min-w-[100px]">Start date</TableHead>
                    <TableHead className="min-w-[100px]">Expiry date</TableHead>
                    <TableHead className="min-w-[100px]">View details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(dataList as IOfferList[])?.map((offer) => (
                    <TableRow key={offer?._id}>
                      <TableCell className="min-w-[100px]">{offer?.name}</TableCell>
                      <TableCell className="min-w-[100px]">{offer?.discount}</TableCell>
                      <TableCell className="min-w-[100px]">{offer?.discountType}</TableCell>
                      <TableCell className="min-w-[100px]">
                        {moment(offer?.startDate).utc().format('LL')}
                      </TableCell>
                      <TableCell className="min-w-[100px]">
                        {moment(offer?.expiryDate).utc().format('LL')}
                      </TableCell>
                      <TableCell
                        className="flex min-w-[100px] cursor-pointer items-center justify-center pt-5"
                        onClick={() =>
                          navigate(
                            generatePath(ROUTES.SUPPLIES_OFFERS_DETAILS, { offerId: offer?._id })
                          )
                        }>
                        <FaEye size={20} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {offerloading && <ProductsListSkeleton />}
            </InfiniteScroll>
          </div>
        </div>
      )}
      <Sheet open={openOfferSheet} onOpenChange={() => setOpenOfferSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add new offer</SheetTitle>
            <AddOfferSheetContent setOpenOfferSheet={setOpenOfferSheet} offerMutate={offerMutate} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

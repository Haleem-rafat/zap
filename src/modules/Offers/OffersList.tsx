import { useEffect, useState } from 'react';
import { Button } from '@UI/index';
import offersService from '@services/offers.service';
import useSWRMutation from 'swr/mutation';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IOfferList } from '@servicesTypes/offer.types';
import moment from 'moment';
import { FaEye } from 'react-icons/fa';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import ProductsListSkeleton from '../Products/_Components/Products/ProductsListSkeleton';
import AddOfferSheetContent from './_Components/OfferList/AddOfferSheetContent';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import { Tabs, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';

export default function OffersList() {
  const navigate = useNavigate();
  const [openOfferSheet, setOpenOfferSheet] = useState(false);
  const [status, setstatus] = useState<string>('active');
  const [indexPage, setIndexPage] = useState<number>(1);

  const canCreate = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.CREATE,
  });

  const fetchCategoryList = (_, { arg }: { arg: { status: string } }) => {
    return offersService
      .offerList({
        page: indexPage,
        limit: 20,
        status: arg?.status,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: offerDataList,
    isMutating: offerloading,
    trigger: offerMutate,
  } = useSWRMutation(['offers-list', indexPage, status], fetchCategoryList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    offerDataList,
    offerMutate,
    setIndexPage,
    offerloading
  );

  const handleOfferStatusTabsChange = (newOfferStatus: string) => {
    setstatus(newOfferStatus);
    offerMutate({ status: newOfferStatus });
  };

  useEffect(() => {
    offerMutate({ status: 'active' });
  }, []);

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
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

      <div id="scrollableDiv" style={{ height: 'calc(100vh - 250px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<ProductsListSkeleton />}
          scrollableTarget="scrollableDiv">
          {offerloading ? (
            <ProductsListSkeleton />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead>Discount type</TableHead>
                  <TableHead>Start date</TableHead>
                  <TableHead>Expiry date</TableHead>
                  <TableHead>View details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(dataList as IOfferList[]).map((offer) => (
                  <TableRow key={offer._id}>
                    <TableCell>{offer?.name}</TableCell>
                    <TableCell>{offer?.discount}</TableCell>
                    <TableCell>{offer?.discountType}</TableCell>
                    <TableCell>{moment(offer?.startDate).utc().format('LL')}</TableCell>
                    <TableCell>{moment(offer?.expiryDate).utc().format('LL')}</TableCell>
                    <TableCell
                      className="cursor-pointer"
                      onClick={() =>
                        navigate(generatePath(ROUTES.OFFERS_DETAILS, { offerId: offer?._id }))
                      }>
                      <FaEye size={20} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </InfiniteScroll>
      </div>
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

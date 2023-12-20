import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@constants/routes';

import offersService from '@services/offers.service';
import { IOfferList, IOfferProduct } from '@servicesTypes/offer.types';

import moment from 'moment';
import useSWR from 'swr';

import { IoArrowBackCircleOutline } from 'react-icons/io5';
import { Button } from '@UI/index';
import { useState } from 'react';
import i18n from '@app/locales/i18n';
import InfiniteScroll from 'react-infinite-scroll-component';
import { OfferDetailItem } from '../_Components/ProductsInOfferDetails/OfferDetailItem';
import ProductCard from '../_Components/ProductsInOfferDetails/ProductCard';
import MainSkeleton from '../_Components/ProductsInOfferDetails/MainSkeleton';
import CardSkeleton from '../_Components/ProductsInOfferDetails/CardSkeleton';
import AddProductInOffer from '../_Components/ProductsInOfferDetails/AddProductInOffer';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';

export default function OfferDetails() {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const { offerId } = useParams();
  const [openProductSheet, setOpenProductSheet] = useState<boolean>(false);
  const [indexPage, setIndexPage] = useState<number>(1);

  const {
    data: offerByIdData,
    isLoading: offerByIdloading,
    mutate: offerByIdMutate,
  } = useSWR(
    ['offer-by-id', offerId],
    () =>
      offerId && offersService.offerById(offerId).then((data) => data.payload.data as IOfferList)
  );

  const offerByIdItems = [
    { label: 'Name', value: offerByIdData?.name },
    { label: 'Discount', value: offerByIdData?.discount },
    { label: 'Discount type', value: offerByIdData?.discountType },
    { label: 'Start date', value: moment(offerByIdData?.startDate).format('LL') },
    { label: 'Expiry date', value: moment(offerByIdData?.expiryDate).format('LL') },
  ];

  const fetchProductsList = () => {
    return offersService
      .offerProductsById(offerId, { page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: offerProductDataList,
    isLoading: offerProductloading,
    mutate: offerProductMutate,
  } = useSWR(['offer-product-list', indexPage], offerId && fetchProductsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    offerProductDataList,
    offerProductMutate,
    setIndexPage,
    offerProductloading
  );

  if (offerByIdloading) return <MainSkeleton />;

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.OFFERS)}
            size={30}
          />
          <h1 className=" text-2xl">Offer details</h1>
        </div>
        <div>
          <Button onClick={() => setOpenProductSheet(true)}>+ Add Product</Button>
        </div>
      </div>
      <div className="rounded-xl bg-white p-8 shadow">
        <div className="flex justify-between">
          {offerByIdItems?.map((offer, index) => (
            <OfferDetailItem key={index} label={offer?.label} value={offer?.value} />
          ))}
        </div>
      </div>
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 250px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<CardSkeleton />}
          scrollableTarget="scrollableDiv">
          <div className="my-8 flex flex-wrap gap-5">
            {(dataList as IOfferProduct[]).map((product) => (
              <ProductCard
                key={product?._id}
                productId={product?._id}
                discount={product?.discount}
                discountType={product?.discountType}
                image={product && product?.images[0]}
                title={product?.title[lang]}
                price={product?.price}
                currency={product?.currency}
                priceAfterDiscount={product?.priceAfterDiscount}
                 offerProductMutate={offerProductMutate}
              />
            ))}
          </div>
          {offerProductloading && <CardSkeleton />}
        </InfiniteScroll>
      </div>

      <Sheet open={openProductSheet} onOpenChange={() => setOpenProductSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add product in {`" ${offerByIdData?.name} "`} offer</SheetTitle>
            <AddProductInOffer
              setOpenProductSheet={setOpenProductSheet}
              offerProductMutate={offerProductMutate}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

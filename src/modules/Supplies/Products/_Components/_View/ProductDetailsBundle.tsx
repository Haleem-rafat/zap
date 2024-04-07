import { ROUTES } from '@constants/routes';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import useSWR from 'swr';

import { Button, ProductCard, RowDetailsItems } from '@UI/index';
import i18n from '@app/locales/i18n';
import { useState } from 'react';
import { IoArrowBackCircleOutline } from 'react-icons/io5';

import productService from '@services/product.service';
import { IProductListBundle } from '@servicesTypes/product.type';
import ProductsSheerContent from '../Products/ProductsSheerContent';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import MainSkeleton from '@/modules/Supplies/Offers/_Components/ProductsInOfferDetails/MainSkeleton';

export default function ProductDetailsBundle() {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();
  const { productId } = useParams();
  const [openProductSheet, setOpenProductSheet] = useState<boolean>(false);

  const {
    data: productByIdData,
    isLoading: productByIdloading,
    mutate: productByIdMutate,
  } = useSWR(
    ['product-by-id', productId],
    () =>
      productId &&
      productService.productById(productId).then((data) => data.payload.data as IProductListBundle)
  );

  const productItems = [
    { label: 'Name', value: productByIdData?.title?.en },
    { label: 'Description', value: productByIdData?.description?.en },
    { label: 'Stock', value: productByIdData?.quantityInStock },
    { label: 'Price', value: `${productByIdData?.price} ${productByIdData?.currency}` },
  ];

  if (productByIdloading) return <MainSkeleton />;

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between pb-5">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.SUPPLIES_PRODUCT)}
            size={30}
          />
          <h1 className=" text-2xl">Bundle details</h1>
        </div>
        <div>
          <Button
            onClick={() => {
              setOpenProductSheet(true);
              setSearchParams({ isBundel: 'true' });
            }}>
            Edit Bundle
          </Button>
        </div>
      </div>
      <div>
        <p className="font-semibold text-black">Images</p>
        <div className="w-full md:w-[200px]">
          {productByIdData?.images?.map((e) => (
            <a key={e} target="_blank" href={e} rel="noreferrer">
              <div className="h-[100px] w-[200px] rounded-2xl object-cover md:w-full">
                <img className="h-full w-full rounded-2xl  object-cover " src={e} />
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="mt-5 rounded-xl bg-white p-8 shadow">
        <div className="flex flex-wrap justify-between">
          {productItems?.map((offer, index) => (
            <RowDetailsItems key={index} label={offer?.label} value={offer?.value} />
          ))}
        </div>
      </div>
      <div className="mt-5">
        <p className="font-semibold text-black">Item Products in Bundle</p>
        <div className="flex gap-5">
          {productByIdData?.itemProducts?.map((product) => (
            <ProductCard
              key={product?._id}
              productId={product?._id}
              image={product && product?.images[0]}
              title={product?.title[lang]}
            />
          ))}
        </div>
      </div>

      <Sheet open={openProductSheet} onOpenChange={() => setOpenProductSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit bundel</SheetTitle>
            <ProductsSheerContent
              setOpenProductSheet={setOpenProductSheet}
              productMutate={productByIdMutate}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

import productService from '@services/product.service';
import { Dispatch, SetStateAction, useState } from 'react';
import useSWR from 'swr';
import InfiniteScroll from 'react-infinite-scroll-component';
import classNames from 'classnames';
import { Button, MainAvatar, TostMessage } from '@UI/index';
import { IProductListItems } from '@servicesTypes/product.type';
import { toast } from 'react-toastify';
import offersService from '@services/offers.service';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { useTranslation } from 'react-i18next';
import { IOfferData } from '@servicesTypes/offer.types';
import moment from 'moment';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import CategoryListSkeleton from '@/modules/Products/_Components/Category/categoryListSkeleton';
import { Tabs, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';

interface ISelctProductsProps {
  prevStep: () => void;
  nextStep: () => void;
  offerMutate: any;
  offerData: IOfferData;
  setOfferData: Dispatch<any>;
  setOpenOfferSheet: Dispatch<SetStateAction<boolean>>;
}

export default function SelctProducts({
  prevStep,
  nextStep,
  offerData,
  offerMutate,
  setOfferData,
  setOpenOfferSheet,
}: ISelctProductsProps): JSX.Element {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';
  const [productId, setProductId] = useState<string[]>([]);
  const [tabsStatus, setTabsStatus] = useState<string>('item');
  const [isloading, setIsloading] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);
  const fetchProductsList = () => {
    return productService
      .productList({ page: indexPage, limit: 20, productType: tabsStatus })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productMutate,
  } = useSWR(['product-list', indexPage, tabsStatus], fetchProductsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    productDataList,
    productMutate,
    setIndexPage,
    productloading
  );

  const handelOnSelect = () => {
    if (productId?.length === 0) {
      toast.error(<TostMessage errorList={['Please select a product']} />);
      return;
    }
    setIsloading(true);

    const body = {
      name: offerData.name,
      discount: +offerData?.discount,
      discountType: offerData?.discountType?.value,
      startDate: new Date(new Date(offerData?.startDate).toLocaleString().split('T')[0]).getTime(),
      expiryDate: new Date(
        new Date(offerData?.expiryDate).toLocaleString().split('T')[0]
      ).getTime(),
      products: productId?.map((e) => e),
    };
    offersService
      .addNewOffer(body)
      .then(() => {
        offerMutate({ status: 'active' });
        setOfferData(null);
        setOpenOfferSheet(false);
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setIsloading(false);
      });
  };

  const handleProductTabsChange = (newTabStatus: string) => {
    setIndexPage(1);
    setTabsStatus(newTabStatus);
  };

  return (
    <>
      <Tabs defaultValue="item" className="mb-5">
        <TabsList className="h-10 w-full rounded-lg">
          <TabsTrigger
            value="item"
            className="h-8 w-full"
            disabled={productloading}
            onClick={() => handleProductTabsChange('item')}>
            Items
          </TabsTrigger>
          <TabsTrigger
            value="bundle"
            className="h-8 w-full"
            disabled={productloading}
            onClick={() => handleProductTabsChange('bundle')}>
            Bundles
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<CategoryListSkeleton />}
          scrollableTarget="scrollableDiv">
          {(dataList as IProductListItems[]).map((product) => {
            return (
              <div
                key={product?._id}
                className={classNames(
                  {
                    'border-primary-Variant': productId.includes(product?._id),
                  },
                  'my-4 rounded-2xl border-2 p-4'
                )}
                onClick={() => {
                  if (productId.includes(product?._id)) {
                    setProductId((prevIds) => prevIds.filter((id) => id !== product?._id));
                  } else {
                    setProductId((prevIds) => [...prevIds, product?._id]);
                  }
                }}>
                <div className="flex cursor-pointer items-center gap-5">
                  <MainAvatar
                    name={product.title.en}
                    src={product && product.images[0]}
                    size="2xl"
                  />
                  <div className="">
                    <div className="flex flex-wrap gap-x-2">
                      <p className="text-sm text-Grey-500">English name:</p>
                      <p className="text-ellipsis text-sm text-Grey-900">{product?.title?.en}</p>
                    </div>
                    <div className="flex flex-wrap  gap-x-2">
                      <p className="text-sm text-Grey-500">Arabic name:</p>
                      <p className="text-sm text-Grey-900">{product?.title?.ar}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {productloading && <CategoryListSkeleton />}
        </InfiniteScroll>
        <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
          <div>
            <Button
              variant="tertiary"
              type="button"
              className="h-[48px]"
              onClick={() => {
                setOpenOfferSheet(false);
                setOfferData(null);
              }}>
              Cancel
            </Button>
          </div>
          <div className="flex gap-5 ">
            <Button
              variant="secondary"
              className="h-[48px] w-fit"
              onClick={() => {
                prevStep();
                setOfferData(offerData);
              }}>
              Back to offer
            </Button>
            <Button
              loading={isloading}
              type="submit"
              className="h-[48px] !w-44 "
              onClick={() => handelOnSelect()}>
              Submit
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

import { Button, MainAvatar, TostMessage } from '@UI/index';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import productService from '@services/product.service';
import {
  IProductBundelStoredData,
  IProductListBundle,
  IProductListItems,
} from '@servicesTypes/product.type';
import { AxiosError } from 'axios';
import classNames from 'classnames';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useParams, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useSWR, { KeyedMutator } from 'swr';
import CategoryListSkeleton from '@/modules/Products/_Components/Category/categoryListSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

interface ISelctProductsProps {
  nextStep: () => void;
  prevStep: () => void;
  productsBundleData: IProductBundelStoredData;
  setProductsBundleData: React.Dispatch<React.SetStateAction<IProductBundelStoredData>>;
  setOpenProductSheet: React.Dispatch<React.SetStateAction<boolean>>;
  productMutate:
    | KeyedMutator<IResponsePayload<IProductListItems[]>>
    | KeyedMutator<IProductListBundle>;
}

export default function SelectProductBundle({
  nextStep,
  prevStep,
  productsBundleData,
  setProductsBundleData,
  setOpenProductSheet,
  productMutate,
}: ISelctProductsProps): JSX.Element {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const productIdprams = searchParams.get('productId');
  const { productId } = useParams();
  const [productIds, setProductIds] = useState<string[]>([]);
  const [isloading, setIsloading] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);
  const fetchProductsList = () => {
    return productService
      .productList({ page: indexPage, limit: 20, productType: 'item' })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productItemsMutate,
  } = useSWR(['product-list', indexPage], fetchProductsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    productDataList,
    productItemsMutate,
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
      title: {
        en: productsBundleData?.titleEn,
        ar: productsBundleData?.titleAr,
      },
      description: {
        en: productsBundleData?.descriptionEn,
        ar: productsBundleData?.descriptionAr,
      },
      images: productsBundleData?.images?.map((e) => e),
      video: productsBundleData?.video || undefined,
      price: productsBundleData?.price,
      quantityInStock: productsBundleData?.quantityInStock,
      currency: productsBundleData?.currency?.label,
      itemProducts: productIds?.map((e) => e),
    };

    const api =
      productId || productIdprams
        ? productService.editBundelProduct(productIdprams || productId, body)
        : productService.addNewBundleproduct(body);

    api
      .then(() => {
        productMutate();
        setOpenProductSheet(false);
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

  useEffect(() => {
    productsBundleData?.itemProducts
      ? setProductIds(productsBundleData?.itemProducts)
      : setProductIds([]);
  }, []);

  return (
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
                  'border-primary-Variant': productIds?.includes(product?._id),
                },
                'my-4 rounded-2xl border-2 p-4'
              )}
              onClick={() => {
                if (productIds?.includes(product?._id)) {
                  setProductIds((prevIds) => prevIds?.filter((id) => id !== product?._id));
                } else {
                  setProductIds((prevIds) => [product?._id, ...prevIds]);
                }
              }}>
              <div className="flex cursor-pointer items-center gap-5">
                <MainAvatar name={product.title.en} src={product && product.images[0]} size="2xl" />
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
        <div className="flex w-full justify-between">
          <div className="">
            <Button
              variant="tertiary"
              type="button"
              className="h-[48px]"
              onClick={() => {
                setOpenProductSheet(false);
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
                setProductsBundleData(productsBundleData);
              }}>
              Back to Info
            </Button>
            <Button
              loading={isloading}
              type="submit"
              className="h-[48px] !w-44"
              onClick={() => handelOnSelect()}>
              {productIdprams ? 'Edit' : 'Submit'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

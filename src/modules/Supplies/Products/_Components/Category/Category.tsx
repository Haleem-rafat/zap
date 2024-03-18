import categoryService from '@services/category.service';
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import useSWR, { KeyedMutator } from 'swr';
import InfiniteScroll from 'react-infinite-scroll-component';
import { ICategoryList } from '@servicesTypes/category.types';
import { Button, MainAvatar, TostMessage } from '@UI/index';
import {
  IProductListBundle,
  IProductListItems,
  IProductStoredData,
} from '@servicesTypes/product.type';
import classNames from 'classnames';
import productService from '@services/product.service';
import { AxiosError } from 'axios';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import CategoryListSkeleton from './categoryListSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

interface ICategoryProductProps {
  prevStep: () => void;
  productsData: IProductStoredData;
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  setProductsData: Dispatch<SetStateAction<IProductStoredData>>;
  productMutate:
    | KeyedMutator<IResponsePayload<IProductListItems[]>>
    | KeyedMutator<IProductListBundle>;
}

export default function CategoryProduct({
  prevStep,
  productsData,
  productMutate,
  setProductsData,
  setOpenProductSheet,
}: ICategoryProductProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const [isloading, setIsloading] = useState(false);
  const [categoryId, setCategoryId] = useState<string>();
  const [serchName, setSerchName] = useState<string>();
  const [indexPage, setIndexPage] = useState<number>(1);

  const productId = searchParams.get('productId');

  const fetchRolesList = () => {
    return categoryService
      .categoryList({ page: indexPage, limit: 20, status: 'active', search: serchName })
      .then(({ payload }) => payload);
  };

  const {
    data: categoryDataList,
    isLoading: categoryloading,
    mutate: categoryMutate,
  } = useSWR(['category-list', indexPage, serchName], fetchRolesList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    categoryDataList,
    categoryMutate,
    setIndexPage,
    categoryloading
  );

  const handelOnSelect = () => {
    if (!categoryId) {
      toast.error(<TostMessage errorList={['Please select a category']} />);
      return;
    }
    setIsloading(true);
    setProductsData({ ...productsData, categoryId: categoryId });
    const body = {
      applicationSiteId: productsData?.applicationSite?.value,
      brandId: productsData?.brand?.value,
      categoryId: categoryId,
      degreeOfPenetrationId: productsData?.degreeOfPenetration?.value,
      ingredientsIds: productsData?.ingredients?.map((e) => e?.value),
      title: {
        en: productsData?.titleEn,
        ar: productsData?.titleAr,
      },
      description: {
        en: productsData?.descriptionEn,
        ar: productsData?.descriptionAr,
      },
      images: productsData?.images?.map((e) => e),
      video: productsData?.video || undefined,
      price: productsData?.price,
      quantityInStock: productsData?.quantityInStock,
      weight: productsData?.weight,
      weightUnit: productsData?.weightUnit,
      currency: productsData?.currency?.label,
      recommendedTypes: productsData?.recommendedTypes?.map((e) => e?.value),
      protocol: productsData?.protocol?.value,
      manufacturer: productsData?.manufacturer?.value,
    };

    const api = productId
      ? productService.editItemsProduct(productId, body)
      : productService.addNewItemsproduct(body);
    api
      .then(() => {
        productMutate();
        setProductsData(null);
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
    setCategoryId(productsData?.categoryId);
  }, [productsData, productId]);

  return (
    <div id="scrollableDiv" style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
      <div className="flex h-[44px] w-full items-center overflow-hidden rounded-xl bg-[#F6F6F696] px-2 ">
        <HiOutlineMagnifyingGlass size={20} />
        <input
          onChange={(e) => setSerchName(e?.target?.value)}
          placeholder="Search"
          className="flex-grow border-none bg-transparent outline-0 ring-0 focus-within:ring-0"
        />
      </div>
      <InfiniteScroll
        dataLength={dataList?.length || 0}
        next={handleLoadMore}
        hasMore={hasMore}
        loader={<CategoryListSkeleton />}
        scrollableTarget="scrollableDiv">
        {(dataList as ICategoryList[]).map((Category) => {
          return (
            <div
              key={Category?._id}
              className={classNames(
                {
                  'border-primary-Variant': categoryId === Category?._id,
                },
                'my-4 rounded-2xl border-2 p-4'
              )}
              onClick={() => {
                setCategoryId(Category?._id);
              }}>
              <div className="flex cursor-pointer items-center gap-5">
                <MainAvatar name={Category.name.en} src={Category.pictureUrl} size="2xl" />
                <div className="">
                  <div className="flex gap-5">
                    <p className="text-sm text-Grey-500">English name:</p>
                    <p className="text-sm text-Grey-900">{Category?.name?.en}</p>
                  </div>
                  <div className="flex gap-5">
                    <p className="text-sm text-Grey-500">Arabic name:</p>
                    <p className="text-sm text-Grey-900">{Category?.name?.ar}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {categoryloading && <CategoryListSkeleton />}
      </InfiniteScroll>
      <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
        <div>
          <Button
            variant="tertiary"
            type="button"
            className="h-[48px]"
            onClick={() => {
              setOpenProductSheet(false);
              setProductsData(null);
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
              setProductsData(productsData);
            }}>
            Back to measure
          </Button>
          <Button
            loading={isloading}
            type="submit"
            className="h-[48px] !w-44"
            onClick={() => handelOnSelect()}>
            {productId ? 'Edit' : 'Submit'}
          </Button>
        </div>
      </div>
    </div>
  );
}

import productService from '@services/product.service';
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { ICategoryRevenue } from '@servicesTypes/product.type';
import InfiniteScroll from 'react-infinite-scroll-component';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import classNames from 'classnames';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import CategoriesRevenueSkeleton from './CategoriesRevenueSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Progress } from '@/shadecn/components/ui/progress';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function CategoriesRevenue() {
  const [indexPage, setIndexPage] = useState<number>(1);
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');
  const canRead = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.READ,
  });

  const fetchProductsList = () => {
    return productService
      .getCategoryRevenue({ page: indexPage, limit: 20, dateFrom, dateTo })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productMutate,
  } = useSWR(
    ['product-list-stock', indexPage, dateFrom, dateTo],
    canRead ? dateTo && dateFrom && fetchProductsList : undefined
  );

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    productDataList,
    productMutate,
    setIndexPage,
    productloading
  );

  return (
    <div
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02)' }}
      className={classNames(
        'max-h-[543px] flex-grow  overflow-y-scroll rounded-lg bg-white p-4 scrollbar-hide',
        {
          hidden: !canRead,
        }
      )}>
      <div className="flex items-center justify-between px-2 py-4">
        <h1 className="text-xl font-semibold text-primary sm:text-2xl">Categories revenue</h1>
        <div className="flex items-center">
          <DateFilterSelect />
        </div>
      </div>

      {productDataList?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div id="scrollableDiv" style={{ height: 'calc(100vh - 543px)', overflow: 'auto' }}>
          <InfiniteScroll
            dataLength={dataList?.length || 0}
            next={handleLoadMore}
            hasMore={hasMore}
            loader={<CategoriesRevenueSkeleton />}
            scrollableTarget="scrollableDiv">
            <div className="flex flex-col gap-6">
              {(dataList as ICategoryRevenue[])?.map((category) => (
                <div key={category?._id}>
                  <div className="flex items-center justify-between">
                    <p className="pb-1.5 text-sm font-medium text-primary">{category?.name?.en}</p>
                    <p className="pb-1.5 text-sm font-medium text-primary-Variant">
                      {`${category?.totalRevenue} AED`}
                    </p>
                  </div>
                  <Progress className="h-4 w-full " value={category?.totalRevenue / 100} />
                </div>
              ))}
            </div>
          </InfiniteScroll>
          {productloading && <CategoriesRevenueSkeleton />}
        </div>
      )}
    </div>
  );
}

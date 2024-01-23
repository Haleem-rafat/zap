import productService from '@services/product.service';
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { ICategoryRevenue } from '@servicesTypes/product.type';
import InfiniteScroll from 'react-infinite-scroll-component';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import CategoriesRevenueSkeleton from './CategoriesRevenueSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Progress } from '@/shadecn/components/ui/progress';

export default function CategoriesRevenue() {
  const [indexPage, setIndexPage] = useState<number>(1);
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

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
    dateTo && dateFrom && fetchProductsList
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
      className="max-h-[543px] flex-grow  overflow-y-scroll rounded-lg bg-white  p-4">
      <div className="flex items-center justify-between gap-x-32 px-2 py-4">
        <h1 className="text-2xl font-semibold text-primary">Categories revenue</h1>
        <div>
          <DateFilterSelect />
        </div>
      </div>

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
    </div>
  );
}

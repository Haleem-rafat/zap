import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button, MainAvatar } from '@UI/index';
import { displaySectors } from '@app/utils/display-sectors';
import { truncateString } from '@app/utils/truncateString';
import emtyState from '@assets/icons/emty-state.svg';
import marktingService from '@services/markting.service';
import { IMarktingService } from '@servicesTypes/markting.types';
import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { ReactSVG } from 'react-svg';
import useSWR from 'swr';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import CategoryListSkeleton from '@/modules/Supplies/Category/_Components/CategoryListSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function RequestList() {
  const [indexPage, setIndexPage] = useState<number>(1);

  const fetchMarktingServiceList = () => {
    return marktingService
      .MarktingRequestList({ page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: marktingRequestDataList,
    isLoading: marktingRequestloading,
    mutate: marktingRequestMutate,
  } = useSWR(['markting-request-list', indexPage], fetchMarktingServiceList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    marktingRequestDataList,
    marktingRequestMutate,
    setIndexPage,
    marktingRequestloading
  );

  return (
    <div className="relative">
      {marktingRequestloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Requests</h1>
      </div>

      {marktingRequestDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {marktingRequestDataList?.data?.length} <span className="">Service</span>
          </p>
          <div>
            {marktingRequestloading ? (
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
                        <TableHead>Title</TableHead>
                        <TableHead>description</TableHead>
                        <TableHead>price</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Sub category</TableHead>
                        <TableHead>Items offered</TableHead>
                        <TableHead>Actions</TableHead>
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
                          <TableCell>{service?.title}</TableCell>
                          <TableCell>{truncateString(service?.description, 20)}</TableCell>
                          <TableCell>{`${service?.price} ${service?.currency}`}</TableCell>
                          <TableCell>{service?.marketingServiceCategory?.name}</TableCell>
                          <TableCell>{service?.marketingServiceSubCategory?.name}</TableCell>
                          <TableCell>
                            {displaySectors(
                              service?.itemsOffered?.map((e) => e),
                              2
                            )}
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
    </div>
  );
}

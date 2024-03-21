import { useState } from 'react';
import { ReactSVG } from 'react-svg';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import useSWR from 'swr';
import plansService from '@services/plans.service';
import InfiniteScroll from 'react-infinite-scroll-component';
import emtyState from '@assets/icons/emty-state.svg';
import { IPlans } from '@servicesTypes/plans.types';
import PlansSkeleton from './_Components/PlansSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';

export default function PlansList() {
  const [indexPage, setIndexPage] = useState(1);
  const fetchRolesList = () => {
    return plansService.plansList({ page: indexPage, limit: 20 }).then(({ payload }) => payload);
  };

  const {
    data: plansDataList,
    isLoading: plansIsloading,
    mutate: plansMutate,
  } = useSWR(['plans-list', indexPage], fetchRolesList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    plansDataList,
    plansMutate,
    setIndexPage,
    plansIsloading
  );

  return (
    <div className="relative">
      {plansIsloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Plans</h1>
      </div>
      {plansDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} <span className="">plans</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
            <InfiniteScroll
              dataLength={dataList?.length || 0}
              next={handleLoadMore}
              hasMore={hasMore}
              loader={<PlansSkeleton />}
              scrollableTarget="scrollableDiv">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Amount</TableHead>
                    <TableHead>Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(dataList as IPlans[]).map((plan) => (
                    <TableRow key={plan._id}>
                      <TableCell>{`${plan.amount} ${plan?.currency}`}</TableCell>
                      <TableCell>{`${plan.duration} ${plan?.durationUnit}`}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {plansIsloading && <PlansSkeleton />}
            </InfiniteScroll>
          </div>
        </div>
      )}
    </div>
  );
}

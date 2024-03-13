import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button, MainAvatar, TostMessage } from '@UI/index';
import { displaySectors } from '@app/utils/display-sectors';
import { truncateString } from '@app/utils/truncateString';
import emtyState from '@assets/icons/emty-state.svg';
import marktingService from '@services/markting.service';
import { IMarketingRequest, IMarktingService } from '@servicesTypes/markting.types';
import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { ReactSVG } from 'react-svg';
import useSWR from 'swr';
import { FaEye } from 'react-icons/fa';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import CategoryListSkeleton from '@/modules/Supplies/Category/_Components/CategoryListSkeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function RequestList() {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const canCUpdate = usePermission({
    role: EPermissionRole.MARKTING_SERVICE,
    action: EPermissionAction.UPDATE,
  });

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

  const stateValue = ['accepted', 'rejected', 'pending'];

  const handelRequestsStatus = (status, id) => {
    setIsloadingValue(true);
    const api =
      status === 'accepted'
        ? marktingService.MarktingRequesAccept(id)
        : marktingService.MarktingRequestReject(id);
    api
      .then(() => {
        marktingRequestMutate();
        toast.success('This request has been updated status');
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => setIsloadingValue(false));
  };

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
            Total {marktingRequestDataList?.data?.length} <span className="">Requests</span>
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
                        <TableHead>Brief</TableHead>
                        <TableHead>Marketing service title</TableHead>
                        <TableHead>Marketing service price</TableHead>
                        <TableHead>Created by</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>View details</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(dataList as IMarketingRequest[])?.map((request) => (
                        <TableRow key={request?._id}>
                          <TableCell>{request?.brief}</TableCell>
                          <TableCell>{request?.marketingService?.title}</TableCell>
                          <TableCell>{request?.marketingService?.price} AED</TableCell>
                          <TableCell>
                            <p>{request?.user?.name}</p>
                            <p>{request?.user?.email}</p>
                          </TableCell>
                          <TableCell>
                            <Select
                              disabled={!canCUpdate}
                              value={request?.status}
                              onValueChange={(e) => {
                                handelRequestsStatus(e, request?._id);
                              }}>
                              <SelectTrigger
                                className={classNames('w-[150px] capitalize', {
                                  '!text-success': request?.status === 'accepted',
                                  '!text-error': request?.status === 'rejected',
                                  '!text-black': request?.status === 'pending',
                                })}>
                                <SelectValue placeholder="Select state" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectGroup>
                                  {stateValue?.map((e) => (
                                    <SelectItem
                                      key={e}
                                      value={e}
                                      disabled={e === 'pending'}
                                      className={classNames('w-[150px] capitalize', {
                                        '!text-success': e === 'accepted',
                                        '!text-error': e === 'rejected',
                                        '!text-black': e === 'pending',
                                      })}>
                                      {isloadingValue ? (
                                        <div className="flex items-center gap-2 text-primary-Variant">
                                          <ImSpinner3 size={15} className="animate-spin" />
                                          <p>loading...</p>
                                        </div>
                                      ) : (
                                        e
                                      )}
                                    </SelectItem>
                                  ))}
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <TableCell
                              className=" cursor-pointer"
                              onClick={() =>
                                navigate(
                                  generatePath(ROUTES.MARKETING_REQUEST_DETAILS, {
                                    requestId: request?._id,
                                  })
                                )
                              }>
                              <FaEye size={20} />
                            </TableCell>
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

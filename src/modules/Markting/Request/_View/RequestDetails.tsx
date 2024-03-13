import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import marktingService from '@services/markting.service';
import { IMarketingRequest } from '@servicesTypes/markting.types';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { IoArrowBackCircleOutline } from 'react-icons/io5';
import { ROUTES } from '@constants/routes';
import { Select, SelectValue } from '@radix-ui/react-select';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ICustomError } from '@app/api/api-types';
import { TostMessage } from '@UI/index';
import classNames from 'classnames';
import i18n from '@app/locales/i18n';
import { ImSpinner3 } from 'react-icons/im';
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from '@/shadecn/components/ui/select';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function RequestDetails() {
  const lang = i18n.language as 'en' | 'ar';
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const { requestId } = useParams();
  const navigate = useNavigate();

  const canCUpdate = usePermission({
    role: EPermissionRole.MARKTING_SERVICE,
    action: EPermissionAction.UPDATE,
  });

  const {
    data: MarktingRequestByIdData,
    isLoading: MarktingRequestByIdloading,
    mutate: MarktingRequestByIdMutate,
  } = useSWR(
    ['get-markting-request-by-id', requestId],
    () =>
      requestId &&
      marktingService
        .MarktingRequestById(requestId)
        .then((data) => data?.payload?.data as IMarketingRequest)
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
        MarktingRequestByIdMutate();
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

  if (MarktingRequestByIdloading)
    return (
      <div className="relative">
        <ThreeDotsLoader />
        <div className="flex items-center justify-between gap-5">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="mt-5 flex items-center justify-between gap-5">
          <Skeleton className="h-[400px] w-full" />
          <Skeleton className="h-[400px] w-full" />
        </div>
      </div>
    );

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.MARKETING_REQUEST)}
            size={30}
          />
          <h1 className="text-2xl">Request details</h1>
        </div>
        <Select
          disabled={!canCUpdate}
          value={MarktingRequestByIdData?.status}
          onValueChange={(e) => {
            handelRequestsStatus(e, MarktingRequestByIdData?._id);
          }}>
          <SelectTrigger
            className={classNames('w-[150px] capitalize', {
              '!text-success': MarktingRequestByIdData?.status === 'accepted',
              '!text-error': MarktingRequestByIdData?.status === 'rejected',
              '!text-black': MarktingRequestByIdData?.status === 'pending',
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
      </div>

      <div>
        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="w-full">
            <div className="mb-5 h-fit w-full rounded-xl bg-white px-6 shadow-md">
              <h1 className="  pt-6 text-lg font-bold">Info</h1>
              {/* row one */}
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Brief:</p>
                <p dir="ltr" className="  pt-2 text-lg font-normal ">
                  {MarktingRequestByIdData?.brief}
                </p>
              </div>
              {/* row one */}
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Name:</p>
                <p dir="ltr" className="  pt-2 text-lg font-normal ">
                  {MarktingRequestByIdData?.user?.name}
                </p>
              </div>
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Email:</p>
                <p dir="ltr" className="  pt-2 text-lg font-normal ">
                  {MarktingRequestByIdData?.user?.email}
                </p>
              </div>
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Phone number:</p>
                <p dir="ltr" className="  pt-2 text-lg font-normal ">
                  {MarktingRequestByIdData?.user?.phoneNumber}
                </p>
              </div>
            </div>
          </div>

          <div className=" w-full">
            <div className=" h-fit w-full rounded-xl bg-white px-6 shadow-md">
              <h1 className="  pt-6 text-lg font-bold">Marketing service</h1>
              {/* row one */}
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Title:</p>
                <p className="  text-ellipsis text-lg font-normal">
                  {MarktingRequestByIdData?.marketingService?.title}
                </p>
              </div>
              <div className="gap-2 border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Description:</p>
                <p className="  text-ellipsis  text-lg font-normal ">
                  {MarktingRequestByIdData?.marketingService?.description}
                </p>
              </div>
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Price:</p>
                <p className="  text-ellipsis text-lg font-normal">
                  {MarktingRequestByIdData?.marketingService?.price}{' '}
                  {MarktingRequestByIdData?.marketingService?.currency}
                </p>
              </div>
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">Category:</p>
                <p className="  text-ellipsis text-lg font-normal">
                  {MarktingRequestByIdData?.marketingService?.marketingServiceCategory?.name}
                </p>
              </div>
              <div className="flex items-center justify-between border-b-[1px]">
                <p className="py-3 text-lg font-medium text-Grey-500">ٍsub Category:</p>
                <p className="  text-ellipsis text-lg font-normal">
                  {MarktingRequestByIdData?.marketingService?.marketingServiceSubCategory?.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

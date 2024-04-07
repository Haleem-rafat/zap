import { Button, MainAvatar, MainModal, TostMessage } from '@UI/index';
import usersService from '@services/users.service';
import { IUeserDoctor } from '@servicesTypes/users.types';
import { useNavigate, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { ImSpinner3 } from 'react-icons/im';
import classNames from 'classnames';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { useEffect, useState } from 'react';
import i18n from '@app/locales/i18n';
import { IoArrowBackCircleOutline } from 'react-icons/io5';
import { ROUTES } from '@constants/routes';
import { formatEnumsText } from '@app/utils/format-enums-text';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import moment from 'moment';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import { Textarea } from '@/shadecn/components/ui/textarea';
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import { Badge } from '@/shadecn/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
const stateValue = [
  {
    value: 'approved',
    label: 'Approved',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
];

export default function UsersDetails() {
  const lang = i18n.language as 'en' | 'ar';
  const { userId } = useParams();
  const navigate = useNavigate();
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [openRejectReasonModel, setOpenRejectReasonModel] = useState<boolean>(false);
  const {
    data: userByIdData,
    isLoading: userByIdloading,
    mutate: userByIdMutate,
  } = useSWR(
    ['user-by-id', userId],
    () => userId && usersService.usersById(userId).then((data) => data.payload.data as IUeserDoctor)
  );

  const handelClinicsStatus = (state, id) => {
    setIsloadingValue(true);

    if (state === 'rejected') {
      setOpenRejectReasonModel(true);
      return;
    }
    const body = { doctorUserAdminApproveStatus: state };

    usersService
      .updqateApprovalUsersDoctor(userId, body)
      .then(() => {
        userByIdMutate();
        toast.success('This user has been updated status');
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => setIsloadingValue(false));
  };

  const handleRejectReasonSubmit = () => {
    userByIdMutate();
    setIsloadingValue(true);
    const trimmedRejectReason = rejectReason.trim();
    if (!trimmedRejectReason) {
      toast.error('Please enter a rejection reason');
      setIsloadingValue(false);
      return;
    }

    setOpenRejectReasonModel(false);
    const body = {
      doctorUserAdminApproveStatus: 'rejected',
      doctorUserAdminRejectionReason: trimmedRejectReason,
    };

    usersService
      .updqateApprovalUsersDoctor(userId, body)
      .then(() => {
        userByIdMutate();
        toast.success('This user has been updated status');
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => setIsloadingValue(false));
  };

  useEffect(() => {
    if (openRejectReasonModel === false) {
      setIsloadingValue(false);
      userByIdMutate();
    }
  }, [openRejectReasonModel === false]);
  if (userByIdloading)
    return (
      <div className="relative">
        <ThreeDotsLoader />
        <div className="flex flex-wrap">
          <div className="flex w-full items-center justify-between gap-5">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="mt-5 flex w-full items-center justify-between gap-5">
            <Skeleton className="h-[400px] w-full" />
            <Skeleton className="h-[400px] w-full" />
          </div>
        </div>
      </div>
    );

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.SUPPLIES_USERS)}
            size={30}
          />
          <h1 className="text-2xl">Users details</h1>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between">
        <div className="flex items-center">
          <p className="py-2 text-xl font-medium text-red-950">User ID:</p>
          <p className="px-2">{userByIdData?._id}</p>
        </div>
        {userByIdData?.doctorType === 'private' && (
          <div className="flex items-center justify-center gap-2 pb-3">
            <Select
              value={userByIdData?.isApproved ? stateValue[0].value : stateValue[1].value}
              onValueChange={(e) => handelClinicsStatus(e, userByIdData?._id)}>
              <SelectTrigger
                className={classNames('w-[150px]', {
                  '!text-success': userByIdData?.isApproved === true,
                  '!text-error': userByIdData?.isApproved === false,
                })}>
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {stateValue?.map((e) => (
                    <SelectItem
                      key={e?.value}
                      value={e?.value}
                      className={classNames('w-[150px]', {
                        '!text-success': e?.value === stateValue[0].value,
                        '!text-error': e?.value === stateValue[1].value,
                      })}>
                      {isloadingValue ? (
                        <div className="flex items-center gap-2 text-primary-Variant">
                          <ImSpinner3 size={15} className="animate-spin " />
                          <p>loading...</p>
                        </div>
                      ) : (
                        e?.label
                      )}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-x-10 lg:flex-row">
        <div className="dark:bg-darkMood-whitBlack h-fit  w-full rounded-xl bg-white px-6 shadow-md">
          <h1 className=" pt-6 text-lg font-bold">User info</h1>
          {/* row one */}
          <div className="flex items-center gap-2 border-b-[1px]">
            <p className=" py-2 text-lg font-normal">
              <a
                href={userByIdData?.profilePictureUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2">
                <MainAvatar
                  name={userByIdData?.name}
                  src={userByIdData?.profilePictureUrl}
                  size="3xl"
                />
              </a>
            </p>
            <div>
              <p className="text-black">{userByIdData?.name}</p>
              <p className="text-black">{userByIdData?.email}</p>
            </div>
          </div>
          {/* row one */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">Name:</p>
            <p dir="ltr" className=" pt-2 text-lg font-normal ">
              {userByIdData?.name}
            </p>
          </div>
          {/* row two */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">Email:</p>
            <p dir="ltr" className=" pt-2 text-lg font-normal ">
              {userByIdData?.email}
            </p>
          </div>
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">Payment method:</p>
            <p dir="ltr" className=" pt-2 text-lg font-normal ">
              {userByIdData?.paymentMethod?.name?.en}
            </p>
          </div>
          {/* row two */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">Emirate:</p>
            <p dir="ltr" className=" pt-2 text-lg font-normal ">
              {userByIdData?.address?.emirate}
            </p>
          </div>
          {/* row three */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">User type:</p>
            <p dir="ltr" className=" pt-2 text-lg font-normal ">
              <Badge variant="secondary">
                {formatEnumsText(userByIdData?.doctorType || userByIdData?.userType)}
              </Badge>
            </p>
          </div>
          {/* row foure */}
          <div className=" flex justify-between">
            <p className="py-3 text-lg font-medium text-Grey-500">Phone number:</p>
            <p className=" py-3 pb-4 text-lg font-normal">{userByIdData?.phoneNumber}</p>
          </div>
        </div>

        <div className="w-full">
          {userByIdData?.subscriptions?.length !== 0 && (
            <div className="mb-5">
              <div className="h-fit rounded-xl bg-white px-6 shadow-md">
                <h1 className=" pt-6 text-lg font-bold">History subscriptions</h1>
                {/* row one */}
                <div className="flex border-b-[1px]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Amount</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Expiry date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userByIdData?.subscriptions?.map((e, index) => (
                        <TableRow key={e?._id}>
                          <TableCell>{`${e?.plan?.amount} ${e?.plan?.currency} `}</TableCell>
                          <TableCell>{`${e?.plan?.duration} ${e?.plan?.durationUnit} `}</TableCell>
                          <TableCell>{moment(e?.expiryDate).format('L')}</TableCell>
                          <TableCell>
                            <Badge className="capitalize" variant="outline">
                              {e?.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}

          {userByIdData?.userType !== 'clinicOwner' &&
            userByIdData?.doctorType !== 'linkedToClinic' && (
              <div className="h-fit rounded-xl bg-white px-6 shadow-md">
                <h1 className=" pt-6 text-lg font-bold">DHA licenses</h1>
                {/* row one */}
                <div className="flex border-b-[1px]">
                  {userByIdData?.dhaLicenseDocuments?.map((e, index) => (
                    <p key={e} className="py-3 text-lg font-medium">
                      <a
                        href={userByIdData?.profilePictureUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 text-primary-Variant underline">
                        # DHA License {index + 1}
                      </a>
                    </p>
                  ))}
                </div>
              </div>
            )}

          {userByIdData?.doctorType === 'linkedToClinic' && (
            <div className=" h-fit w-full rounded-xl bg-white px-6 shadow-md">
              <h1 className=" pt-6 text-lg font-bold">Assigned Clinic</h1>
              {/* row one */}
              <div className=" flex justify-between border-b">
                <p className="py-3 text-lg font-medium text-Grey-500">Name:</p>
                <p className=" py-3 pb-4 text-lg font-normal">
                  {userByIdData?.assignedClinic?.clinicOwner?.name}
                </p>
              </div>
              <div className=" flex justify-between border-b">
                <p className="py-3 text-lg font-medium text-Grey-500">User name:</p>
                <p className=" py-3 pb-4 text-lg font-normal">
                  {userByIdData?.assignedClinic?.clinicOwner?.username}
                </p>
              </div>
              <div className=" flex justify-between">
                <p className="py-3 text-lg font-medium text-Grey-500">Type:</p>
                <p className=" py-3 pb-4 text-lg font-normal">
                  <Badge variant="secondary">
                    {formatEnumsText(userByIdData?.assignedClinic?.clinicOwner?.userType)}
                  </Badge>
                </p>
              </div>
            </div>
          )}

          {userByIdData?.userType === 'clinicOwner' && (
            <div className="max-h-[30rem] w-full overflow-y-scroll rounded-xl bg-white px-6 shadow-md">
              <h1 className=" pt-6 text-lg font-bold">Owned clinics</h1>
              {/* row one */}
              {userByIdData?.ownedClinics?.map((e) => (
                <div className=" border-b border-black" key={e?._id}>
                  <div className=" flex justify-between border-b">
                    <p className="py-3 text-lg font-medium text-Grey-500">Name:</p>
                    <p className=" py-3 pb-4 text-lg font-normal">{e?.name}</p>
                  </div>
                  <div className=" flex justify-between border-b">
                    <p className="py-3 text-lg font-medium text-Grey-500">Trade license:</p>
                    <p className=" py-3 pb-4 text-lg font-normal">
                      <a
                        href={e?.license}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 text-primary-Variant underline">
                        Trade license
                      </a>
                    </p>
                  </div>
                  <div className=" flex justify-between">
                    <p className="py-3 text-lg font-medium text-Grey-500">TRN:</p>
                    {e?.trnDocuments?.map((i, index) => (
                      <li key={i} className=" py-3 pb-4 text-lg font-normal">
                        <a
                          href={i}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2 text-primary-Variant underline">
                          TRN {index + 1}
                        </a>
                      </li>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <MainModal open={openRejectReasonModel} onOpenChange={() => setOpenRejectReasonModel(false)}>
        <div>
          <p className="p-2 font-bold text-primary">Rejected reason</p>
          <Textarea
            placeholder="Enter rejected reason"
            value={rejectReason}
            onChange={(e) => setRejectReason(e?.target?.value)}
          />
          <Button onClick={() => handleRejectReasonSubmit()} className="mt-4">
            Submit
          </Button>
        </div>
      </MainModal>
    </div>
  );
}

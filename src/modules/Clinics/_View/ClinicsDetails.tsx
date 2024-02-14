import { useNavigate, useParams } from 'react-router-dom';
import { IoArrowBackCircleOutline } from 'react-icons/io5';
import { ROUTES } from '@constants/routes';
import useSWR from 'swr';
import clinicsService from '@services/clinics.service';
import { IclinicsList } from '@servicesTypes/clinics.types';
import { useEffect, useState } from 'react';
import { Button, MainAvatar, MainModal, TostMessage } from '@UI/index';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { formatEnumsText } from '@app/utils/format-enums-text';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import { Textarea } from '@/shadecn/components/ui/textarea';
import { Badge } from '@/shadecn/components/ui/badge';

const stateValue = ['approved', 'rejected', 'pending'];

export default function ClinicsDetails() {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const { clinicsId } = useParams();
  const [openRejectReasonModel, setOpenRejectReasonModel] = useState<boolean>(false);
  const [clinicId, setClinicId] = useState<string>('');
  const [rejectReason, setRejectReason] = useState<string>('');
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const canUpdate = usePermission({
    role: EPermissionRole.CLINICS,
    action: EPermissionAction.UPDATE,
  });

  const {
    data: clinicByIdData,
    isLoading: clinicyIdloading,
    mutate: clinicByIdMutate,
  } = useSWR(
    ['user-by-id', clinicsId],
    () =>
      clinicsId &&
      clinicsService.clinicsById(clinicsId).then((data) => data.payload.data as IclinicsList)
  );

  const handelClinicsStatus = (state, id) => {
    setIsloadingValue(true);
    setClinicId(id);

    if (state === 'rejected') {
      setOpenRejectReasonModel(true);
      return;
    }
    const body = { clinicAdminApproveStatus: state };

    clinicsService
      .clinicsUpdateApproval(id, body)
      .then(() => {
        clinicByIdMutate();
        toast.success('This clinic has been updated status');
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
    clinicByIdMutate();
    setIsloadingValue(true);
    const trimmedRejectReason = rejectReason.trim();
    if (!trimmedRejectReason) {
      toast.error('Please enter a rejection reason');
      setIsloadingValue(false);
      return;
    }

    setOpenRejectReasonModel(false);
    const body = {
      clinicAdminApproveStatus: 'rejected',
      clinicAdminRejectionReason: trimmedRejectReason,
    };

    clinicsService
      .clinicsUpdateApproval(clinicId, body)
      .then(() => {
        clinicByIdMutate();
        toast.success('This clinic has been updated status');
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
      clinicByIdMutate();
    }
  }, [openRejectReasonModel === false]);

  if (clinicyIdloading)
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
    <>
      <div className="my-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.SUPPLIES_CLINICS)}
            size={30}
          />
          <h1 className="text-2xl">Clinics details</h1>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between">
        <div className="flex items-center">
          <p className="text-xl font-medium text-red-950">User ID:</p>
          <p className="px-2">{clinicByIdData?._id}</p>
        </div>
        <div className="flex items-center justify-center gap-2">
          <p>Actions</p>
          <Select
            disabled={!canUpdate}
            value={clinicByIdData?.clinicAdminApproveStatus}
            onValueChange={(e) => {
              handelClinicsStatus(e, clinicByIdData?._id);
            }}>
            <SelectTrigger
              className={classNames('w-[150px] capitalize', {
                '!text-success': clinicByIdData?.clinicAdminApproveStatus === 'approved',
                '!text-black': clinicByIdData?.clinicAdminApproveStatus === 'pending',
                '!text-error': clinicByIdData?.clinicAdminApproveStatus === 'rejected',
              })}>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {stateValue?.map((e) => (
                  <SelectItem
                    key={e}
                    value={e}
                    className={classNames('w-[150px] capitalize', {
                      '!text-success': e === 'approved',
                      '!text-black': e === 'pending',
                      '!text-error': e === 'rejected',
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
      </div>
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="w-full">
          <div className="mb-5 h-fit w-full rounded-xl bg-white px-6 shadow-md">
            <h1 className="text-textGray1 pt-6 text-lg font-bold">User info</h1>
            {/* row one */}
            <div className="flex items-center gap-2 border-b-[1px]">
              <p className="text-textGray1 py-2 text-lg font-normal">
                <a
                  href={clinicByIdData?.profilePictureUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2">
                  <MainAvatar
                    name={clinicByIdData?.name}
                    src={clinicByIdData?.profilePictureUrl}
                    size="3xl"
                  />
                </a>
              </p>
              <div>
                <p className="text-black">{clinicByIdData?.name}</p>
              </div>
            </div>
            {/* row one */}
            <div className="flex justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Name:</p>
              <p dir="ltr" className="text-textGray1 pt-2 text-lg font-normal ">
                {clinicByIdData?.name}
              </p>
            </div>
            <div className="flex justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Number of doctors:</p>
              <p dir="ltr" className="text-textGray1 pt-2 text-lg font-normal ">
                {clinicByIdData?.totalClinicDoctors}
              </p>
            </div>
          </div>

          <div className="mb-5 h-fit w-full rounded-xl bg-white px-6 shadow-md">
            <h1 className="text-textGray1 pt-6 text-lg font-bold">Clinic owner</h1>
            {/* row one */}
            <div className="flex justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Name:</p>
              <p dir="ltr" className="text-textGray1 pt-2 text-lg font-normal ">
                {clinicByIdData?.clinicOwner?.name}
              </p>
            </div>
            <div className="flex justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Type:</p>
              <p dir="ltr" className="text-textGray1 pt-2 text-lg font-normal ">
                <Badge variant="secondary">
                  {formatEnumsText(clinicByIdData?.clinicOwner?.userType)}
                </Badge>
              </p>
            </div>
          </div>
        </div>

        <div className=" w-full">
          <div className=" h-fit  w-full rounded-xl bg-white px-6 shadow-md">
            <h1 className="text-textGray1 pt-6 text-lg font-bold">Address</h1>
            {/* row one */}
            <div className=" gap-2 border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">street:</p>
              <p className="text-textGray1 text-ellipsis  text-lg font-normal ">
                {clinicByIdData?.address?.street}
              </p>
            </div>
            <div className="flex justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Emirate:</p>
              <p dir="ltr" className=" pt-2 text-lg font-normal ">
                {clinicByIdData?.address?.emirate}
              </p>
            </div>
          </div>

          <div className=" mt-5 h-fit w-full rounded-xl bg-white px-6 shadow-md">
            <h1 className="text-textGray1 pt-6 text-lg font-bold">TRN documents</h1>
            {clinicByIdData?.trnDocuments?.map((e, index) => (
              <div key={index} className="flex justify-between border-b-[1px]">
                <li className="text-primary-Variant underline">
                  <a href={e} target="_blank" rel="noreferrer">
                    TRN #{index + 1}
                  </a>
                </li>
              </div>
            ))}
          </div>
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
    </>
  );
}

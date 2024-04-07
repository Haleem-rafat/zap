import i18n from '@app/locales/i18n';
import clinicsService from '@services/clinics.service';
import { useEffect, useState } from 'react';
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import InfiniteScroll from 'react-infinite-scroll-component';
import { Button, MainAvatar, MainModal, TostMessage } from '@UI/index';
import { ImSpinner3 } from 'react-icons/im';
import classNames from 'classnames';
import { IclinicsList } from '@servicesTypes/clinics.types';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import { truncateString } from '@app/utils/truncateString';
import { FaEye } from 'react-icons/fa';
import { ROUTES } from '@constants/routes';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import ProductsListSkeleton from '../Products/_Components/Products/ProductsListSkeleton';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Textarea } from '@/shadecn/components/ui/textarea';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function ClinicsList() {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [indexPage, setIndexPage] = useState<number>(1);
  const [openRejectReasonModel, setOpenRejectReasonModel] = useState<boolean>(false);
  const [clinicId, setClinicId] = useState<string>('');
  const [rejectReason, setRejectReason] = useState<string>('');
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const [emirateFilterState, setEmirateFilterState] = useState<string>('');
  const search = searchParams.get('search');

  const canUpdate = usePermission({
    role: EPermissionRole.CLINICS,
    action: EPermissionAction.UPDATE,
  });

  const fetchClinicsList = () => {
    return clinicsService
      .clinicsList({
        page: indexPage,
        limit: 20,
        search,
        emirate:
          emirateFilterState === 'All' || !emirateFilterState ? undefined : emirateFilterState,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: clinicsDataList,
    isLoading: clinicsLoading,
    mutate: clinicsMutate,
  } = useSWR(['clinics-List', indexPage, search, emirateFilterState], fetchClinicsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    clinicsDataList,
    clinicsMutate,
    setIndexPage,
    clinicsLoading
  );

  const stateValue = ['approved', 'rejected', 'pending'];

  const emirateFilter = [
    'All',
    'Abu Dhabi',
    'Dubai',
    'Sharjah',
    'Ajman',
    'Umm Al Quwain',
    'Ras Al Khaimah',
    'Fujairah',
  ];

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
        clinicsMutate();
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
    clinicsMutate();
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
        clinicsMutate();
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
      clinicsMutate();
    }
  }, [openRejectReasonModel === false]);

  return (
    <div className="relative">
      {clinicsLoading && <ThreeDotsLoader />}
      <div className="mb-10 flex flex-wrap items-center justify-between">
        <h1 className="pb-3 text-2xl">Clinics</h1>
        <div className="flex flex-wrap-reverse items-center gap-3">
          <div className="flex items-center gap-3">
            Emirate:
            <Select onValueChange={(e) => setEmirateFilterState(e)}>
              <SelectTrigger className={classNames('w-[150px]')}>
                <SelectValue placeholder="Select emirate" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {emirateFilter?.map((e) => (
                    <SelectItem key={e} value={e} className={classNames('w-[150px]')}>
                      {e}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            Date:
            <DateFilterSelect />
          </div>
        </div>
      </div>
      {clinicsDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} clinics
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
            <InfiniteScroll
              dataLength={dataList?.length || 0}
              next={handleLoadMore}
              hasMore={hasMore}
              loader={<ProductsListSkeleton />}
              scrollableTarget="scrollableDiv">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead className="min-w-[100px]">Name</TableHead>
                    <TableHead className="min-w-[100px]">Number of doctors</TableHead>
                    <TableHead className="min-w-[100px]">Trade license</TableHead>
                    <TableHead className="min-w-[100px]">Website</TableHead>
                    <TableHead className="min-w-[100px]">TRN</TableHead>
                    <TableHead className="min-w-[100px]">Address</TableHead>
                    <TableHead className="min-w-[100px]">Emirate</TableHead>
                    <TableHead className="min-w-[100px]">Status</TableHead>
                    <TableHead className="min-w-[100px]">View details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(dataList as IclinicsList[]).map((clinic) => (
                    <TableRow key={clinic._id}>
                      <TableCell>
                        <a href={clinic?.profilePictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar
                            name={clinic?.name}
                            src={clinic && clinic?.profilePictureUrl}
                            size="lg"
                          />
                        </a>
                      </TableCell>
                      <TableCell className="min-w-[100px]">{clinic?.name}</TableCell>
                      <TableCell className="min-w-[100px]">{clinic?.totalClinicDoctors}</TableCell>
                      <TableCell className="min-w-[100px]">
                        <a
                          href={clinic?.license}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary-Variant underline">
                          License
                        </a>
                      </TableCell>
                      <TableCell className="min-w-[100px]">
                        <a
                          href={clinic?.website}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary-Variant underline">
                          Website link
                        </a>
                      </TableCell>
                      <TableCell className="min-w-[100px]">
                        {clinic?.trnDocuments?.map((e, index) => (
                          <li key={index} className="text-primary-Variant underline">
                            <a href={e} target="_blank" rel="noreferrer">
                              TRN #{index + 1}
                            </a>
                          </li>
                        ))}
                      </TableCell>
                      <TableCell className="min-w-[100px]">
                        {truncateString(clinic?.address?.street, 20)}
                      </TableCell>
                      <TableCell className="min-w-[100px]">{clinic?.address?.emirate}</TableCell>
                      <TableCell className="min-w-[100px]">
                        <Select
                          disabled={!canUpdate}
                          value={clinic?.clinicAdminApproveStatus}
                          onValueChange={(e) => {
                            handelClinicsStatus(e, clinic?._id);
                          }}>
                          <SelectTrigger
                            className={classNames('w-[150px] capitalize', {
                              '!text-success': clinic?.clinicAdminApproveStatus === 'approved',
                              '!text-black': clinic?.clinicAdminApproveStatus === 'pending',
                              '!text-error': clinic?.clinicAdminApproveStatus === 'rejected',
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
                      </TableCell>
                      <TableCell
                        className="flex max-w-[100px] cursor-pointer items-center justify-center pt-5"
                        onClick={() =>
                          navigate(
                            generatePath(ROUTES.SUPPLIES_CLINICS_DETAILS, {
                              clinicsId: clinic?._id,
                            })
                          )
                        }>
                        <FaEye size={20} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {clinicsLoading && <ProductsListSkeleton />}
            </InfiniteScroll>
          </div>
        </div>
      )}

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

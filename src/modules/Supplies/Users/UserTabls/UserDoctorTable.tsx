import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { Button, MainAvatar, MainModal, TostMessage } from '@UI/index';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { FaEye } from 'react-icons/fa';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { IUeserClinicOwner, IUeserDoctor } from '@servicesTypes/users.types';
import { Tabs } from '@radix-ui/react-tabs';
import { AxiosError } from 'axios';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import { toast } from 'react-toastify';
import i18n from '@app/locales/i18n';
import usersService from '@services/users.service';
import { KeyedMutator } from 'swr';
import { formatEnumsText } from '@app/utils/format-enums-text';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import moment from 'moment';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import ProductsListSkeleton from '../../Products/_Components/Products/ProductsListSkeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import { TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
import { Textarea } from '@/shadecn/components/ui/textarea';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import { Badge } from '@/shadecn/components/ui/badge';

interface IClincOwnerTableProps {
  usersDataList: IResponsePayload<IUeserClinicOwner[] | IUeserDoctor[]>;
  dataList: IUeserDoctor[];
  handleLoadMore: () => void;
  hasMore: boolean;
  usersDataloading: boolean;
  usersDataMutate: KeyedMutator<IResponsePayload<IUeserClinicOwner[] | IUeserDoctor[]>>;
}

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

export default function UserDoctorTable({
  usersDataList,
  dataList,
  handleLoadMore,
  hasMore,
  usersDataloading,
  usersDataMutate,
}: IClincOwnerTableProps): JSX.Element {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const [tabChange, setTabChange] = useState('private');
  const [userId, setUserId] = useState<string>('');
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [openRejectReasonModel, setOpenRejectReasonModel] = useState<boolean>(false);

  const canUpdate = usePermission({
    role: EPermissionRole.USERS,
    action: EPermissionAction.UPDATE,
  });

  const filteredDataList = dataList.filter((user) => {
    if (tabChange === 'private' && user.doctorType === 'private') {
      return true; // Display only 'private' data for 'private' tab
    } else if (tabChange === 'linkedToClinic' && user.doctorType === 'linkedToClinic') {
      return true; // Display only 'linkedToClinic' data for 'linkedToClinic' tab
    }
    return false;
  });

  const handelClinicsStatus = (state, id) => {
    setIsloadingValue(true);
    setUserId(id);

    if (state === 'rejected') {
      setOpenRejectReasonModel(true);
      return;
    }
    const body = { doctorUserAdminApproveStatus: state };

    usersService
      .updqateApprovalUsersDoctor(id, body)
      .then(() => {
        usersDataMutate();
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
    usersDataMutate();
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
        usersDataMutate();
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
      usersDataMutate();
    }
  }, [openRejectReasonModel === false]);

  return (
    <div className="relative">
      {usersDataloading && <ThreeDotsLoader />}
      <div className="rounded-xl bg-white p-4 shadow scrollbar-hide">
        <Tabs defaultValue="private" className="mb-5  w-full">
          <TabsList className="h-10 w-full">
            <TabsTrigger
              className="h-8 w-full"
              value="private"
              onClick={() => setTabChange('private')}>
              Private doctor
            </TabsTrigger>
            <TabsTrigger
              className="h-8 w-full"
              value="linkedToClinic"
              onClick={() => setTabChange('linkedToClinic')}>
              Linked to clinic
            </TabsTrigger>
          </TabsList>
        </Tabs>
        {usersDataList?.data?.length === 0 ? (
          <div className="my-10 flex items-center justify-center">
            <div className="text-center">
              <ReactSVG src={emtyState} />
              <p className="pt-5">No results found</p>
            </div>
          </div>
        ) : (
          <div id="scrollableDiv" style={{ height: 'calc(100vh - 440px)', overflow: 'auto' }}>
            <InfiniteScroll
              dataLength={filteredDataList.length || 0}
              next={handleLoadMore}
              hasMore={hasMore}
              loader={<ProductsListSkeleton />}
              scrollableTarget="scrollableDiv">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead className="min-w-[120px]">Name</TableHead>
                    <TableHead className="min-w-[100px]">Email</TableHead>
                    <TableHead className="min-w-[130px]">Payment method</TableHead>
                    <TableHead className="min-w-[100px]">Joining date</TableHead>
                    <TableHead className="min-w-[120px]">Type</TableHead>
                    {tabChange === 'linkedToClinic' && (
                      <TableHead className="min-w-[120px]">Assigned Clinic</TableHead>
                    )}
                    {tabChange === 'private' && (
                      <TableHead className="min-w-[100px]">Actions</TableHead>
                    )}
                    <TableHead className="min-w-[100px]">Emirate</TableHead>
                    <TableHead className="min-w-[100px]">View details</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {(filteredDataList as IUeserDoctor[])?.map((user) => (
                    <TableRow key={user?._id}>
                      <TableCell>
                        <a href={user?.profilePictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar name={user?.name} src={user?.profilePictureUrl} size="lg" />
                        </a>
                      </TableCell>
                      <TableCell className="min-w-[120px]">{user?.name}</TableCell>
                      <TableCell className="min-w-[100px]">{user?.email}</TableCell>
                      <TableCell className="min-w-[130px]">
                        {user?.paymentMethod?.name?.en}
                      </TableCell>
                      <TableCell className="min-w-[100px]">
                        {moment(user?.createdAt).format('DD-MM-YYYY')}
                      </TableCell>
                      <TableCell className="min-w-[120px]">
                        <Badge variant="secondary">{formatEnumsText(user?.doctorType)}</Badge>
                      </TableCell>
                      {tabChange === 'linkedToClinic' && (
                        <TableCell>{user?.assignedClinic?.name}</TableCell>
                      )}
                      {tabChange === 'private' && (
                        <TableCell className="min-w-[100px]">
                          <Select
                            disabled={!canUpdate}
                            value={user.isApproved ? stateValue[0].value : stateValue[1].value}
                            onValueChange={(e) => handelClinicsStatus(e, user?._id)}>
                            <SelectTrigger
                              className={classNames('w-[150px]', {
                                '!text-success': user.isApproved === true,
                                '!text-error': user.isApproved === false,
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
                        </TableCell>
                      )}
                      <TableCell className="min-w-[100px]">{user?.address?.emirate}</TableCell>

                      <TableCell
                        className="flex cursor-pointer items-center justify-center pt-5"
                        onClick={() =>
                          navigate(
                            generatePath(ROUTES.SUPPLIES_USER_DETAILS, { userId: user?._id })
                          )
                        }>
                        <FaEye size={20} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {usersDataloading && <ProductsListSkeleton />}
            </InfiniteScroll>
          </div>
        )}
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

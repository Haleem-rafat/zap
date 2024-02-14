import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button, MainAvatar, MainModal, TostMessage } from '@UI/index';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import { formatEnumsText } from '@app/utils/format-enums-text';
import emtyState from '@assets/icons/emty-state.svg';
import { ROUTES } from '@constants/routes';
import usersService from '@services/users.service';
import { IUeserClinicOwner, IUeserDoctor } from '@servicesTypes/users.types';
import { AxiosError } from 'axios';
import classNames from 'classnames';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { FaEye } from 'react-icons/fa';
import { ImSpinner3 } from 'react-icons/im';
import InfiniteScroll from 'react-infinite-scroll-component';
import { generatePath, useNavigate } from 'react-router-dom';
import { ReactSVG } from 'react-svg';
import { toast } from 'react-toastify';
import { KeyedMutator } from 'swr';
import { Textarea } from '@/shadecn/components/ui/textarea';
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
import { Badge } from '@/shadecn/components/ui/badge';
import ProductsListSkeleton from '@/modules/Products/_Components/Products/ProductsListSkeleton';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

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

export default function UsersListTable({
  usersDataList,
  dataList,
  handleLoadMore,
  hasMore,
  usersDataloading,
  usersDataMutate,
}: IClincOwnerTableProps): JSX.Element {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string>('');
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [openRejectReasonModel, setOpenRejectReasonModel] = useState<boolean>(false);

  const canUpdate = usePermission({
    role: EPermissionRole.USERS,
    action: EPermissionAction.UPDATE,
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
      {usersDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div
          className=" rounded-xl bg-white p-4 shadow "
          id="scrollableDiv"
          style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
          <InfiniteScroll
            dataLength={dataList.length || 0}
            next={handleLoadMore}
            hasMore={hasMore}
            loader={<ProductsListSkeleton />}
            scrollableTarget="scrollableDiv">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Joining date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Emirate</TableHead>
                  {/* <TableHead>Assigned Clinic</TableHead>
                  <TableHead>Actions</TableHead> */}
                  <TableHead>View details</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {(dataList as IUeserDoctor[])?.map((user) => (
                  <TableRow key={user?._id}>
                    <TableCell>
                      <a href={user?.profilePictureUrl} target="_blank" rel="noreferrer">
                        <MainAvatar name={user?.name} src={user?.profilePictureUrl} size="lg" />
                      </a>
                    </TableCell>
                    <TableCell>{user?.name}</TableCell>
                    <TableCell>{user?.email}</TableCell>
                    <TableCell>{moment(user?.createdAt).format('DD-MM-YYYY')}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {formatEnumsText(user?.doctorType || user?.userType)}
                      </Badge>
                    </TableCell>
                    <TableCell>{user?.address?.emirate}</TableCell>

                    {/* <TableCell>
                      {user?.assignedClinic?.name || (
                        <p className="text-sm text-placeholder">Type not allowed</p>
                      )}
                    </TableCell>

                    <TableCell>
                      {user?.doctorType === 'private' ? (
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
                      ) : (
                        <p className="text-sm text-placeholder">Type not allowed</p>
                      )}
                    </TableCell> */}

                    <TableCell
                      className="cursor-pointer"
                      onClick={() =>
                        navigate(generatePath(ROUTES.SUPPLIES_USER_DETAILS, { userId: user?._id }))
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

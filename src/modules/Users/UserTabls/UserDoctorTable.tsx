import React, { Dispatch, SetStateAction, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { MainAvatar, TostMessage } from '@UI/index';
import { IProductListBundle, IProductListItems } from '@servicesTypes/product.type';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { FaEye } from 'react-icons/fa';
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { IUeserClinicOwner, IUeserDoctor } from '@servicesTypes/users.types';
import { Tabs } from '@radix-ui/react-tabs';
import { AxiosError } from 'axios';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import { toast } from 'react-toastify';
import i18n from '@app/locales/i18n';
import usersService from '@services/users.service';
import { KeyedMutator } from 'swr';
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
import ProductsListSkeleton from '@/modules/Products/_Components/Products/ProductsListSkeleton';
import { TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';

interface IClincOwnerTableProps {
  dataList: IUeserDoctor[];
  handleLoadMore: () => void;
  hasMore: boolean;
  usersDataloading: boolean;
  usersDataMutate: KeyedMutator<IResponsePayload<IUeserClinicOwner | IUeserDoctor>>;
}

export default function UserDoctorTable({
  dataList,
  handleLoadMore,
  hasMore,
  usersDataloading,
  usersDataMutate,
}: IClincOwnerTableProps): JSX.Element {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [tabChange, setTabChange] = useState('private');
  const [userId, setUserId] = useState<string>('');
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [openRejectReasonModel, setOpenRejectReasonModel] = useState<boolean>(false);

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

  return (
    <>
      <div className="rounded-xl bg-white p-4 shadow">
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
        <div id="scrollableDiv" style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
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
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Type</TableHead>
                  {tabChange === 'linkedToClinic' && <TableHead>Assigned Clinic</TableHead>}
                  <TableHead>Actions</TableHead>
                  <TableHead>View details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(filteredDataList as IUeserDoctor[])?.map((user) => (
                  <TableRow key={user?._id}>
                    <TableCell>
                      {/* <a href={user?.} target="_blank" rel="noreferrer"> */}
                      <MainAvatar name={user?.name} src={''} size="lg" />
                      {/* </a> */}
                    </TableCell>
                    <TableCell>{user?.name}</TableCell>
                    <TableCell>{user?.email}</TableCell>
                    <TableCell>{user?.doctorType}</TableCell>
                    {tabChange === 'linkedToClinic' && (
                      <TableCell>{user?.assignedClinic?.name}</TableCell>
                    )}
                    <TableCell>
                      <Select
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
                    {/* <TableCell>{`${product?.price} ${product?.currency}`}</TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {usersDataloading && <ProductsListSkeleton />}
          </InfiniteScroll>
        </div>
      </div>
    </>
  );
}

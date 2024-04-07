import usersService from '@services/users.service';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { SelectValue } from '@radix-ui/react-select';
import classNames from 'classnames';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import UserClincOwnerTable from './UserTabls/UserClincOwnerTable';
import UserDoctorTable from './UserTabls/UserDoctorTable';
import UsersListTable from './UserTabls/UsersListTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from '@/shadecn/components/ui/select';

export default function Users() {
  const [searchParams] = useSearchParams();
  const [indexPage, setIndexPage] = useState<number>(1);
  const [tabsStatus, setTabsStatus] = useState<string>('');
  const [emirateFilterState, setEmirateFilterState] = useState<string>('');

  const search = searchParams.get('search');
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const fetchProductsList = () => {
    return usersService
      .usersList({
        page: indexPage,
        limit: 20,
        userType: tabsStatus === '' ? undefined : tabsStatus,
        emirate:
          emirateFilterState === 'All' || !emirateFilterState ? undefined : emirateFilterState,
        search,
        dateFrom,
        dateTo,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: usersDataList,
    isLoading: usersDataloading,
    mutate: usersDataMutate,
  } = useSWR(
    ['Users-list', indexPage, tabsStatus, search, emirateFilterState, dateFrom, dateTo],
    fetchProductsList
  );

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    usersDataList,
    usersDataMutate,
    setIndexPage,
    usersDataloading
  );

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

  const handleProductTabsChange = (newTabStatus: string) => {
    setIndexPage(1);
    setTabsStatus(newTabStatus);
  };

  useEffect(() => {
    setIndexPage(1);
  }, [search, dateFrom, dateTo]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between ">
        <h1 className="pb-3 text-2xl">Users</h1>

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
      <Tabs defaultValue="" className="mb-5">
        <TabsList>
          <TabsTrigger
            value=""
            disabled={usersDataloading}
            onClick={() => handleProductTabsChange(undefined)}>
            All
          </TabsTrigger>
          <TabsTrigger
            value="doctor"
            disabled={usersDataloading}
            onClick={() => handleProductTabsChange('doctor')}>
            Doctor
          </TabsTrigger>
          <TabsTrigger
            value="clinicOwner"
            disabled={usersDataloading}
            onClick={() => handleProductTabsChange('clinicOwner')}>
            Clinic Owner
          </TabsTrigger>
        </TabsList>

        <TabsContent value="">
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} users
          </p>
          <UsersListTable
            usersDataList={usersDataList}
            dataList={dataList}
            handleLoadMore={handleLoadMore}
            hasMore={hasMore}
            usersDataloading={usersDataloading}
            usersDataMutate={usersDataMutate}
          />
        </TabsContent>
        <TabsContent value="doctor">
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} doctor
          </p>
          <UserDoctorTable
            usersDataList={usersDataList}
            dataList={dataList}
            handleLoadMore={handleLoadMore}
            hasMore={hasMore}
            usersDataloading={usersDataloading}
            usersDataMutate={usersDataMutate}
          />
        </TabsContent>
        <TabsContent value="clinicOwner">
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} Clinc owner
          </p>
          <UserClincOwnerTable
            usersDataList={usersDataList}
            dataList={dataList}
            handleLoadMore={handleLoadMore}
            hasMore={hasMore}
            usersDataloading={usersDataloading}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

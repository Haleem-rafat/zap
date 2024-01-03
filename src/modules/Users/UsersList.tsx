import usersService from '@services/users.service';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import UserClincOwnerTable from './UserTabls/UserClincOwnerTable';
import UserDoctorTable from './UserTabls/UserDoctorTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function UsersList() {
  const [searchParams] = useSearchParams();
  const [indexPage, setIndexPage] = useState<number>(1);
  const [tabsStatus, setTabsStatus] = useState<string>('doctor');
  const search = searchParams.get('search');

  const fetchProductsList = () => {
    return usersService
      .usersList({ page: indexPage, limit: 20, userType: tabsStatus, search })
      .then(({ payload }) => payload);
  };

  const {
    data: usersDataList,
    isLoading: usersDataloading,
    mutate: usersDataMutate,
  } = useSWR(['Users-list', indexPage, tabsStatus, search], fetchProductsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    usersDataList,
    usersDataMutate,
    setIndexPage,
    usersDataloading
  );

  const handleProductTabsChange = (newTabStatus: string) => {
    setIndexPage(1);
    setTabsStatus(newTabStatus);
  };

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Users</h1>
      </div>
      <Tabs defaultValue="doctor" className="mb-5">
        <TabsList>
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

        <TabsContent value="doctor">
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

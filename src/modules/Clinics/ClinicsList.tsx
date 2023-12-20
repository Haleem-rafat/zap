import i18n from '@app/locales/i18n';
import clinicsService from '@services/clinics.service';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import InfiniteScroll from 'react-infinite-scroll-component';
import { MainAvatar } from '@UI/index';
import { ImSpinner3 } from 'react-icons/im';
import classNames from 'classnames';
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

export default function ClinicsList() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const fetchClinicsList = () => {
    return clinicsService
      .clinicsList({ page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: clinicsDataList,
    isLoading: clinicsLoading,
    mutate: clinicsMutate,
  } = useSWR(['Clinics-List', indexPage], fetchClinicsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    clinicsDataList,
    clinicsMutate,
    setIndexPage,
    clinicsLoading
  );

  console.log('====================================');
  console.log(clinicsDataList);
  console.log('====================================');

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Clinics</h1>
      </div>
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 230px)', overflow: 'auto' }}>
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
                <TableHead>Name</TableHead>
                <TableHead>license</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataList.map((clinic) => (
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
                  <TableCell>{clinic?.name}</TableCell>
                  <TableCell>
                    {' '}
                    <a href={clinic?.license} target="_blank" rel="noreferrer">
                      license
                    </a>
                  </TableCell>
                  <TableCell>{clinic?.clinicAdminApproveStatus}</TableCell>
                  <TableCell>
                    {/* <Select
                      defaultValue={product.isArchived ? stateValue[0].value : stateValue[1].value}
                      onValueChange={(e) => handelCategoryStatus(e, product?._id)}>
                      <SelectTrigger
                        className={classNames('w-[150px]', {
                          '!text-success': product?.isArchived === false,
                          '!text-error': product?.isArchived === true,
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
                                '!text-success': e?.value === stateValue[1].value,
                                '!text-error': e?.value === stateValue[0].value,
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
                    </Select> */}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {clinicsLoading && <ProductsListSkeleton />}
        </InfiniteScroll>
      </div>
    </div>
  );
}

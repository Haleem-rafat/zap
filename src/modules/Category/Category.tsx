import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';
import useSWRMutation from 'swr/mutation';

import categoryService from '@services/category.service';
import { ICategoryList } from '@servicesTypes/category.types';
import { Button, MainAvatar, TostMessage } from '@UI/index';
import { ImSpinner3 } from 'react-icons/im';
import classNames from 'classnames';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import CategoryForm from './_Components/CategoryForm';
import CategoryListSkeleton from './_Components/CategoryListSkeleton';
import PopOverMenuCategory from './_Components/PopOverMenuCategory';

import useInfiniteScroll from '@/hooks/useInfiniteScroll';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function Category() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const [openCategorySheet, setOpenCategorySheet] = useState(false);
  const [status, setstatus] = useState<string>('');
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const categoryId = searchParams.get('categoryId');
  const search = searchParams.get('search');

  const canCreate = usePermission({
    role: EPermissionRole.CATEGORIES,
    action: EPermissionAction.CREATE,
  });

  const fetchCategoryList = (_, { arg }: { arg: { status?: string; search?: string } }) => {
    return categoryService
      .categoryList({
        search: arg?.search ? arg?.search : undefined,
        page: indexPage,
        limit: 20,
        status: arg?.status ? arg?.status : undefined,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: categoryDataList,
    isMutating: categoryloading,
    trigger: categoryMutate,
  } = useSWRMutation(['category-list', indexPage, status, search], fetchCategoryList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    categoryDataList,
    categoryMutate,
    setIndexPage,
    categoryloading
  );

  const stateValue = [
    {
      value: 'ARCHIVE',
      label: 'Archive',
    },
    {
      value: 'UNARCHIVE',
      label: 'Active',
    },
  ];

  const handelCategoryStatus = (value, id) => {
    setIsloadingValue(true);
    if (value === 'ARCHIVE') {
      categoryService
        .archiveCategory(id)
        .then(() => {
          toast.success('This category has been activated');
          categoryMutate({ search: search, status: status });
        })
        .catch((error: AxiosError<ICustomError>) => {
          if (error.response?.data) {
            const errorList = [error.response?.data?.localizedMessage[lang]];
            toast.error(<TostMessage errorList={errorList} />);
          } else toast.error(<TostMessage errorList={['Something went wrong']} />);
        })
        .finally(() => setIsloadingValue(false));
    } else if (value === 'UNARCHIVE') {
      categoryService
        .unArchiveCategory(id)
        .then(() => {
          toast.success('This category has been archived');
          categoryMutate({ search: search, status: status });
        })
        .catch((error: AxiosError<ICustomError>) => {
          if (error.response?.data) {
            const errorList = [error.response?.data?.localizedMessage[lang]];
            toast.error(<TostMessage errorList={errorList} />);
          } else toast.error(<TostMessage errorList={['Something went wrong']} />);
        })
        .finally(() => setIsloadingValue(false));
    }
  };

  const handleCategoryStatusTabsChange = (newCategoryStatus: string) => {
    setstatus(newCategoryStatus);
    categoryMutate({ status: newCategoryStatus });
  };

  useEffect(() => {
    categoryMutate({ search: search, status: status });
  }, [search]);

  useEffect(() => {
    !openCategorySheet && setSearchParams({});
  }, [openCategorySheet]);

  return (
    <div className="relative">
      {categoryloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Categories</h1>
        <div>
          <Button disable={!canCreate} onClick={() => setOpenCategorySheet(true)}>
            + Add new Category
          </Button>
        </div>
      </div>
      <Tabs defaultValue="" className="mb-5">
        <TabsList>
          <TabsTrigger
            value=""
            disabled={categoryloading}
            onClick={() => handleCategoryStatusTabsChange(undefined)}>
            All
          </TabsTrigger>
          <TabsTrigger
            value="active"
            disabled={categoryloading}
            onClick={() => handleCategoryStatusTabsChange('active')}>
            Active
          </TabsTrigger>
          <TabsTrigger
            value="archived"
            disabled={categoryloading}
            onClick={() => handleCategoryStatusTabsChange('archived')}>
            Archive
          </TabsTrigger>
        </TabsList>
      </Tabs>
      {categoryDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div
          id="scrollableDiv"
          className=" rounded-xl bg-white p-4 shadow"
          style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
          <InfiniteScroll
            dataLength={dataList?.length || 0}
            next={handleLoadMore}
            hasMore={hasMore}
            loader={<CategoryListSkeleton />}
            scrollableTarget="scrollableDiv">
            {categoryloading ? (
              <CategoryListSkeleton />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>English name</TableHead>
                    <TableHead>Arabic name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(dataList as ICategoryList[]).map((Category) => (
                    <TableRow key={Category._id}>
                      <TableCell>
                        <a href={Category.pictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar name={Category.name.en} src={Category.pictureUrl} size="lg" />
                        </a>
                      </TableCell>
                      <TableCell>{Category.name.en}</TableCell>
                      <TableCell>{Category.name.ar}</TableCell>
                      <TableCell>
                        <Select
                          value={Category.isArchived ? stateValue[0].value : stateValue[1].value}
                          onValueChange={(e) => handelCategoryStatus(e, Category?._id)}>
                          <SelectTrigger
                            className={classNames('w-[150px]', {
                              '!text-success': Category?.isArchived === false,
                              '!text-error': Category?.isArchived === true,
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
                        </Select>
                      </TableCell>
                      <TableCell>
                        <PopOverMenuCategory
                          Category={Category}
                          setOpenCategorySheet={setOpenCategorySheet}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </InfiniteScroll>
        </div>
      )}

      <Sheet open={openCategorySheet} onOpenChange={() => setOpenCategorySheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{categoryId ? 'Edit category' : 'Add new category'}</SheetTitle>
            <CategoryForm
              setOpenCategorySheet={setOpenCategorySheet}
              categoryMutate={categoryMutate}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

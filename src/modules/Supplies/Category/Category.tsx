import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';

import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button, MainAvatar, TostMessage } from '@UI/index';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import emtyState from '@assets/icons/emty-state.svg';
import categoryService from '@services/category.service';
import { ICategoryList } from '@servicesTypes/category.types';
import { AxiosError } from 'axios';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { ReactSVG } from 'react-svg';
import { toast } from 'react-toastify';
import useSWR from 'swr';
import { formatEnumsText } from '@app/utils/format-enums-text';
import CategoryForm from './_Components/CategoryForm';
import CategoryListSkeleton from './_Components/CategoryListSkeleton';
import PopOverMenuCategory from './_Components/PopOverMenuCategory';

import useInfiniteScroll from '@/hooks/useInfiniteScroll';

import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';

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

  const fetchList = () => {
    return categoryService
      .categoryList({
        search: search ? search : undefined,
        page: indexPage,
        limit: 20,
        status: status ? status : undefined,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: categoryDataList,
    isLoading: categoryloading,
    mutate: categoryMutate,
  } = useSWR(['category-list', indexPage, status, search], fetchList);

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
          categoryMutate();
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
          categoryMutate();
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
    setIndexPage(1);
    setstatus(newCategoryStatus);
  };

  useEffect(() => {
    !openCategorySheet && setSearchParams({});
  }, [openCategorySheet]);

  return (
    <div className="relative mb-10">
      {categoryloading && <ThreeDotsLoader />}
      <div className="mb-5 flex items-center justify-between">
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
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            {' '}
            Total {dataList?.length}{' '}
            <span className="">
              {status === undefined || '' ? 'All' : formatEnumsText(status) + ' Categories'}
            </span>
          </p>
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
                      <TableHead className="min-w-[110px]">English name</TableHead>
                      <TableHead className="min-w-[100px]">Arabic name</TableHead>
                      <TableHead className="min-w-[10px]">Status</TableHead>
                      <TableHead className="min-w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(dataList as ICategoryList[]).map((Category) => (
                      <TableRow key={Category._id}>
                        <TableCell>
                          <a href={Category.pictureUrl} target="_blank" rel="noreferrer">
                            <MainAvatar
                              name={Category.name.en}
                              src={Category.pictureUrl}
                              size="lg"
                            />
                          </a>
                        </TableCell>
                        <TableCell className="min-w-[100px]">{Category.name.en}</TableCell>
                        <TableCell className="min-w-[110px]">{Category.name.ar}</TableCell>
                        <TableCell className="min-w-[100px]">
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
                        <TableCell className="min-w-[100px]">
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

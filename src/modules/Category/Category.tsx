import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';
import useSWRMutation from 'swr/mutation';

import categoryService from '@services/category.service';
import { ICategoryList } from '@servicesTypes/category.types';
import { Button, MainAvatar } from '@UI/index';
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

export default function Category() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openCategorySheet, setOpenCategorySheet] = useState(false);
  const [status, setstatus] = useState<string>('');
  const [indexPage, setIndexPage] = useState<number>(1);

  const categoryId = searchParams.get('categoryId');
  const search = searchParams.get('search');

  const fetchCategoryList = (_, { arg }: { arg: { status?: string; search?: string } }) => {
    return categoryService
      .categoryList({
        search: arg?.search ? arg.search : undefined,
        page: indexPage,
        limit: 20,
        status: arg?.status ? arg.status : undefined,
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
    if (value === 'ARCHIVE') {
      categoryService.archiveCategory(id).then(() => {
        categoryMutate({ status: 'active' });
      });
    } else if (value === 'UNARCHIVE') {
      categoryService.unArchiveCategory(id).then(() => {
        categoryMutate({ status: 'archived' });
      });
    }
  };

  const handleCategoryStatusChange = (newCategoryStatus: string) => {
    setstatus(newCategoryStatus);
    categoryMutate({ status: newCategoryStatus });
  };

  useEffect(() => {
    categoryMutate({ search: search });
  }, [search]);

  useEffect(() => {
    !openCategorySheet && setSearchParams({});
  }, [openCategorySheet]);

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Categories</h1>
        <div>
          <Button onClick={() => setOpenCategorySheet(true)}>+ Add new Category</Button>
        </div>
      </div>
      <Tabs defaultValue="" className="mb-5">
        <TabsList>
          <TabsTrigger
            value=""
            disabled={categoryloading}
            onClick={() => status === '' && handleCategoryStatusChange('')}>
            All
          </TabsTrigger>
          <TabsTrigger
            value="active"
            disabled={categoryloading}
            onClick={() => handleCategoryStatusChange('active')}>
            Active
          </TabsTrigger>
          <TabsTrigger
            value="archived"
            disabled={categoryloading}
            onClick={() => handleCategoryStatusChange('archived')}>
            Archive
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 250px)', overflow: 'auto' }}>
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
                  <TableHead>Picture</TableHead>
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
                      <MainAvatar name={Category.name.en} src={Category.pictureUrl} size="lg" />
                    </TableCell>
                    <TableCell>{Category.name.en}</TableCell>
                    <TableCell>{Category.name.ar}</TableCell>
                    <TableCell>
                      <Select
                        defaultValue={
                          Category.isArchived ? stateValue[0].value : stateValue[1].value
                        }
                        onValueChange={(e) => handelCategoryStatus(e, Category?._id)}>
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {stateValue?.map((e) => (
                              <SelectItem key={e?.value} value={e?.value}>
                                {e?.label}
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

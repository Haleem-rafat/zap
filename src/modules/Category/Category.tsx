import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';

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

export default function Category() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openCategorySheet, setOpenCategorySheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);

  const categoryId = searchParams.get('categoryId');

  const fetchRolesList = () => {
    return categoryService
      .categoryList({ page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: categoryDataList,
    isLoading: categoryloading,
    mutate: categoryMutate,
  } = useSWR(['category-list', indexPage], fetchRolesList);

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
      label: 'Un Archive',
    },
  ];

  const handelCategoryStatus = (value, id) => {
    if (value === 'ARCHIVE') {
      categoryService.archiveCategory(id).then(() => {
        categoryMutate();
      });
    } else if (value === 'UNARCHIVE') {
      categoryService.unArchiveCategory(id).then(() => {
        categoryMutate();
      });
    }
  };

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
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 230px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<CategoryListSkeleton />}
          scrollableTarget="scrollableDiv">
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
                      defaultValue={Category.isArchived ? stateValue[0].value : stateValue[1].value}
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
          {categoryloading && <CategoryListSkeleton />}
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

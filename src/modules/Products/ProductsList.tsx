import { Button, MainAvatar } from '@UI/index';
import productService from '@services/product.service';
import { IProductList } from '@servicesTypes/product.type';
import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { Select } from '@radix-ui/react-select';
import PopOverMenuProducts from './_Components/Products/PopOverMenuProducts';
import ProductsListSkeleton from './_Components/Products/ProductsListSkeleton';
import ProductsSheerContent from './_Components/Products/ProductsSheerContent';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openProducSheet, setOpenProductSheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);

  const productId = searchParams.get('productId');

  const fetchRolesList = () => {
    return productService
      .productList({ page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productMutate,
  } = useSWR(['product-list', indexPage], fetchRolesList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    productDataList,
    productMutate,
    setIndexPage,
    productloading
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
      productService.archiveProduct(id).then(() => {
        productMutate();
      });
    } else if (value === 'UNARCHIVE') {
      productService.unArchiveProduct(id).then(() => {
        productMutate();
      });
    }
  };

  useEffect(() => {
    !openProducSheet && setSearchParams({});
  }, [openProducSheet]);

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Products</h1>
        <div>
          <Button onClick={() => setOpenProductSheet(true)}>+ Add new product</Button>
        </div>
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
                <TableHead>Picture</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stoke</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(dataList as IProductList[]).map((product) => (
                <TableRow key={product._id}>
                  <TableCell>
                    <MainAvatar
                      name={product?.title?.en}
                      src={product && product?.images[0]}
                      size="lg"
                    />
                  </TableCell>
                  <TableCell>{product?.title?.en}</TableCell>
                  <TableCell>{product?.category.name.en}</TableCell>
                  <TableCell>{product?.brand.name?.en}</TableCell>
                  <TableCell>{product?.price + product?.currency}</TableCell>
                  <TableCell>{product?.quantityInStock}</TableCell>
                  <TableCell>
                    <Select
                      defaultValue={product.isArchived ? stateValue[0].value : stateValue[1].value}
                      onValueChange={(e) => handelCategoryStatus(e, product?._id)}>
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
                    <PopOverMenuProducts
                      productId={product._id}
                      setOpenProductSheet={setOpenProductSheet}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {productloading && <ProductsListSkeleton />}
        </InfiniteScroll>
      </div>

      <Sheet open={openProducSheet} onOpenChange={() => setOpenProductSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{productId ? 'Edit product' : 'Add new product'}</SheetTitle>
            <ProductsSheerContent
              setOpenProductSheet={setOpenProductSheet}
              productMutate={productMutate}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

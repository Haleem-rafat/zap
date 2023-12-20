import { Button, MainAvatar, TostMessage } from '@UI/index';
import productService from '@services/product.service';
import { IProductList } from '@servicesTypes/product.type';
import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { Select } from '@radix-ui/react-select';
import { ImSpinner3 } from 'react-icons/im';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { toast } from 'react-toastify';
import i18n from '@app/locales/i18n';
import classNames from 'classnames';
import PopOverMenuProducts from './_Components/PopOverMenuProducts';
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
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function Products() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const [openProducSheet, setOpenProductSheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const productId = searchParams.get('productId');

  const canCreate = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.CREATE,
  });

  const fetchProductsList = () => {
    return productService
      .productList({ page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productMutate,
  } = useSWR(['product-list', indexPage], fetchProductsList);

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
      label: 'Active',
    },
  ];

  const handelCategoryStatus = (value, id) => {
    setIsloadingValue(true);
    if (value === 'ARCHIVE') {
      productService
        .archiveProduct(id)
        .then(() => {
          productMutate();
          toast.success('This product has been archived');
        })
        .catch((error: AxiosError<ICustomError>) => {
          if (error.response?.data) {
            const errorList = [error.response?.data?.localizedMessage[lang]];
            toast.error(<TostMessage errorList={errorList} />);
          } else toast.error(<TostMessage errorList={['Something went wrong']} />);
        })
        .finally(() => setIsloadingValue(false));
    } else if (value === 'UNARCHIVE') {
      productService
        .unArchiveProduct(id)
        .then(() => {
          productMutate();
          toast.success('This product has been activated');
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

  useEffect(() => {
    !openProducSheet && setSearchParams({});
  }, [openProducSheet]);

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Product Master List</h1>
        <div>
          <Button disable={!canCreate} onClick={() => setOpenProductSheet(true)}>
            + Add new product
          </Button>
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
                <TableHead>Image</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stoke</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(dataList as IProductList[]).map((product) => (
                <TableRow key={product._id}>
                  <TableCell>
                    <a href={product?.images[0]} target="_blank" rel="noreferrer">
                      <MainAvatar
                        name={product?.title?.en}
                        src={product && product?.images[0]}
                        size="lg"
                      />
                    </a>
                  </TableCell>
                  <TableCell>{product?.brand.name?.en}</TableCell>
                  <TableCell>{product?.title?.en}</TableCell>
                  <TableCell>{`${product?.weight} ${product?.weightUnit}`}</TableCell>
                  <TableCell>{product?.category.name.en}</TableCell>
                  <TableCell>{product?.quantityInStock}</TableCell>
                  <TableCell>
                    <Select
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
                    </Select>
                  </TableCell>
                  <TableCell>{`${product?.price} ${product?.currency}`}</TableCell>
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

import { useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';

import useSWR from 'swr';
import productService from '@services/product.service';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';

import { Button, TostMessage } from '@UI/index';
import ProductsSheerContent from './_Components/Products/ProductsSheerContent';
import ProductsListItmesTable from './_Components/ProductsTables/ProductsListItmesTable';
import ProductsListBundlesTable from './_Components/ProductsTables/ProductsListBundlesTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function Products() {
  const lang = i18n.language as 'en' | 'ar';
  const [searchParams, setSearchParams] = useSearchParams();
  const [openProducSheet, setOpenProductSheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);
  const [tabsStatus, setTabsStatus] = useState<string>('item');

  const productId = searchParams.get('productId');

  const canCreate = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.CREATE,
  });

  const fetchProductsList = () => {
    return productService
      .productList({ page: indexPage, limit: 20, productType: tabsStatus })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productMutate,
  } = useSWR(['product-list', indexPage, tabsStatus], fetchProductsList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    productDataList,
    productMutate,
    setIndexPage,
    productloading
  );

  const handelCategoryStatus = (value, id) => {
    setIsloadingValue(true);
    if (value === 'ARCHIVE') {
      productService
        .archiveProduct(id)
        .then(() => {
          toast.success('This product has been archived');
          productMutate();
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
          toast.success('This product has been activated');
          productMutate();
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

  const handleProductTabsChange = (newTabStatus: string) => {
    setIndexPage(1);
    setTabsStatus(newTabStatus);
  };

  useEffect(() => {
    !openProducSheet && setSearchParams({});
  }, [openProducSheet]);

  return (
    <div>
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-2xl">Product Master List</h1>
        <div className="">
          <Button disable={!canCreate} onClick={() => setOpenProductSheet(true)}>
            + Add new product
          </Button>
        </div>
      </div>

      <Tabs defaultValue="item" className="mb-5">
        <TabsList>
          <TabsTrigger
            value="item"
            disabled={productloading}
            onClick={() => handleProductTabsChange('item')}>
            Items
          </TabsTrigger>
          <TabsTrigger
            value="bundle"
            disabled={productloading}
            onClick={() => handleProductTabsChange('bundle')}>
            Bundles
          </TabsTrigger>
        </TabsList>

        <TabsContent value="item">
          <p className="my-4 text-sm font-medium text-placeholder">
            {' '}
            Total {dataList?.length} <span className="">items</span>
          </p>
          <ProductsListItmesTable
            productDataList={productDataList}
            dataList={dataList}
            handleLoadMore={handleLoadMore}
            hasMore={hasMore}
            isloadingValue={isloadingValue}
            productloading={productloading}
            setOpenProductSheet={setOpenProductSheet}
            handelCategoryStatus={handelCategoryStatus}
          />
        </TabsContent>
        <TabsContent value="bundle">
          <p className="my-4 text-sm font-medium text-placeholder">
            {' '}
            Total {dataList?.length} <span className="">bundle</span>
          </p>
          <ProductsListBundlesTable
            productDataList={productDataList}
            dataList={dataList}
            handleLoadMore={handleLoadMore}
            hasMore={hasMore}
            isloadingValue={isloadingValue}
            productloading={productloading}
            setOpenProductSheet={setOpenProductSheet}
            handelCategoryStatus={handelCategoryStatus}
          />
        </TabsContent>
      </Tabs>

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

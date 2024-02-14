import { Button } from '@UI/index';
import emtyState from '@assets/icons/emty-state.svg';
import { ROUTES } from '@constants/routes';
import { useNavigate } from 'react-router-dom';
import { ReactSVG } from 'react-svg';
import productService from '@services/product.service';
import useSWR from 'swr';
import { useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IProductStock } from '@servicesTypes/product.type';
import { truncateString } from '@app/utils/truncateString';
import classNames from 'classnames';
import StokeSleleton from './StokeSleleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function StockReportTable() {
  const navigate = useNavigate();
  const [indexPage, setIndexPage] = useState<number>(1);
  const canRead = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.READ,
  });

  const fetchProductsList = () => {
    return productService
      .getProductStock({ page: indexPage, limit: 20 })
      .then(({ payload }) => payload);
  };

  const {
    data: productDataList,
    isLoading: productloading,
    mutate: productMutate,
  } = useSWR(['product-list-stock', indexPage], canRead ? fetchProductsList : undefined);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    productDataList,
    productMutate,
    setIndexPage,
    productloading
  );

  return (
    <div
      className={classNames('max-h-[416px] flex-grow overflow-hidden rounded-lg bg-white  p-4', {
        hidden: !canRead,
      })}
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02)' }}>
      <div className="flex items-center justify-between gap-x-32 px-2 py-4">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Stock report</h1>
          <p className="mt-4 text-sm font-medium text-placeholder">
            Total {dataList?.length} Items in the Stock
          </p>
        </div>
        <div>
          <Button onClick={() => navigate(ROUTES.SUPPLIES_PRODUCT)}>View all products</Button>
        </div>
      </div>

      {productloading ? (
        <StokeSleleton />
      ) : dataList?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div
          className="text-sm"
          id="scrollableDiv"
          style={{ height: 'calc(100vh - 316px)', overflow: 'auto' }}>
          <InfiniteScroll
            dataLength={dataList?.length || 0}
            next={handleLoadMore}
            hasMore={hasMore}
            loader={<StokeSleleton />}
            scrollableTarget="scrollableDiv">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-primary">Item </TableHead>
                  <TableHead className="text-primary">Product ID </TableHead>
                  <TableHead className="text-primary">Price </TableHead>
                  <TableHead className="text-primary">Qty </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(dataList as IProductStock[])?.map((product) => (
                  <TableRow key={product?._id}>
                    <TableCell className="font-semibold text-primary">
                      {truncateString(product?.title?.en, 20)}
                    </TableCell>
                    <TableCell className="text-placeholder">
                      {`#_${truncateString(product?._id, 5)}`}
                    </TableCell>
                    <TableCell className="text-placeholder">{`${product?.price} ${product?.currency}`}</TableCell>
                    <TableCell className="font-semibold text-primary">{`${product?.quantityInStock} PCS`}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </InfiniteScroll>
          {productloading && <StokeSleleton />}
          {productloading && <StokeSleleton />}
          {productloading && <StokeSleleton />}
          {productloading && <StokeSleleton />}
        </div>
      )}
    </div>
  );
}

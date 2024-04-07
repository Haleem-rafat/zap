import React, { Dispatch, SetStateAction } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { MainAvatar } from '@UI/index';
import { IProductListBundle, IProductListItems } from '@servicesTypes/product.type';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { FaEye } from 'react-icons/fa';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import { IResponsePayload } from '@app/api/api-types';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import ProductsListSkeleton from '../Products/ProductsListSkeleton';
import PopOverMenuProducts from '../PopOverMenuProducts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';

interface IProductsListBundlesTableProps {
  productDataList: IResponsePayload<IProductListItems[]>;
  dataList: IProductListBundle[];
  handleLoadMore: () => void;
  hasMore: boolean;
  handelCategoryStatus: (value: any, id: any) => void;
  isloadingValue: boolean;
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productloading: boolean;
}

export default function ProductsListBundlesTable({
  productDataList,
  dataList,
  handleLoadMore,
  hasMore,
  handelCategoryStatus,
  isloadingValue,
  setOpenProductSheet,
  productloading,
}: IProductsListBundlesTableProps): JSX.Element {
  const navigate = useNavigate();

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
  return (
    <div className="relative">
      {productloading && <ThreeDotsLoader />}
      {productDataList?.data?.length === 0 ? (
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
            loader={<ProductsListSkeleton />}
            scrollableTarget="scrollableDiv">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead className="min-w-[100px]">Name</TableHead>
                  <TableHead className="min-w-[100px]">Stoke</TableHead>
                  <TableHead className="min-w-[100px]">Status</TableHead>
                  <TableHead className="min-w-[100px]">Price</TableHead>
                  <TableHead className="min-w-[100px]">Actions</TableHead>
                  <TableHead className="min-w-[100px]">View details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(dataList as IProductListBundle[])?.map((product) => (
                  <TableRow key={product?._id}>
                    <TableCell>
                      <a href={product?.images[0]} target="_blank" rel="noreferrer">
                        <MainAvatar
                          name={product?.title?.en}
                          src={product && product?.images[0]}
                          size="lg"
                        />
                      </a>
                    </TableCell>
                    <TableCell className="min-w-[100px]">{product?.title?.en}</TableCell>
                    <TableCell className="min-w-[100px]">{product?.quantityInStock}</TableCell>
                    <TableCell className="min-w-[100px]">
                      <Select
                        value={product.isArchived ? stateValue[0].value : stateValue[1].value}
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
                    <TableCell className="min-w-[100px]">{`${product?.price} ${product?.currency}`}</TableCell>
                    <TableCell className="min-w-[100px]">
                      <PopOverMenuProducts
                        isBundel
                        productId={product?._id}
                        setOpenProductSheet={setOpenProductSheet}
                      />
                    </TableCell>
                    <TableCell
                      className="flex min-w-[100px] cursor-pointer items-center justify-center pt-5"
                      onClick={() =>
                        navigate(
                          generatePath(ROUTES.SUPPLIES_PRODUCT_BUNDLE_DETAILS, {
                            productId: product?._id,
                          })
                        )
                      }>
                      <FaEye size={20} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {productloading && <ProductsListSkeleton />}
          </InfiniteScroll>
        </div>
      )}
    </div>
  );
}

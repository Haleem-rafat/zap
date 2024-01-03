import { IResponsePayload } from '@app/api/api-types';
import { IProductListBundle, IProductListItems } from '@servicesTypes/product.type';
import { Dispatch, SetStateAction, useState } from 'react';
import { KeyedMutator } from 'swr';
import { useParams, useSearchParams } from 'react-router-dom';
import AddPrductItems from './AddPrductItems';
import AddProductBundle from './AddProductBundle';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';

interface IProductsSheerContentProps {
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productMutate:
    | KeyedMutator<IResponsePayload<IProductListItems[]>>
    | KeyedMutator<IProductListBundle>;
}

export default function ProductsSheerContent({
  setOpenProductSheet,
  productMutate,
}: IProductsSheerContentProps): JSX.Element {
  const [searchParams] = useSearchParams();
  const productIdprams = searchParams.get('productId');
  const { productId } = useParams();
  const isBundel = searchParams.get('isBundel');
  const [tabs, setTabs] = useState('item');

  return (
    <div className="h-[calc(100vh)] overflow-hidden">
      <Tabs value={JSON.parse(isBundel) ? 'bundle' : tabs} className="mb-5 ">
        <TabsList className="h-10 w-full rounded-lg">
          <TabsTrigger
            disabled={productIdprams || productId ? true : false}
            onClick={() => setTabs('item')}
            className="h-8 w-full "
            value="item">
            Items
          </TabsTrigger>
          <TabsTrigger
            disabled={productIdprams || productId ? true : false}
            onClick={() => setTabs('bundle')}
            className="h-8 w-full "
            value="bundle">
            Bundles
          </TabsTrigger>
        </TabsList>
        <TabsContent value="item">
          <div className=" rounded-xl border px-4 ">
            <AddPrductItems
              productMutate={productMutate}
              setOpenProductSheet={setOpenProductSheet}
            />
          </div>
        </TabsContent>
        <TabsContent value="bundle">
          <div className=" rounded-xl border px-4 ">
            <AddProductBundle
              productMutate={productMutate}
              setOpenProductSheet={setOpenProductSheet}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

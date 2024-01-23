import productService from '@services/product.service';
import useSWR from 'swr';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shadecn/components/ui/accordion';

export default function ProductShipping() {
  const {
    data: productshippingData,
    mutate: productshippingDataMutate,
    isLoading: productshippingDataloading,
  } = useSWR(['get-product-shipping'], () =>
    productService.getProductShipping().then(({ payload }) => payload?.data)
  );

  return (
    <div className="relative mt-5">
      {productshippingDataloading && <ThreeDotsLoader />}
      <div className="w-full rounded-md bg-white p-8 shadow-sm ">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold">Shipping fees</h1>
        </div>
        <div>
          <Accordion key={productshippingData?._id} type="single" collapsible>
            <AccordionItem value={productshippingData?.shippingFees}>
              <AccordionTrigger className="font-medium ">Fees is</AccordionTrigger>
              <AccordionContent>{`${productshippingData?.shippingFees} AED`}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

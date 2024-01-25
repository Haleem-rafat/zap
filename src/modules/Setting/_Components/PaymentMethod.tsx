import productService from '@services/product.service';
import useSWR from 'swr';
import { IProductPaymentMethods } from '@servicesTypes/product.type';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shadecn/components/ui/accordion';
import { Badge } from '@/shadecn/components/ui/badge';

export default function PaymentMethod() {
  const {
    data: productPaymentMethodData,
    mutate: productPaymentMethodMutate,
    isLoading: productPaymentMethodloading,
  } = useSWR(['get-product-payment-method'], () =>
    productService
      .getProductPaymentMethod()
      .then(({ payload }) => payload?.data as IProductPaymentMethods[])
  );

  return (
    <div className="relative">
      {productPaymentMethodloading && <ThreeDotsLoader />}
      <div className="w-full rounded-md bg-white p-8 shadow-sm ">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold">Payment method</h1>
        </div>
        {productPaymentMethodData?.map((paymnetMethod) => (
          <Accordion key={paymnetMethod?._id} type="single" collapsible>
            <AccordionItem value={paymnetMethod?._id}>
              <AccordionTrigger className="font-medium ">
                {paymnetMethod?.name?.en}
              </AccordionTrigger>
              <AccordionContent>
                <div>
                  <div className="flex gap-3 py-1 pt-2">
                    <p className=" text-sm font-medium">User types:</p>
                    <p className="flex flex-wrap gap-3 ">
                      {paymnetMethod?.userTypes?.map((usertype) => (
                        <Badge key={usertype} variant="secondary">
                          {usertype}
                        </Badge>
                      ))}
                    </p>
                  </div>
                  <div className="flex gap-3 py-1 pt-2">
                    <p className=" w-28 text-sm font-medium">
                      {paymnetMethod?.paymentTerms ? 'Payment term:' : 'Discount:'}
                    </p>
                    <p className=" flex flex-wrap gap-3">
                      {paymnetMethod?.paymentTerms ? (
                        paymnetMethod?.paymentTerms?.map((paymentTerm, index) => (
                          <div className="mb-3 rounded-md p-2 shadow" key={index}>
                            <div className="flex gap-2">
                              <p className="text-sm">DurationType: </p>
                              <p className="text-sm text-placeholder">
                                {paymentTerm?.durationType}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <p className="text-sm">Discount:</p>
                              <p className="text-sm text-placeholder">{`${paymentTerm?.discount} %`}</p>
                            </div>
                            <div className="flex gap-2">
                              <p className="text-sm">Duration: </p>
                              <p className="text-sm text-placeholder">{paymentTerm?.discount}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div>
                          <p className="text-sm text-placeholder">{`${paymnetMethod?.discount} %`}</p>
                        </div>
                      )}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </div>
    </div>
  );
}

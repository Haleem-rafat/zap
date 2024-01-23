import productService from '@services/product.service';
import useSWR from 'swr';
import { IProductPaymentMethods } from '@servicesTypes/product.type';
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
    <div>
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
                    <p className=" text-sm font-medium">Payment term :</p>
                    <p className=" ">
                      {paymnetMethod?.paymentTerms?.length !== 0
                        ? paymnetMethod?.paymentTerms?.map((paymentTerm, index) => (
                            <div className="mb-3" key={index}>
                              <li className="flex gap-5">
                                <p>Discount:</p>
                                <p>{paymentTerm?.discount}</p>
                              </li>
                              <li className="flex  gap-5">
                                <p>Duration: </p>
                                <p>{paymentTerm?.discount}</p>
                              </li>
                              <li className="flex  gap-5">
                                <p>DurationType: </p>
                                <p>{paymentTerm?.durationType}</p>
                              </li>
                            </div>
                          ))
                        : 'not found'}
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

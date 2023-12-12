import { Dispatch, SetStateAction, useState } from 'react';
import { Stepper } from '@UI/index';
import { KeyedMutator } from 'swr';
import { IResponsePayload } from '@app/api/api-types';
import { IProductList, IProductStoredData } from '@servicesTypes/product.type';
import MeasureForm from '../Measure/MeasureForm';
import CategoryProduct from '../Category/Category';
import ProductForm from './ProductForm';

interface IProductsSheerContentProps {
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productMutate: KeyedMutator<IResponsePayload<IProductList>>;
}

export default function ProductsSheerContent({
  setOpenProductSheet,
  productMutate,
}: IProductsSheerContentProps): JSX.Element {
  const [productsData, setProductsData] = useState<IProductStoredData>();
  const [step, setStep] = useState<number>(0);

  const stepperDate = [{ name: 'Info' }, { name: 'Measure' }, { name: 'Category' }];

  const prevStep = (): void => {
    setStep((prevIndex) => (prevIndex < 1 ? step : step - 1));
  };
  const nextStep = (): void => {
    setStep((prevIndex) => (prevIndex > 2 ? step : step + 1));
  };

  console.log('====================================');
  console.log({ productsData });
  console.log('====================================');

  const componentsSteps = [
    <ProductForm
      key="ProductFormrInfo"
      nextStep={nextStep}
      productsData={productsData}
      setProductsData={setProductsData}
      setOpenProductSheet={setOpenProductSheet}
    />,
    <MeasureForm
      key="MeasureForm"
      nextStep={nextStep}
      prevStep={prevStep}
      productsData={productsData}
      setProductsData={setProductsData}
      setOpenProductSheet={setOpenProductSheet}
    />,
    <CategoryProduct
      key="CategoryProduct"
      prevStep={prevStep}
      productMutate={productMutate}
      productsData={productsData}
      setProductsData={setProductsData}
      setOpenProductSheet={setOpenProductSheet}
    />,
  ];

  return (
    <div className=" h-[calc(100vh] mt-6 overflow-hidden ">
      <Stepper active={step} stepperDate={stepperDate} />
      <div className=" h-[calc(100vh-100px)] ">{componentsSteps[step] ?? componentsSteps[0]}</div>
    </div>
  );
}

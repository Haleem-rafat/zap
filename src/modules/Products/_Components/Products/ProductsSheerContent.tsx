import { Dispatch, SetStateAction, useState } from 'react';
import { Stepper } from '@UI/index';
import { KeyedMutator } from 'swr';
import { IResponsePayload } from '@app/api/api-types';
import ProductForm from './ProductForm';

interface IProductsSheerContentProps {
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function ProductsSheerContent({
  setOpenProductSheet,
  productMutate,
}: IProductsSheerContentProps): JSX.Element {
  const [step, setStep] = useState<number>(0);

  const stepperDate = [
    { name: 'Info' },
    { name: 'Brand' },
    { name: 'Degree' },
    { name: 'App' },
    { name: 'Ingredient' },
  ];

  const prevStep = (): void => {
    setStep((prevIndex) => (prevIndex < 1 ? step : step - 1));
  };
  const nextStep = (): void => {
    setStep((prevIndex) => (prevIndex > 2 ? step : step + 1));
  };

  const componentsSteps = [
    <ProductForm
      key="ProductFormrInfo"
      setOpenProductSheet={setOpenProductSheet}
      productMutate={productMutate}
    />,
  ];

  return (
    <div>
      <Stepper active={step} stepperDate={stepperDate} />
      <div>{componentsSteps[step] ?? componentsSteps[1]}</div>
    </div>
  );
}

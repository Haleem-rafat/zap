import { Dispatch, SetStateAction, useState } from 'react';
import { Stepper } from '@UI/index';
import { IOfferData } from '@servicesTypes/offer.types';
import OfferForm from './OfferForm';
import SelctProducts from './SelctProducts';

interface IAddOfferSheetContentProps {
  setOpenOfferSheet: Dispatch<SetStateAction<boolean>>;
  offerMutate: any;
}
export default function AddOfferSheetContent({
  setOpenOfferSheet,
  offerMutate,
}: IAddOfferSheetContentProps): JSX.Element {
  const [offerData, setOfferData] = useState<IOfferData>(null);
  const [step, setStep] = useState<number>(0);
  const stepperDate = [{ name: 'Offer details' }, { name: 'Select product' }];

  const prevStep = (): void => {
    setStep((prevIndex) => (prevIndex < 1 ? step : step - 1));
  };
  const nextStep = (): void => {
    setStep((prevIndex) => (prevIndex > 2 ? step : step + 1));
  };

  const componentsSteps = [
    <OfferForm
      key="OfferForm"
      nextStep={nextStep}
      offerData={offerData}
      setOfferData={setOfferData}
      setOpenOfferSheet={setOpenOfferSheet}
    />,
    <SelctProducts
      key="SelctProducts"
      prevStep={prevStep}
      nextStep={nextStep}
      offerMutate={offerMutate}
      offerData={offerData}
      setOfferData={setOfferData}
      setOpenOfferSheet={setOpenOfferSheet}
    />,
  ];
  return (
    <div className="h-[calc(100vh] mt-6 overflow-hidden">
      <div className="overflow-x-scroll scrollbar-hide">
        <Stepper active={step} stepperDate={stepperDate} />
      </div>
      <div className="h-[calc(100vh-100px)]">{componentsSteps[step] ?? componentsSteps[0]}</div>
    </div>
  );
}

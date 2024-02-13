import { Stepper } from '@UI/index';
import { Dispatch, SetStateAction, useState } from 'react';
import EventInfoForm from './EventInfoForm';
import EventDetailsForm from './EventDetailsForm';
// {
//   "presenterName": "string"
//   "title": "string",
//   "description": "string",
//   "capacity": 0,
//   "startDate": 0,
//   "endDate": 0,
//   "media": [
//     {
//       "type": "IMAGE",
//       "url": "string"
//     }
//   ],

//   "eventPricingType": "free",
//   "price": 0,
//   "currency": "string",

//   "eventType": "virtual",
//   "placeLocation": {
//     "street": "string",
//     "emirate": "Abu Dhabi",
//     "buildingNumber": "string",
//     "lat": 90,
//     "lng": 180,
//   },

// }

interface AddEventSheetContentProps {
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}

export default function AddEventSheetContent({ setOpenEventSheet }: AddEventSheetContentProps) {
  const [eventData, setEventData] = useState(null);
  const [step, setStep] = useState<number>(0);
  const stepperDate = [{ name: 'Event info' }, { name: 'Event details' }];

  const prevStep = (): void => {
    setStep((prevIndex) => (prevIndex < 1 ? step : step - 1));
  };
  const nextStep = (): void => {
    setStep((prevIndex) => (prevIndex > 2 ? step : step + 1));
  };
  const componentsSteps = [
    <EventInfoForm
      key="EventInfoForm"
      nextStep={nextStep}
      eventData={eventData}
      setEventData={setEventData}
      setOpenEventSheet={setOpenEventSheet}
    />,
    <EventDetailsForm
      key="EventDetailsForm"
      nextStep={nextStep}
      prevStep={prevStep}
      eventData={eventData}
      setEventData={setEventData}
      setOpenEventSheet={setOpenEventSheet}
    />,
  ];

  return (
    <div className="h-[calc(100vh] mt-6 overflow-hidden">
      <Stepper active={step} stepperDate={stepperDate} />
      <div className="h-[calc(100vh-100px)]">{componentsSteps[step] ?? componentsSteps[0]}</div>
    </div>
  );
}

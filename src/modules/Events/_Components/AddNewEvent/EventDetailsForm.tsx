import { Dispatch, SetStateAction } from 'react';

interface EventDetailsFormProps {
  nextStep: () => void;
  eventData: any;
  setEventData: Dispatch<any>;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}
export default function EventDetailsForm({
  nextStep,
  eventData,
  setEventData,
  setOpenEventSheet,
}: EventDetailsFormProps) {
  return (
    <div>
      <div>
        
      </div>
    </div>
  );
}

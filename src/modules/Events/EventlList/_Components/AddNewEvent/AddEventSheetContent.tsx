import { Stepper } from '@UI/index';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { IEvantById, IEventCategoryForm } from '@servicesTypes/event.types';
import useSWR, { KeyedMutator } from 'swr';
import { IResponsePayload } from '@app/api/api-types';
import { useParams, useSearchParams } from 'react-router-dom';
import eventService from '@services/event.service';
import EventInfoForm from './EventInfoForm';
import EventDetailsForm from './EventDetailsForm';
import AdminFormSkeleton from '@/modules/Management/Admins/_Components/AdminFormSkeleton';

interface AddEventSheetContentProps {
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
  eventMutate: KeyedMutator<IResponsePayload<any[]>>;
}

export default function AddEventSheetContent({
  eventMutate,
  setOpenEventSheet,
}: AddEventSheetContentProps) {
  const [eventData, setEventData] = useState<IEventCategoryForm>(null);
  const [step, setStep] = useState<number>(0);
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');

  const stepperDate = [{ name: 'Event info' }, { name: 'Event details' }];

  const prevStep = (): void => {
    setStep((prevIndex) => (prevIndex < 1 ? step : step - 1));
  };
  const nextStep = (): void => {
    setStep((prevIndex) => (prevIndex > 2 ? step : step + 1));
  };

  const {
    data: eventDetail,
    isLoading: eventDetailLoading,
    mutate: eventDetailMutate,
  } = useSWR(
    ['event-by-id', eventId],
    () =>
      eventId &&
      eventService.eventDetails(eventId).then(({ payload }) => payload?.data as IEvantById)
  );

  useEffect(() => {
    if (eventId && eventDetail) {
      setEventData({
        presenterName: eventDetail?.presenterName,
        title: eventDetail?.title,
        description: eventDetail?.description,
        capacity: eventDetail?.capacity,
        startDate: eventDetail?.startDate,
        endDate: eventDetail?.endDate,
        media: eventDetail?.media?.map((e) => ({ type: e?.type, url: e?.url })),
        eventCategories: eventDetail?.eventCategories?.map((e) => ({
          label: e?.name,
          value: e?._id,
        })),
        eventPricingType: {
          label: null,
          value: eventDetail?.eventPricingType,
        },
        price: eventDetail?.price,
        currency: {
          label: eventDetail?.currency,
          value: null,
        },
        eventType: {
          label: null,
          value: eventDetail?.eventType,
        },
        onlineMeetLink: eventDetail?.onlineMeetLink,
        street: eventDetail?.street,
      });
    }
  }, [eventDetail]);

  useEffect(() => {
    eventDetailMutate();
  }, [eventId]);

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
      eventMutate={eventMutate}
      setEventData={setEventData}
      setOpenEventSheet={setOpenEventSheet}
    />,
  ];

  if (eventDetailLoading && !eventDetail) return <AdminFormSkeleton />;

  const renderContent = () => {
    if (eventId && eventDetail) {
      return componentsSteps[step] ?? componentsSteps[0];
    } else {
      return <AdminFormSkeleton />;
    }
  };
  return (
    <div className="h-[calc(100vh] mt-6 overflow-hidden">
      <Stepper active={step} stepperDate={stepperDate} />
      <div className="h-[calc(100vh-100px)]">{renderContent()}</div>
    </div>
  );
}

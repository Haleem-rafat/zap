import eventService from '@services/event.service';
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button } from '@UI/index';
import { IEvantList } from '@servicesTypes/event.types';
import { useSearchParams } from 'react-router-dom';
import AddEventSheetContent from './_Components/AddNewEvent/AddEventSheetContent';
import Eventcard from './_Components/EventCard';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';

export default function EvevntList() {
  const [openEventSheet, setOpenEventSheet] = useState(false);
  const [, setSearchParams] = useSearchParams();

  const [indexPage, setIndexPage] = useState<number>(1);

  const fetchList = () => {
    return eventService
      .eventList({
        page: indexPage,
        limit: 20,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: eventDataList,
    isLoading: eventloading,
    mutate: eventMutate,
  } = useSWR(['event-list', indexPage], fetchList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    eventDataList,
    eventMutate,
    setIndexPage,
    eventloading
  );

  useEffect(() => {
    !openEventSheet && setSearchParams({});
  }, [openEventSheet]);

  return (
    <div className="relative">
      {false && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Event List</h1>
        <div>
          <Button onClick={() => setOpenEventSheet(true)}>+ Add new event</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {(dataList as IEvantList[])?.map((e) => (
          <Eventcard
            key={e?._id}
            eventId={e?._id}
            images={e?.media}
            title={e?.title}
            startDate={e?.startDate}
            endDate={e?.endDate}
            description={e?.description}
            eventType={e?.eventType}
            eventPricingType={e?.eventPricingType}
            presenterName={e?.presenterName}
            capacity={e?.capacity}
            price={`${e?.price} ${'AED'}`}
            placeLocation={e?.placeLocation?.street}
            eventMutate={eventMutate}
            setOpenEventSheet={setOpenEventSheet}
          />
        ))}
      </div>

      <Sheet open={openEventSheet} onOpenChange={() => setOpenEventSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add new Event</SheetTitle>
            <AddEventSheetContent eventMutate={eventMutate} setOpenEventSheet={setOpenEventSheet} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

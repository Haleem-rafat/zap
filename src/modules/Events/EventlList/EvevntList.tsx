import eventService from '@services/event.service';
import { useEffect, useState } from 'react';
import useSWR, { mutate } from 'swr';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button } from '@UI/index';
import { IEvantList } from '@servicesTypes/event.types';
import { useSearchParams } from 'react-router-dom';
import InfiniteScroll from 'react-infinite-scroll-component';
import AddEventSheetContent from './_Components/AddNewEvent/AddEventSheetContent';
import Eventcard from './_Components/EventCard';
import EventCardSkeleton from './_Components/EventCardSkeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function EvevntList() {
  const [openEventSheet, setOpenEventSheet] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');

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

  const canCreat = usePermission({
    role: EPermissionRole.EVENTS,
    action: EPermissionAction.CREATE,
  });

  useEffect(() => {
    !openEventSheet && setSearchParams({});
    !openEventSheet && setIndexPage(1);
    !openEventSheet && eventMutate();
  }, [openEventSheet]);

  return (
    <div className="relative mb-20">
      {eventloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl">Event List</h1>
        <div>
          <Button disable={!canCreat} onClick={() => setOpenEventSheet(true)}>
            + Add new event
          </Button>
        </div>
      </div>

      <div id="scrollableDiv" style={{ height: 'calc(100vh - 250px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<EventCardSkeleton />}
          scrollableTarget="scrollableDiv">
          <div className="mx-auto grid grid-cols-1 gap-5 pb-3 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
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
                totalJoined={e?.totalJoined}
                price={`${e?.price} ${'AED'}`}
                placeLocation={e?.placeLocation?.street}
                isOverdued={e?.isOverdued}
                eventMutate={eventMutate}
                setOpenEventSheet={setOpenEventSheet}
              />
            ))}
          </div>

          {eventloading && <EventCardSkeleton />}
        </InfiniteScroll>
      </div>

      <Sheet open={openEventSheet} onOpenChange={() => setOpenEventSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{eventId ? 'Edit new Event' : 'Add new Event'}</SheetTitle>
            <AddEventSheetContent eventMutate={eventMutate} setOpenEventSheet={setOpenEventSheet} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

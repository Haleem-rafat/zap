import eventService from '@services/event.service';
import { useState } from 'react';
import useSWR from 'swr';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { Button } from '@UI/index';
import AddEventSheetContent from './_Components/AddNewEvent/AddEventSheetContent';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';

export default function EvevntList() {
  const [openEventSheet, setOpenEventSheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);

  // const fetchList = () => {
  //   return eventService
  //     .eventList({
  //       page: indexPage,
  //       limit: 20,
  //     })
  //     .then(({ payload }) => payload);
  // };

  // const {
  //   data: eventDataList,
  //   isLoading: eventloading,
  //   mutate: eventMutate,
  // } = useSWR(['event-list', indexPage], fetchList);

  // const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
  //   eventDataList,
  //   eventMutate,
  //   setIndexPage,
  //   eventloading
  // );

  return (
    <div className="relative">
      {false && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Events</h1>
        <div>
          <Button onClick={() => setOpenEventSheet(true)}>+ Add new event</Button>
        </div>
      </div>

      <Sheet open={openEventSheet} onOpenChange={() => setOpenEventSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add new Event</SheetTitle>
            <AddEventSheetContent setOpenEventSheet={setOpenEventSheet} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}

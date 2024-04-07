import { useNavigate, useParams } from 'react-router-dom';
import { IoArrowBackCircleOutline } from 'react-icons/io5';

import useSWR from 'swr';
import eventService from '@services/event.service';
import { EventCategory, IEvantById, IEvantList, media } from '@servicesTypes/event.types';

import { ROUTES } from '@constants/routes';
import moment from 'moment';

import { EmblaOptionsType } from 'embla-carousel';
import { MainAvatar } from '@UI/index';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import EmblaCarousel from '../_Components/Carousel/EmblaCarousel';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const {
    data: eventdetailsdData,
    isLoading: eventdetailsLoading,
    mutate: eventdetailsMutate,
  } = useSWR(
    ['get-all-eventdetails', eventId],
    () =>
      eventId &&
      eventService.eventDetails(eventId).then((data) => data?.payload?.data as IEvantById)
  );

  const OPTIONS: EmblaOptionsType = { dragFree: true, containScroll: 'trimSnaps' };
  const SLIDE_COUNT = eventdetailsdData?.media?.length || 0;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

  if (eventdetailsLoading)
    return (
      <div className="relative  my-10">
        {eventdetailsLoading && <ThreeDotsLoader />}
        <Skeleton className="mb-10 h-10 w-1/3" />
        <div className="flex justify-between gap-5">
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[200px] w-full" />
        </div>
        <Skeleton className="mt-5 h-[400px] w-full" />
      </div>
    );

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between pb-5">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.EVENT_EVENT_LIST)}
            size={30}
          />
          <h1 className="text-2xl">Event details</h1>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-10">
        <div className="h-[300px] w-[800px] overflow-hidden rounded-xl shadow-md">
          <EmblaCarousel
            className="h-[300px] w-[800px]"
            slides={SLIDES}
            options={OPTIONS}
            images={eventdetailsdData?.media as media[]}
          />
        </div>
        <div className="h-[300px] flex-grow overflow-y-scroll rounded-xl bg-white px-2 shadow">
          <h1 className="pt-3 text-lg font-bold">Category in event </h1>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(eventdetailsdData?.eventCategories as EventCategory[])?.map((Category) => (
                <TableRow key={Category?._id}>
                  <TableCell>
                    <a href={Category?.pictureUrl} target="_blank" rel="noreferrer">
                      <MainAvatar name={Category?.name} src={Category?.pictureUrl} size="lg" />
                    </a>
                  </TableCell>
                  <TableCell>{Category?.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="my-5 mb-5 h-fit w-full rounded-xl bg-white px-6 shadow-md">
        <h1 className="pt-6 text-lg font-bold">Event info</h1>
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Title:</p>
          <p className="  pt-2 text-lg font-normal ">{eventdetailsdData?.title}</p>
        </div>
        <div className="flex  justify-between gap-5 border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Description:</p>
          <p className=" pb-1 pt-4 text-lg font-normal ">{eventdetailsdData?.description}</p>
        </div>
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Capacity:</p>
          <p className="  pt-2 text-lg font-normal ">
            {eventdetailsdData?.totalJoined} / {eventdetailsdData?.capacity}
          </p>
        </div>
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Presenter name:</p>
          <p className="  pt-2 text-lg font-normal ">{eventdetailsdData?.presenterName}</p>
        </div>
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Event type:</p>
          <p className=" pt-2 text-lg font-normal ">{eventdetailsdData?.eventType}</p>
        </div>
        {eventdetailsdData?.onlineMeetLink && (
          <div className="flex flex-wrap justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">Online meet link:</p>
            <a
              href={eventdetailsdData?.onlineMeetLink}
              target="_blank"
              rel="noreferrer"
              className=" pt-2 text-lg font-normal ">
              {eventdetailsdData?.onlineMeetLink}
            </a>
          </div>
        )}
        {eventdetailsdData?.placeLocation?.street && (
          <>
            <div className="flex flex-wrap justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Street:</p>
              <p className="pt-2 text-lg font-normal ">
                {eventdetailsdData?.placeLocation?.street}
              </p>
            </div>
            <div className="flex flex-wrap justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">Country :</p>
              <p className=" pt-2 text-lg font-normal ">
                {eventdetailsdData?.placeLocation?.country?.name?.en}
              </p>
            </div>
            <div className="flex flex-wrap justify-between border-b-[1px]">
              <p className="py-3 text-lg font-medium text-Grey-500">City:</p>
              <p className=" pt-2 text-lg font-normal ">
                {eventdetailsdData?.placeLocation?.city?.name?.en}
              </p>
            </div>
          </>
        )}
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Pricing Type:</p>
          <p className=" pt-2 text-lg font-normal ">{eventdetailsdData?.eventPricingType}</p>
        </div>
        {eventdetailsdData?.price && (
          <div className="flex flex-wrap justify-between border-b-[1px]">
            <p className="py-3 text-lg font-medium text-Grey-500">Price:</p>
            <p className=" pt-2 text-lg font-normal ">{`${eventdetailsdData?.price} ${eventdetailsdData?.currency}`}</p>
          </div>
        )}
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Event time:</p>
          <p className=" flex flex-wrap items-center gap-2 pt-2 text-lg font-normal ">
            {`From ${moment(eventdetailsdData?.startDate).format('DD MMM')} To ${moment(
              eventdetailsdData?.endDate
            ).format('DD MMM')} At ${moment(eventdetailsdData.startDate).utc().format('h:mm:A')}`}
            {eventdetailsdData?.isOverdued && (
              <div className="rounded-full border border-red-500 bg-red-500/10 px-2 py-1 text-center text-sm text-red-500">
                Overdued
              </div>
            )}
          </p>
        </div>
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Created by:</p>
          <p className=" pt-2 text-lg font-normal ">{eventdetailsdData?.createdBy?.email}</p>
        </div>
        <div className="flex flex-wrap justify-between border-b-[1px]">
          <p className="py-3 text-lg font-medium text-Grey-500">Region Type:</p>
          <p className=" pt-2 text-lg font-normal ">{eventdetailsdData?.regionType}</p>
        </div>
      </div>
    </div>
  );
}

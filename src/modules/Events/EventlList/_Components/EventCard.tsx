import { truncateString } from '@app/utils/truncateString';
import { media } from '@servicesTypes/event.types';
import { EmblaOptionsType } from 'embla-carousel';
import moment from 'moment';
import { HiOutlineDesktopComputer } from 'react-icons/hi';
import { IoCalendarOutline, IoLocationOutline } from 'react-icons/io5';
import { PiUsersBold } from 'react-icons/pi';
import { TbPresentationAnalytics } from 'react-icons/tb';
import { IResponsePayload } from '@app/api/api-types';
import { KeyedMutator } from 'swr';
import { Dispatch, SetStateAction } from 'react';
import EmblaCarousel from './Carousel/EmblaCarousel';

interface EventcardProps {
  images: media[];
  eventId: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  eventType: 'virtual' | 'offline';
  eventPricingType: 'free' | 'paid';
  presenterName: string;
  capacity: number;
  totalJoined: number;
  placeLocation: string;
  price: string;
  isOverdued: boolean;
  eventMutate: KeyedMutator<IResponsePayload<any[]>>;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}

export default function Eventcard({
  images,
  eventId,
  title,
  startDate,
  endDate,
  description,
  eventType,
  eventPricingType,
  presenterName,
  capacity,
  totalJoined,
  placeLocation,
  price,
  isOverdued,
  setOpenEventSheet,
}: EventcardProps): JSX.Element {
  const OPTIONS: EmblaOptionsType = { dragFree: true, containScroll: 'trimSnaps' };
  const SLIDE_COUNT = images?.length || 0;

  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

  return (
    <div className=" mx-auto min-h-[347px] w-full  overflow-hidden rounded-xl shadow">
      <div className="h-[173px]">
        <EmblaCarousel
          className="h-[173px]"
          withPopOver
          slides={SLIDES}
          options={OPTIONS}
          images={images}
          eventId={eventId}
          setOpenEventSheet={setOpenEventSheet}
        />
      </div>
      <div className="px-2">
        <div className="pt-2 font-medium">{truncateString(title, 40)}</div>
        <div className="text-clip pt-1 text-sm">{truncateString(description, 80)}</div>
        <div className="flex items-center justify-between pt-1">
          <p className="flex items-center gap-2 ">
            <IoCalendarOutline className="text-primary-Variant" size={15} />
            <span className="pt-1 text-sm font-medium">
              {`${moment(startDate).format('DD MMM')} to ${moment(endDate).format('DD MMM')}`}
            </span>
            {isOverdued && (
              <div className="rounded-full border border-red-500 bg-red-500/10 px-2 text-center text-sm text-red-500">
                Overdued
              </div>
            )}
          </p>
          {eventPricingType === 'free' ? (
            <p className="font-bold text-primary-Variant">Free</p>
          ) : (
            <p className="font-bold text-primary-Variant">{price}</p>
          )}
        </div>
        <div className="flex justify-between">
          {presenterName && (
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 ">
                <TbPresentationAnalytics className="text-primary-Variant" size={15} />
                <span className="pt-1 text-sm font-medium">{presenterName}</span>
              </p>
            </div>
          )}
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 ">
              <PiUsersBold className="text-primary-Variant" size={15} />
              <span className="pt-1 text-sm font-medium">{`${totalJoined} / ${capacity}`}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          {eventType === 'virtual' ? (
            <p className="flex items-center gap-2 ">
              <HiOutlineDesktopComputer className="text-primary-Variant" size={15} />
              <span className="pt-1 text-sm font-medium">Online</span>
            </p>
          ) : (
            <p className="flex items-center gap-2 ">
              <IoLocationOutline className="text-primary-Variant" size={15} />
              <span className="pt-1 text-sm font-medium">{truncateString(placeLocation, 40)}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { Dispatch, SetStateAction } from 'react';
import { EmblaOptionsType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { media } from '@servicesTypes/event.types';
import img from '@assets/img/img-plasholder.jpg';
import './EmblaCarousel.css';
import PopOverMenuEvent from '../PopOverMenuEvent';
import { DotButton, useDotButton } from './EmblaCarouselDotButton';

type PropType = {
  slides: number[];
  options?: EmblaOptionsType;
  images: media[];
  eventId?: string;
  setOpenEventSheet?: Dispatch<SetStateAction<boolean>>;
  className?: string;
  withPopOver?: boolean;
};

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const mediaByUrl = (index: number): string => props?.images[index % props?.images?.length].url;
  const mediaByType = (index: number): string => props?.images[index % props?.images?.length].type;

  return (
    <div className="embla relative">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__slide__number">
                <span>{index + 1}</span>
              </div>
              {props.withPopOver && (
                <div className="absolute h-full w-full bg-gradient-to-b from-black/60"></div>
              )}
              <div className={props.className}>
                {mediaByType(index) === 'IMAGE' ? (
                  <img
                    className="embla__slide__img"
                    src={mediaByUrl(index) || img}
                    alt="not real imge added"
                  />
                ) : (
                  <video className="embla__slide__img" src={mediaByUrl(index)} muted autoPlay />
                )}
              </div>
            </div>
          ))}
        </div>
        {props.withPopOver && (
          <div className="absolute  right-2 top-2">
            <PopOverMenuEvent eventId={props.eventId} setOpenEventSheet={props.setOpenEventSheet} />
          </div>
        )}
      </div>
      <div className="embla__dots ">
        {scrollSnaps.map((_, index) => (
          <DotButton
            key={index}
            onClick={() => onDotButtonClick(index)}
            className={'embla__dot'.concat(index === selectedIndex ? ' embla__dot--selected' : '')}
          />
        ))}
      </div>
    </div>
  );
};

export default EmblaCarousel;

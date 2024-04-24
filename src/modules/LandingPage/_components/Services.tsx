import { useEffect, useState } from 'react';
import classNames from 'classnames';
import medical_iphone_img from '@assets/img/medical_iphone_img.svg';
import medical_iphone_img_hover from '@assets/img/medical_iphone_img_hover.svg';
import events_iphone_img from '@assets/img/events_iphone_img.svg';
import events_iphone_img_hover from '@assets/img/events_iphone_img_hover.svg';
import marketing_iphone_img from '@assets/img/marketing_iphone_img.svg';
import marketing_iphone_img_hover from '@assets/img/marketing_iphone_img_hover.svg';

export default function Services() {
  const cardData = [
    {
      img: medical_iphone_img,
      img_hover: medical_iphone_img_hover,
      title: 'Medical supplies',
      paragraph:
        'Whether you`re a professional clinic or a private doctor seeking supplies , our comprehensive inventory guarantees reliability and convenience.',
    },
    {
      img: events_iphone_img,
      img_hover: events_iphone_img_hover,
      title: 'Events',
      paragraph:
        'Engage with Our Healthcare. You can anticipate finding information about upcoming medical conferences, seminars, webinars, and other events relevant to the healthcare industry. ',
    },
    {
      img: marketing_iphone_img,
      img_hover: marketing_iphone_img_hover,
      title: 'Marketing',
      paragraph:
        'In our marketing section dedicated to clinics and doctors, you`ll discover a suite of specialized tools and strategies crafted to boost your practice`s visibility and patient engagement.',
    },
  ];

  return (
    <div id="Services" className="my-8 bg-[#F8F9FF] py-8 sm:my-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 md:px-[104px]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#10002E] md:text-3xl lg:text-4xl">
            Services we offer for you
          </h1>
          <p className="mt-6 text-[#2D2D2D]">
            Explore Our Comprehensive Services. Unlock Solutions Tailored to You.
          </p>
        </div>
        <div className="wra mt-12 flex flex-wrap items-center gap-8 ">
          {cardData?.map((e, index) => (
            <Card
              index={index}
              key={e?.title}
              img={e?.img}
              img_hover={e?.img_hover}
              title={e?.title}
              paragraph={e?.paragraph}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Card({ img, img_hover, title, paragraph, index }) {
  const [isHover, setHover] = useState(false);
  const [delayedHover, setDelayedHover] = useState(false);

  useEffect(() => {
    let timer;
    if (isHover) {
      timer = setTimeout(() => {
        setDelayedHover(true);
      }, 90);
    } else {
      setDelayedHover(false);
    }
    return () => clearTimeout(timer);
  }, [isHover]);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={classNames(
        {
          'bg-[#E4E4FC]/70 transition-all duration-300 ease-in-out hover:bg-[#E4E4FC]': index === 0,
        },
        {
          'bg-[#6FC4D1]/25 transition-all duration-300 ease-in-out hover:bg-[#6FC4D1]/40  ':
            index === 1,
        },
        {
          'bg-[#559FE040]/25 transition-all duration-300 ease-in-out hover:bg-[#559FE040]/40':
            index === 2,
        },
        ' group flex h-[517px] min-w-[326px] flex-grow items-center justify-center rounded-[20px] border border-transparent  text-center shadow-[0px_10px_15px_0px_rgba(118,118,118,0.05)] transition-all ease-in-out hover:border-[#E5F4F2] '
      )}>
      <div>
        {delayedHover ? (
          <img
            className="mx-auto opacity-0 transition-opacity delay-75 duration-75 ease-in-out group-hover:opacity-100"
            src={img_hover}
            alt={title}
          />
        ) : (
          <img
            className="mx-auto opacity-100 transition-opacity delay-75 duration-75 ease-in-out group-hover:opacity-0"
            src={img}
            alt={title}
          />
        )}
        <h1 className="mb-6 mt-[30px] text-2xl font-bold text-[#2D2D2D]">{title}</h1>
        <p className="w-[326px] text-[#2D2D2D]">{paragraph}</p>
      </div>
    </div>
  );
}

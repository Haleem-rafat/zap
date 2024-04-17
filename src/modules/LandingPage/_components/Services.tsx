import classNames from 'classnames';
import medical_iphone_img from '@assets/img/medical_iphone_img.svg';
import events_iphone_img from '@assets/img/events_iphone_img.svg';
import marketing_iphone_img from '@assets/img/marketing_iphone_img.svg';

export default function Services() {
  const cardData = [
    {
      color: '#E4E4FC',
      img: medical_iphone_img,
      title: 'Medical supplies',
      paragraph:
        'Whether you`re a professional clinic or a private doctor seeking supplies , our comprehensive inventory guarantees reliability and convenience.',
    },
    {
      color: 'rgba(111, 196, 209, 0.25)',
      img: events_iphone_img,
      title: 'Events',
      paragraph:
        'Engage with Our Healthcare. You can anticipate finding information about upcoming medical conferences, seminars, webinars, and other events relevant to the healthcare industry. ',
    },
    {
      color: 'rgba(85, 159, 224, 0.25)',
      img: marketing_iphone_img,
      title: 'Marketing',
      paragraph:
        'In our marketing section dedicated to clinics and doctors, you`ll discover a suite of specialized tools and strategies crafted to boost your practice`s visibility and patient engagement.',
    },
  ];
  const Card = ({ color, img, title, paragraph }) => (
    <div
      style={{ background: color }}
      className={
        'h-[517px] rounded-[20px] px-8 py-10 text-center shadow-[0px_10px_15px_0px_rgba(118,118,118,0.05)]'
      }>
      <img className="mx-auto" src={img} />
      <h1 className="mb-6 mt-[30px] text-2xl font-bold text-[#2D2D2D]">{title}</h1>
      <p className="w-[326px] text-[#2D2D2D]">{paragraph}</p>
    </div>
  );
  return (
    <div className="my-14 bg-[#F8F9FF] py-16">
      <div className="mx-auto max-w-[1440px] px-[104px]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#10002E]">Services we offer for you</h1>
          <p className="mt-6 text-[#2D2D2D]">
            Explore Our Comprehensive Services. Unlock Solutions Tailored to You.
          </p>
        </div>
        <div className="mt-12 flex items-center justify-between gap-8">
          {cardData?.map((e) => (
            <Card
              key={e?.title}
              color={e?.color}
              img={e?.img}
              title={e?.title}
              paragraph={e?.paragraph}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

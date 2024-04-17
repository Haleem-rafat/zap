import { ReactSVG } from 'react-svg';
import about_us_img from '@assets/img/about_us_img.svg';

export default function AboutUs() {
  return (
    <div className="mx-auto my-14 flex max-w-[1440px] items-center justify-between px-[104px] py-16">
      <div>
        <h1 className="text-5xl font-bold text-[#050038]">Know more about us</h1>
        <p className="mt-8 max-w-xl">
          A UAE based, future focused company with customer centricity and digitalization our
          distribution delivers a promise to provide efficiency, availability and consistency.
          Taking aesthetics to the Z dimension
        </p>
      </div>
      <ReactSVG src={about_us_img} />
    </div>
  );
}

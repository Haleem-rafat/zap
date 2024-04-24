import about_us_img_one from '@assets/img/about_us_img_one.svg';
import about_us_img_two from '@assets/img/about_us_img_two.svg';
import about_us_img_three from '@assets/img/about_us_img_three.svg';
import './AbouteUs.css';

export default function AboutUs() {
  return (
    <div
      id="About us"
      className="mx-auto my-8 flex max-w-[1440px] flex-col items-center justify-between gap-20 px-4 py-8 sm:my-14 sm:py-16 md:px-[104px] xl:flex-row">
      <div>
        <h1 className="text-3xl font-bold text-[#050038] md:text-4xl lg:text-5xl">
          Know more about us
        </h1>
        <p className="mt-8 max-w-xl">
          A UAE based, future focused company with customer centricity and digitalization our
          distribution delivers a promise to provide efficiency, availability and consistency.
          Taking aesthetics to the Z dimension
        </p>
      </div>
      <div className="group">
        <div className="relative flex gap-4 duration-300 ">
          <img
            className="w-28 translate-y-8 delay-75 duration-300 ease-in-out group-hover:-translate-y-8 md:w-auto"
            src={about_us_img_one}
          />
          <img
            className="w-28 -translate-y-8 delay-75 duration-300 ease-in-out group-hover:translate-y-8 md:w-auto"
            src={about_us_img_two}
          />
          <img
            className="w-28 translate-y-8 delay-75 duration-300 ease-in-out group-hover:-translate-y-8 md:w-auto"
            src={about_us_img_three}
          />
        </div>
        <p className="mx-auto  flex justify-center bg-[#C2C2C2] from-[9.66%] via-[61.56%] bg-clip-text pt-11 text-center text-xl font-light text-transparent transition-all delay-75 duration-300 ease-in-out group-hover:bg-gradient-to-b group-hover:from-[#6FC4D1] group-hover:via-[#559FE0] group-hover:to-[#767AF0] md:text-3xl lg:text-4xl">
          Your premium aesthetics partner
        </p>
      </div>
    </div>
  );
}

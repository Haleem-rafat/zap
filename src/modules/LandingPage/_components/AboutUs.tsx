import about_us_img_one from '@assets/img/about_us_img_one.svg';
import about_us_img_two from '@assets/img/about_us_img_two.svg';
import about_us_img_three from '@assets/img/about_us_img_three.svg';
import './AbouteUs.css';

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

      {/* .img-hover {
  transition: transform 0.3s ease-in-out;
}

.img-hover:hover {
  transform: translateY(-10px);
}

.hover-color:hover {
  color: /* Your hover color here */}
      <div className="group">
        <div className="relative flex gap-4 duration-300 ">
          <img
            className="translate-y-8 delay-75 duration-300 ease-in-out group-hover:-translate-y-8"
            src={about_us_img_one}
          />
          <img
            className="-translate-y-8 delay-75 duration-300 ease-in-out group-hover:translate-y-8"
            src={about_us_img_two}
          />
          <img
            className="translate-y-8 delay-75 duration-300 ease-in-out group-hover:-translate-y-8"
            src={about_us_img_three}
          />
        </div>
        <p className="inline-block bg-[#C2C2C2] from-[9.66%] via-[61.56%] bg-clip-text pt-11 text-4xl font-light text-transparent transition-all delay-75 duration-300 ease-in-out group-hover:bg-gradient-to-b group-hover:from-[#6FC4D1] group-hover:via-[#559FE0] group-hover:to-[#767AF0]">
          Your premium aesthetics partner
        </p>
      </div>
    </div>
  );
}
